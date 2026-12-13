/**
 * 宝宝游戏盒 · 离线高可靠音频引擎 v2.2
 * 1. Web Audio API 实时合成音效（点击、翻牌、答对、温和提醒、星光、通关），首触自动解锁
 * 2. 语音三级保障（同步查询 AUDIO_MANIFEST -> AndroidTTS -> Web Speech API）
 * 3. 新增 onEnd 播报完成回调（带防过期 token 与安全超时），彻底根治“话还没念完就切下一关”的问题
 */
(function (global) {
  let audioCtx = null;
  let muted = false;
  let currentAudio = null;
  let currentUtterance = null;
  let ttsTimer = null;
  let endTimer = null;
  let speechSeq = 0;
  let cachedZhVoice = null;
  let audioBase = '../../audio/';
  let fallbackAudioBase = '../../audio/';

  function setAudioBase(path) {
    if (!path) return;
    audioBase = path.endsWith('/') ? path : path + '/';
  }

  function setFallbackAudioBase(path) {
    if (!path) return;
    fallbackAudioBase = path.endsWith('/') ? path : path + '/';
  }

  function ensureCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    return audioCtx;
  }

  function unlockAudio() {
    const ctx = ensureCtx();
    if (ctx && ctx.state === 'suspended') {
      ctx.resume().then(() => {
        try {
          const buf = ctx.createBuffer(1, 1, 22050);
          const src = ctx.createBufferSource();
          src.buffer = buf;
          src.connect(ctx.destination);
          src.start(0);
        } catch (_) {}
      }).catch(() => {});
    }
    pickZhVoice();
  }

  ['pointerdown', 'touchstart', 'click'].forEach((evt) => {
    document.addEventListener(evt, unlockAudio, { capture: true, passive: true });
  });

  function pickZhVoice() {
    if (!('speechSynthesis' in window)) return null;
    try {
      const voices = window.speechSynthesis.getVoices() || [];
      if (!voices.length) return cachedZhVoice;
      const zhVoices = voices.filter((v) => v.lang && v.lang.toLowerCase().startsWith('zh'));
      if (!zhVoices.length) return null;
      const preferred = ['xiaoyi', 'xiaoxiao', 'tingting', 'meijia', 'sinji', '普通话', 'zh-cn', 'zh_cn'];
      for (const kw of preferred) {
        const hit = zhVoices.find((v) => (v.name + ' ' + v.lang).toLowerCase().includes(kw));
        if (hit) {
          cachedZhVoice = hit;
          return cachedZhVoice;
        }
      }
      cachedZhVoice = zhVoices[0];
      return cachedZhVoice;
    } catch (_) {
      return null;
    }
  }

  if ('speechSynthesis' in window) {
    pickZhVoice();
    if ('onvoiceschanged' in window.speechSynthesis) {
      window.speechSynthesis.onvoiceschanged = pickZhVoice;
    }
  }

  function scheduleTone(ctx, freq, startOffset, duration, type, volume, endFreq) {
    try {
      const now = ctx.currentTime + startOffset;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || 'sine';
      osc.frequency.setValueAtTime(freq, now);
      if (endFreq) {
        osc.frequency.exponentialRampToValueAtTime(endFreq, now + duration);
      }
      gain.gain.setValueAtTime(0.0008, now);
      gain.gain.exponentialRampToValueAtTime(volume || 0.22, now + 0.018);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    } catch (_) {}
  }

  function playTone(freq, startOffset, duration, type, volume, endFreq) {
    if (muted) return;
    const ctx = ensureCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().then(() => {
        scheduleTone(ctx, freq, startOffset, duration, type, volume, endFreq);
      }).catch(() => {});
    } else {
      scheduleTone(ctx, freq, startOffset, duration, type, volume, endFreq);
    }
  }

  function playPop() {
    playTone(460, 0, 0.09, 'sine', 0.24, 780);
    playTone(920, 0.04, 0.08, 'triangle', 0.12);
  }

  function playFlip() {
    playTone(320, 0, 0.09, 'triangle', 0.18, 560);
    playTone(620, 0.05, 0.08, 'sine', 0.12, 420);
  }

  function playSuccess() {
    playTone(523.25, 0, 0.16, 'sine', 0.24);
    playTone(659.25, 0.08, 0.16, 'sine', 0.24);
    playTone(783.99, 0.16, 0.26, 'sine', 0.26);
    playTone(1046.5, 0.24, 0.28, 'triangle', 0.16);
  }

  function playGentleRemind() {
    playTone(440.0, 0, 0.12, 'triangle', 0.18, 370);
    playTone(349.23, 0.11, 0.16, 'triangle', 0.16, 310);
  }

  function playSlide() {
    playTone(392.0, 0, 0.16, 'sine', 0.16, 587.33);
    playTone(587.33, 0.12, 0.18, 'triangle', 0.10, 493.88);
  }

  function playSplash() {
    playTone(300, 0, 0.11, 'sine', 0.22, 680);
    playTone(520, 0.06, 0.14, 'triangle', 0.16, 260);
    playTone(760, 0.11, 0.12, 'sine', 0.12, 980);
  }

  function playBite() {
    playTone(587.33, 0, 0.10, 'sine', 0.22, 783.99);
    playTone(783.99, 0.11, 0.12, 'sine', 0.22, 987.77);
  }

  function playDrumBeat(accent) {
    // 国风大花鼓：低沉鼓皮共鸣 + 轻脆木边敲击
    playTone(accent ? 155 : 132, 0, 0.16, 'sine', accent ? 0.34 : 0.25, 58);
    playTone(accent ? 260 : 210, 0, 0.07, 'triangle', accent ? 0.16 : 0.10, 95);
    if (accent) {
      playTone(680, 0, 0.035, 'triangle', 0.08, 420);
    }
  }

  function playGong() {
    // 铜锣「定！」声：厚重金属泛音
    playTone(220, 0, 0.55, 'triangle', 0.24, 185);
    playTone(330, 0.01, 0.48, 'sine', 0.18, 295);
    playTone(554.37, 0.02, 0.38, 'triangle', 0.10, 510);
  }

  function playRuleBell() {
    // 摇铃变规则「叮当！」清脆铜铃声
    playTone(1046.5, 0, 0.18, 'sine', 0.22);
    playTone(1318.5, 0.11, 0.22, 'sine', 0.22);
    playTone(1567.98, 0.22, 0.30, 'triangle', 0.16);
  }

  function playPentatonicNote(index, timbre) {
    // 宫(C5) 商(D5) 角(E5) 徵(G5) 羽(A5) 纯五声音阶，任意组合皆和谐悦耳
    const freqs = [523.25, 587.33, 659.25, 783.99, 880.0];
    const f = freqs[Math.max(0, Math.min(4, Number(index) || 0))];
    const inst = timbre || 'bell';
    if (inst === 'guzheng') {
      playTone(f, 0, 0.52, 'triangle', 0.28, f * 0.996);
      playTone(f * 2, 0.01, 0.28, 'sine', 0.11);
      playTone(f * 3, 0.015, 0.14, 'sine', 0.05);
    } else if (inst === 'woodfish') {
      playTone(f * 0.72, 0, 0.14, 'sine', 0.30, f * 0.56);
      playTone(f * 1.45, 0, 0.06, 'triangle', 0.14, f * 1.12);
    } else {
      // 编钟：清越钟鸣 + 金属泛音余韵
      playTone(f, 0, 0.62, 'sine', 0.26);
      playTone(f * 2.0, 0, 0.40, 'triangle', 0.10);
      playTone(f * 2.756, 0.01, 0.24, 'sine', 0.05);
    }
  }

  function playSparkle() {
    playTone(880, 0, 0.08, 'sine', 0.14);
    playTone(1174.66, 0.06, 0.10, 'sine', 0.14);
    playTone(1567.98, 0.12, 0.16, 'sine', 0.12);
  }

  function playCelebration() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 880.0, 1046.5, 1318.5];
    const times = [0, 0.09, 0.18, 0.28, 0.42, 0.52, 0.64];
    notes.forEach((n, i) => {
      const dur = i === notes.length - 1 ? 0.5 : 0.17;
      playTone(n, times[i], dur, 'sine', 0.22);
      playTone(n * 2, times[i], dur * 0.6, 'triangle', 0.06);
    });
  }

  function estimateMs(text) {
    const len = String(text || '').length;
    return Math.max(1600, len * 260 + 750);
  }

  function stopSpeech() {
    speechSeq += 1;
    if (ttsTimer) {
      clearTimeout(ttsTimer);
      ttsTimer = null;
    }
    if (endTimer) {
      clearTimeout(endTimer);
      endTimer = null;
    }
    if (currentAudio) {
      try {
        currentAudio.onended = null;
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) {}
      currentAudio = null;
    }
    if (window.AndroidTTS && typeof window.AndroidTTS.stop === 'function') {
      try { window.AndroidTTS.stop(); } catch (_) {}
    }
    if ('speechSynthesis' in window) {
      try {
        if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
          window.speechSynthesis.cancel();
        }
      } catch (_) {}
    }
    currentUtterance = null;
  }

  function speakTTS(text, hadCancelledWebSpeech, seq, onDone) {
    if (muted || !text) {
      onDone();
      return;
    }

    if (window.AndroidTTS && typeof window.AndroidTTS.isAvailable === 'function') {
      try {
        if (window.AndroidTTS.isAvailable()) {
          window.AndroidTTS.speak(text);
          endTimer = setTimeout(() => {
            endTimer = null;
            if (seq === speechSeq) onDone();
          }, estimateMs(text));
          return;
        }
      } catch (_) {}
    }

    if ('speechSynthesis' in window) {
      const doSpeak = () => {
        if (seq !== speechSeq) return;
        try {
          const synth = window.speechSynthesis;
          if (synth.paused) synth.resume();
          const utter = new SpeechSynthesisUtterance(text);
          utter.lang = 'zh-CN';
          utter.rate = 0.92;
          utter.pitch = 1.1;
          utter.volume = 1.0;
          const zhVoice = pickZhVoice();
          if (zhVoice) utter.voice = zhVoice;
          currentUtterance = utter;

          const finish = () => {
            if (currentUtterance === utter) currentUtterance = null;
            if (seq === speechSeq) onDone();
          };
          utter.onend = finish;
          utter.onerror = finish;

          // 安全兜底超时，避免某些浏览器漏触发 onend 导致卡死
          endTimer = setTimeout(() => {
            endTimer = null;
            finish();
          }, Math.max(4500, String(text).length * 420 + 2000));

          synth.speak(utter);
        } catch (_) {
          onDone();
        }
      };

      if (hadCancelledWebSpeech) {
        ttsTimer = setTimeout(() => {
          ttsTimer = null;
          doSpeak();
        }, 35);
      } else {
        doSpeak();
      }
      return;
    }

    onDone();
  }

  function resolveManifestKey(audioKeyOrUrl) {
    if (!audioKeyOrUrl) return null;
    const filename = audioKeyOrUrl.split('/').pop();
    const manifest = window.AUDIO_MANIFEST || {};
    if (manifest && manifest[filename]) {
      return audioKeyOrUrl.includes('/') ? audioKeyOrUrl : (audioBase + filename);
    }
    return null;
  }

  /**
   * 播报语音，支持可选 onEnd 回调（仅在本次播报自然结束时触发，被 stopSpeech 打断则不触发）
   */
  function speak(text, audioKeyOrUrl, onEnd) {
    if (typeof audioKeyOrUrl === 'function') {
      onEnd = audioKeyOrUrl;
      audioKeyOrUrl = undefined;
    }

    const wasSpeakingWeb = ('speechSynthesis' in window) &&
      (window.speechSynthesis.speaking || window.speechSynthesis.pending);
    stopSpeech();

    const seq = speechSeq;
    let finished = false;
    const doneOnce = () => {
      if (finished || seq !== speechSeq) return;
      finished = true;
      if (endTimer) {
        clearTimeout(endTimer);
        endTimer = null;
      }
      if (typeof onEnd === 'function') onEnd();
    };

    if (muted || !text) {
      if (typeof onEnd === 'function') {
        endTimer = setTimeout(() => {
          endTimer = null;
          doneOnce();
        }, 50);
      }
      return;
    }

    const validUrl = resolveManifestKey(audioKeyOrUrl);
    if (validUrl) {
      const filename = audioKeyOrUrl.split('/').pop();
      const tryUrls = [validUrl];
      if (!audioKeyOrUrl.includes('/') && fallbackAudioBase && fallbackAudioBase !== audioBase) {
        tryUrls.push(fallbackAudioBase + filename);
      }

      let urlIdx = 0;
      const playCandidate = () => {
        if (seq !== speechSeq) return;
        if (urlIdx >= tryUrls.length) {
          if (endTimer) {
            clearTimeout(endTimer);
            endTimer = null;
          }
          speakTTS(text, wasSpeakingWeb, seq, doneOnce);
          return;
        }
        const url = tryUrls[urlIdx++];
        const audio = new Audio(url);
        audio.volume = 1.0;
        currentAudio = audio;
        let errored = false;

        audio.onended = () => {
          if (currentAudio === audio) currentAudio = null;
          doneOnce();
        };

        const onFail = () => {
          if (errored || seq !== speechSeq) return;
          errored = true;
          if (currentAudio === audio) currentAudio = null;
          playCandidate();
        };

        audio.addEventListener('error', onFail, { once: true });
        const p = audio.play();
        if (p && typeof p.catch === 'function') {
          p.catch(onFail);
        }
      };

      // 安全兜底超时，防止极端情况下音频解码卡住
      endTimer = setTimeout(() => {
        endTimer = null;
        doneOnce();
      }, Math.max(5500, String(text).length * 450 + 2500));

      playCandidate();
      return;
    }

    speakTTS(text, wasSpeakingWeb, seq, doneOnce);
  }

  function setMuted(flag) {
    muted = !!flag;
    if (muted) stopSpeech();
  }

  function isMuted() {
    return muted;
  }

  global.SoundEngine = {
    setAudioBase,
    setFallbackAudioBase,
    unlockAudio,
    playPop,
    playFlip,
    playSuccess,
    playGentleRemind,
    playSlide,
    playSplash,
    playBite,
    playDrumBeat,
    playGong,
    playRuleBell,
    playPentatonicNote,
    playSparkle,
    playCelebration,
    speak,
    stopSpeech,
    setMuted,
    isMuted
  };
})(window);
