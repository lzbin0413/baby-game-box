/**
 * 能力插件：爸妈语音陪伴工坊（cap-parent-voice v2.9.2）
 * - 支持在浏览器/平板上现场录下爸爸/妈妈的声音（最长 5 秒），保存在本地浏览器存储中，完全离线可用
 * - 自动接管 SoundEngine.speak()，优先播放爸妈录制的专属语音，3 岁宝宝听熟人声音更专注、更亲切
 * - 也可随时一键恢复默认女声或删除单条录音
 */
(function (global) {
  const STORAGE_KEY = 'babybox_parent_voices_v1';
  const MAX_RECORD_MS = 5000;

  const PRESET_SLOTS = [
    { key: 'welcome.mp3',      label: '欢迎进游戏',   sampleText: '宝宝好，欢迎来到游戏盒！' },
    { key: 'count_pass.mp3',   label: '数对夸奖',     sampleText: '哇，宝宝数得真准，太棒啦！' },
    { key: 'count_retry.mp3',  label: '猜错温和鼓励', sampleText: '没关系哦，我们再仔细看一看！' },
    { key: 'flower_full.mp3',  label: '集满小红花',   sampleText: '今天集满五朵小红花啦，小眼睛该休息咯！' },
    { key: 'done.mp3',         label: '全部完成庆祝', sampleText: '太棒啦，全部都找到啦！' },
    { key: 'apple.mp3',        label: '红苹果',       sampleText: '红苹果' },
    { key: 'banana.mp3',       label: '黄香蕉',       sampleText: '黄香蕉' },
    { key: 'rabbit.mp3',       label: '小白兔',       sampleText: '小白兔' },
    { key: 'cat.mp3',          label: '小花猫',       sampleText: '小花猫' },
    { key: 'body_hand.mp3',    label: '小小手',       sampleText: '小小手' }
  ];

  let activeRecorder = null;
  let recordTimer = null;
  let previewAudio = null;

  function loadMap() {
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      return (raw && typeof raw === 'object') ? raw : {};
    } catch (_) {
      return {};
    }
  }

  function saveMap(map) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(map));
    } catch (_) {
      if (global.ToddlerGuard) {
        global.ToddlerGuard.showToast('录音空间已满，请先删掉几条旧录音');
      }
    }
  }

  function getRecording(key) {
    const m = loadMap();
    return m[key] || null;
  }

  function setRecording(key, dataUrl) {
    const m = loadMap();
    m[key] = { dataUrl, updatedAt: Date.now() };
    saveMap(m);
  }

  function deleteRecording(key) {
    const m = loadMap();
    delete m[key];
    saveMap(m);
  }

  function clearAllRecordings() {
    saveMap({});
  }

  function canRecord() {
    return !!(
      typeof navigator !== 'undefined' &&
      navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia === 'function' &&
      typeof global.MediaRecorder === 'function'
    );
  }

  function stopRecording() {
    if (recordTimer) {
      clearTimeout(recordTimer);
      recordTimer = null;
    }
    if (activeRecorder && activeRecorder.state !== 'inactive') {
      try { activeRecorder.stop(); } catch (_) {}
    }
    activeRecorder = null;
  }

  function startRecording(slotKey, callbacks) {
    const cb = callbacks || {};
    stopRecording();

    if (!canRecord()) {
      if (cb.onError) cb.onError('当前设备暂不支持录音');
      return;
    }

    navigator.mediaDevices.getUserMedia({ audio: true }).then((stream) => {
      const chunks = [];
      let mimeType = '';
      if (typeof MediaRecorder.isTypeSupported === 'function') {
        for (const t of ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg']) {
          if (MediaRecorder.isTypeSupported(t)) { mimeType = t; break; }
        }
      }

      const rec = mimeType ? new MediaRecorder(stream, { mimeType }) : new MediaRecorder(stream);
      activeRecorder = rec;

      rec.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) chunks.push(e.data);
      };

      rec.onstop = () => {
        if (recordTimer) { clearTimeout(recordTimer); recordTimer = null; }
        stream.getTracks().forEach((tr) => { try { tr.stop(); } catch (_) {} });
        activeRecorder = null;

        const blob = new Blob(chunks, { type: mimeType || 'audio/webm' });
        if (!blob.size || blob.size < 200) {
          if (cb.onError) cb.onError('录音太短啦，请再说一遍');
          return;
        }
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string' && reader.result.startsWith('data:')) {
            setRecording(slotKey, reader.result);
            if (cb.onSaved) cb.onSaved(slotKey);
          } else if (cb.onError) {
            cb.onError('录音保存失败');
          }
        };
        reader.readAsDataURL(blob);
      };

      rec.start();
      if (cb.onStart) cb.onStart();

      recordTimer = setTimeout(() => {
        if (activeRecorder && activeRecorder.state === 'recording') {
          try { activeRecorder.stop(); } catch (_) {}
        }
      }, MAX_RECORD_MS);
    }).catch(() => {
      if (cb.onError) cb.onError('请允许麦克风权限后再录音');
    });
  }

  function playPreview(slotKey, onEnd) {
    const item = getRecording(slotKey);
    if (!item || !item.dataUrl) return false;
    try {
      if (previewAudio) {
        previewAudio.pause();
        previewAudio = null;
      }
      const a = new Audio(item.dataUrl);
      previewAudio = a;
      a.onended = () => {
        if (previewAudio === a) previewAudio = null;
        if (typeof onEnd === 'function') onEnd();
      };
      a.onerror = () => {
        if (previewAudio === a) previewAudio = null;
        if (typeof onEnd === 'function') onEnd();
      };
      a.play().catch(() => {
        if (typeof onEnd === 'function') onEnd();
      });
      return true;
    } catch (_) {
      return false;
    }
  }

  function patchSoundEngine() {
    const se = global.SoundEngine;
    if (!se || typeof se.speak !== 'function' || se.__parentVoicePatched) return;

    const origSpeak = se.speak.bind(se);
    const origStop = typeof se.stopSpeech === 'function' ? se.stopSpeech.bind(se) : null;

    if (origStop) {
      se.stopSpeech = function () {
        if (previewAudio) {
          try { previewAudio.pause(); previewAudio.currentTime = 0; } catch (_) {}
          previewAudio = null;
        }
        return origStop();
      };
    }

    se.speak = function (text, audioKeyOrUrl, onEnd) {
      if (typeof audioKeyOrUrl === 'function') {
        onEnd = audioKeyOrUrl;
        audioKeyOrUrl = undefined;
      }
      if (se.isMuted && se.isMuted()) {
        if (typeof onEnd === 'function') setTimeout(onEnd, 40);
        return;
      }
      const filename = audioKeyOrUrl ? String(audioKeyOrUrl).split('/').pop() : '';
      const rec = filename ? getRecording(filename) : null;
      if (rec && rec.dataUrl) {
        if (origStop) origStop();
        try {
          const a = new Audio(rec.dataUrl);
          previewAudio = a;
          let done = false;
          const finish = () => {
            if (done) return;
            done = true;
            if (previewAudio === a) previewAudio = null;
            if (typeof onEnd === 'function') onEnd();
          };
          a.onended = finish;
          a.onerror = () => origSpeak(text, audioKeyOrUrl, onEnd);
          const p = a.play();
          if (p && typeof p.catch === 'function') {
            p.catch(() => origSpeak(text, audioKeyOrUrl, onEnd));
          }
          setTimeout(finish, 6000);
          return;
        } catch (_) {}
      }
      return origSpeak(text, audioKeyOrUrl, onEnd);
    };

    se.__parentVoicePatched = true;
  }

  const cap = {
    id: 'parent-voice',
    version: '2.9.2',
    title: '爸妈语音陪伴',
    description: '录下爸爸妈妈的声音陪伴宝宝认物与夸奖，支持随时删除恢复默认语音',
    tier: 'free',
    slots: PRESET_SLOTS,
    canRecord,
    getRecording,
    getRecordedCount() {
      const m = loadMap();
      return Object.keys(m).filter((k) => m[k] && m[k].dataUrl).length;
    },
    startRecording,
    stopRecording,
    playPreview,
    deleteRecording,
    clearAllRecordings,
    init() {
      patchSoundEngine();
    }
  };

  if (global.BabyBox && typeof global.BabyBox.registerCapability === 'function') {
    global.BabyBox.registerCapability(cap);
  } else {
    global.__BABYBOX_PENDING_CAPS__ = global.__BABYBOX_PENDING_CAPS__ || [];
    global.__BABYBOX_PENDING_CAPS__.push(cap);
  }
  patchSoundEngine();
})(window);
