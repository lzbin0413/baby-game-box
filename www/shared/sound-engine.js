/**
 * 离线三级音频引擎（100% 离线可用，零外链依赖）
 * 语音优先级：
 *   1. 本地自定义音频（如 audio/apple.mp3，方便替换成爸妈录音）
 *   2. 安卓原生离线 TTS（Capacitor MainActivity 注入的 window.AndroidTTS）
 *   3. 浏览器内置 Web Speech API（桌面或手机浏览器预览时生效）
 * 音效：全部由 Web Audio API 实时合成，无需任何音频文件。
 */
(function (global) {
  let audioCtx = null;
  let muted = false;
  let currentAudio = null;
  const missingAudioCache = new Set();

  function getCtx() {
    if (!audioCtx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (Ctx) audioCtx = new Ctx();
    }
    if (audioCtx && audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    return audioCtx;
  }

  function playTone(freq, startOffset, duration, type, volume) {
    if (muted) return;
    const ctx = getCtx();
    if (!ctx) return;
    const now = ctx.currentTime + startOffset;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type || 'sine';
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(volume || 0.16, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  function playPop() {
    playTone(520, 0, 0.09, 'sine', 0.16);
    playTone(720, 0.04, 0.09, 'sine', 0.12);
  }

  function playFlip() {
    playTone(340, 0, 0.08, 'triangle', 0.12);
    playTone(460, 0.05, 0.09, 'triangle', 0.10);
  }

  function playSuccess() {
    playTone(523.25, 0, 0.14, 'sine', 0.16);     // C5
    playTone(659.25, 0.09, 0.15, 'sine', 0.16);  // E5
    playTone(783.99, 0.18, 0.24, 'sine', 0.18);  // G5
  }

  function playGentleRemind() {
    // 温和可爱的木琴双音，不吓到宝宝
    playTone(392.0, 0, 0.12, 'triangle', 0.14);
    playTone(329.63, 0.11, 0.16, 'triangle', 0.12);
  }

  function playCelebration() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5];
    const times = [0, 0.1, 0.2, 0.32, 0.48, 0.6];
    notes.forEach((n, i) => {
      playTone(n, times[i], i === notes.length - 1 ? 0.45 : 0.16, 'sine', 0.18);
    });
  }

  function stopSpeech() {
    if (currentAudio) {
      try {
        currentAudio.pause();
        currentAudio.currentTime = 0;
      } catch (_) {}
      currentAudio = null;
    }
    if (window.AndroidTTS && typeof window.AndroidTTS.stop === 'function') {
      try { window.AndroidTTS.stop(); } catch (_) {}
    }
    if ('speechSynthesis' in window) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function speakTTS(text) {
    if (muted || !text) return;

    // 优先调用安卓原生离线 TTS 桥接
    if (window.AndroidTTS && typeof window.AndroidTTS.isAvailable === 'function') {
      try {
        if (window.AndroidTTS.isAvailable()) {
          window.AndroidTTS.speak(text);
          return;
        }
      } catch (_) {}
    }

    // 其次回退到浏览器自带朗读
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
        const utter = new SpeechSynthesisUtterance(text);
        utter.lang = 'zh-CN';
        utter.rate = 0.92;
        utter.pitch = 1.08;
        const voices = window.speechSynthesis.getVoices() || [];
        const zhVoice = voices.find((v) => v.lang && v.lang.toLowerCase().includes('zh'));
        if (zhVoice) utter.voice = zhVoice;
        window.speechSynthesis.speak(utter);
      } catch (_) {}
    }
  }

  /**
   * 播报语音：若传入 audioUrl 且本地文件存在，优先播放本地录音，否则自动降级到离线 TTS
   */
  function speak(text, audioUrl) {
    if (muted) return;
    stopSpeech();

    if (audioUrl && !missingAudioCache.has(audioUrl)) {
      const audio = new Audio(audioUrl);
      currentAudio = audio;
      audio.addEventListener('error', () => {
        missingAudioCache.add(audioUrl);
        if (currentAudio === audio) currentAudio = null;
        speakTTS(text);
      }, { once: true });
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          missingAudioCache.add(audioUrl);
          speakTTS(text);
        });
      }
      return;
    }

    speakTTS(text);
  }

  function setMuted(flag) {
    muted = !!flag;
    if (muted) stopSpeech();
  }

  function isMuted() {
    return muted;
  }

  // 预热浏览器语音列表
  if ('speechSynthesis' in window) {
    window.speechSynthesis.getVoices();
  }

  global.SoundEngine = {
    playPop,
    playFlip,
    playSuccess,
    playGentleRemind,
    playCelebration,
    speak,
    stopSpeech,
    setMuted,
    isMuted
  };
})(window);
