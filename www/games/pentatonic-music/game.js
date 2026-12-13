/**
 * 玩法插件 06 · 五音小乐师（基于 BabyBox Harness v2.5）
 * - 宫(1) 商(2) 角(3) 徵(5) 羽(6) 纯五声音阶，纯离线 Web Audio 实时合成（编钟 / 古筝 / 木鱼）
 * - 自由弹奏模式 + 听音仿敲模式（2~4拍听觉工作记忆训练）
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_pentatonic_music_v1';

  const NOTES = [
    { idx: 0, char: '宫', icon: '🐣', solfege: '1 Do',  bg: 'linear-gradient(180deg, #FFD54F, #F9A825)', glow: 'rgba(255, 213, 79, 0.58)',  height: 'clamp(196px, 34vh, 258px)', color: '#F57F17' },
    { idx: 1, char: '商', icon: '🦊', solfege: '2 Re',  bg: 'linear-gradient(180deg, #FF8A65, #E64A19)', glow: 'rgba(255, 138, 101, 0.58)', height: 'clamp(182px, 31vh, 238px)', color: '#D84315' },
    { idx: 2, char: '角', icon: '🐸', solfege: '3 Mi',  bg: 'linear-gradient(180deg, #66BB6A, #2E7D32)', glow: 'rgba(102, 187, 106, 0.55)', height: 'clamp(168px, 28vh, 218px)', color: '#2E7D32' },
    { idx: 3, char: '徵', icon: '🐳', solfege: '5 Sol', bg: 'linear-gradient(180deg, #42A5F5, #1565C0)', glow: 'rgba(66, 165, 245, 0.55)',  height: 'clamp(154px, 25vh, 198px)', color: '#1565C0' },
    { idx: 4, char: '羽', icon: '🦋', solfege: '6 La',  bg: 'linear-gradient(180deg, #AB47BC, #6A1B9A)', glow: 'rgba(171, 71, 188, 0.55)',  height: 'clamp(140px, 22vh, 180px)', color: '#6A1B9A' }
  ];

  // 《茉莉花》经典五音启蒙乐句（索引对应 0宫 1商 2角 3徵 4羽）
  const JASMINE_DEMO = [
    [2, 340], [2, 340], [3, 340], [4, 340], [4, 340], [3, 560],
    [2, 340], [2, 340], [1, 340], [0, 340], [1, 340], [2, 620]
  ];

  const ageProfile = BabyBox.getAgeProfile();
  const saved = storage.get(STORAGE_KEY, {});
  const ageChanged = saved.lastAge !== ageProfile.age;

  const state = {
    mode: (!ageChanged && ['free', 'echo'].includes(saved.mode))
      ? saved.mode
      : (ageProfile.pentatonicMusic ? ageProfile.pentatonicMusic.mode : 'echo'),
    instrument: ['bell', 'guzheng', 'woodfish'].includes(saved.instrument) ? saved.instrument : 'bell',
    seqLen: (!ageChanged && [2, 3, 4].includes(saved.seqLen))
      ? saved.seqLen
      : (ageProfile.pentatonicMusic ? ageProfile.pentatonicMusic.seqLen : 2),
    muted: !!saved.muted,
    showQuickBar: saved.qbV296 ? !!saved.showQuickBar : false,
    sequence: [],
    inputIndex: 0,
    phase: 'free', // free | demo | listening | input | done
    busy: false
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const chimesRow = document.getElementById('chimesRow');
  const beatHud = document.getElementById('beatHud');
  const beatHudLabel = document.getElementById('beatHudLabel');
  const beatDots = document.getElementById('beatDots');
  const demoSongBtn = document.getElementById('demoSongBtn');
  const replaySeqBtn = document.getElementById('replaySeqBtn');
  const nextSeqBtn = document.getElementById('nextSeqBtn');
  const quickLenRow = document.getElementById('quickLenRow');
  const quickLenDivider = document.getElementById('quickLenDivider');
  const lenSettingGroup = document.getElementById('lenSettingGroup');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      mode: state.mode,
      instrument: state.instrument,
      seqLen: state.seqLen,
      muted: state.muted,
      showQuickBar: state.showQuickBar,
      qbV296: true
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'pentatonic-music',
    rootPrefix: '../../',
    onBeforeExit: () => sched.nextToken(),
    onMuteChange: (isMuted) => {
      state.muted = isMuted;
      saveSettings();
      syncUI();
    },
    onQuickBarChange: (visible) => {
      state.showQuickBar = visible;
      saveSettings();
      syncUI();
    },
    onOpenSettings: () => syncUI()
  });

  function spawnNoteIcon(btnEl, color) {
    const rect = btnEl.getBoundingClientRect();
    const el = document.createElement('span');
    el.className = 'note-fly';
    el.textContent = Math.random() < 0.5 ? '♪' : '♫';
    el.style.color = color || '#FF9F43';
    el.style.left = `${rect.left + rect.width * 0.42}px`;
    el.style.top = `${rect.top + rect.height * 0.25}px`;
    el.style.setProperty('--dx', `${(Math.random() - 0.5) * 60}px`);
    document.body.appendChild(el);
    setTimeout(() => el.remove(), 740);
  }

  function ringChimeVisual(noteIdx, durationMs) {
    const btn = chimesRow.querySelector(`.chime-btn[data-idx="${noteIdx}"]`);
    if (!btn) return;
    const note = NOTES[noteIdx];
    SoundEngine.playPentatonicNote(noteIdx, state.instrument);
    btn.classList.add('is-ringing');
    spawnNoteIcon(btn, note ? note.color : '#FF9F43');
    setTimeout(() => btn.classList.remove('is-ringing'), durationMs || 280);
  }

  function renderChimes() {
    chimesRow.innerHTML = '';
    NOTES.forEach((n) => {
      const unit = document.createElement('div');
      unit.className = 'chime-unit';
      unit.innerHTML = `
        <div class="chime-rope" aria-hidden="true"></div>
        <button class="chime-btn" data-idx="${n.idx}" type="button"
          style="--chime-bg:${n.bg};--chime-glow:${n.glow};--chime-h:${n.height}">
          <span class="chime-band" aria-hidden="true"></span>
          <span class="chime-char">${BabyBox.getAgeLevel() <= 3 ? n.icon : n.char}</span>
          <span class="chime-solfege">${BabyBox.getAgeLevel() <= 3 ? "♪" : n.solfege}</span>
        </button>
      `;
      const btn = unit.querySelector('.chime-btn');
      btn.addEventListener('pointerdown', (e) => {
        if (e.isPrimary === false) return;
        handleChimeTap(n.idx, btn);
      });
      chimesRow.appendChild(unit);
    });
  }

  function renderBeatDots(playingIdx) {
    beatDots.innerHTML = '';
    for (let i = 0; i < state.sequence.length; i++) {
      const dot = document.createElement('span');
      dot.className = 'beat-dot';
      if (playingIdx === i) dot.classList.add('playing');
      else if (i < state.inputIndex) dot.classList.add('lit');
      beatDots.appendChild(dot);
    }
  }

  function playEchoSequence() {
    const token = sched.nextToken();
    state.phase = 'listening';
    state.busy = true;
    state.inputIndex = 0;
    beatHudLabel.textContent = '仔细听声音，看亮灯哦…';
    renderBeatDots(-1);
    chrome.setBanner('👂 仔细听一听，看哪个编钟亮起来啦！', false);

    let offset = 360;
    state.sequence.forEach((noteIdx, step) => {
      sched.schedule(() => {
        if (token !== sched.currentToken()) return;
        renderBeatDots(step);
        ringChimeVisual(noteIdx, 420);
      }, offset);
      offset += 640;
    });

    sched.schedule(() => {
      if (token !== sched.currentToken()) return;
      state.phase = 'input';
      state.busy = false;
      beatHudLabel.textContent = '轮到你啦！按顺序敲出来';
      renderBeatDots(-1);
      chrome.setBanner(`🎵 轮到你啦！请按顺序敲出 ${state.sequence.length} 下`, true);
    }, offset + 180);
  }

  function startEchoRound() {
    sched.nextToken();
    SoundEngine.stopSpeech();
    nextSeqBtn.classList.add('hidden');
    replaySeqBtn.classList.remove('hidden');
    demoSongBtn.classList.add('hidden');
    beatHud.classList.remove('hidden');

    // 生成悦耳且避免全部相同音符的五音序列
    const seq = [];
    for (let i = 0; i < state.seqLen; i++) {
      let pick = Math.floor(Math.random() * 5);
      if (i > 0 && seq[i - 1] === pick && Math.random() < 0.7) {
        pick = (pick + 1 + Math.floor(Math.random() * 4)) % 5;
      }
      seq.push(pick);
    }
    state.sequence = seq;
    state.inputIndex = 0;

    let sDone = false;
    SoundEngine.speak('仔细听好五音，等会跟着敲出来哦', 'music_listen.mp3', () => {
      if (sDone) return;
      sDone = true;
      playEchoSequence();
    });
  }

  function startFreeMode() {
    sched.nextToken();
    SoundEngine.stopSpeech();
    state.phase = 'free';
    state.busy = false;
    beatHud.classList.add('hidden');
    replaySeqBtn.classList.add('hidden');
    nextSeqBtn.classList.add('hidden');
    demoSongBtn.classList.remove('hidden');
    chrome.setBanner('🎵 点一点宫商角徵羽，自由弹奏好听的小曲吧！', false);
  }

  function playDemoJasmine() {
    if (state.busy && state.phase === 'demo') {
      sched.nextToken();
      state.phase = 'free';
      state.busy = false;
      chrome.setBanner('🎵 轮到宝宝自己自由弹奏啦！', false);
      return;
    }
    const token = sched.nextToken();
    state.phase = 'demo';
    state.busy = true;
    chrome.setBanner('🎶 正在示范中国名曲《茉莉花》五音片段…', false);

    let offset = 150;
    JASMINE_DEMO.forEach(([noteIdx, dur]) => {
      sched.schedule(() => {
        if (token !== sched.currentToken()) return;
        ringChimeVisual(noteIdx, Math.max(240, dur - 60));
      }, offset);
      offset += dur;
    });

    sched.schedule(() => {
      if (token !== sched.currentToken()) return;
      state.phase = 'free';
      state.busy = false;
      chrome.setBanner('🎵 示范完啦，宝宝也来敲一敲吧！', false);
    }, offset + 220);
  }

  function handleChimeTap(noteIdx, btnEl) {
    if (state.mode === 'free') {
      if (state.phase === 'demo') {
        sched.nextToken();
        state.phase = 'free';
        state.busy = false;
      }
      ringChimeVisual(noteIdx, 260);
      utils.spawnSparkles(btnEl);
      const n = NOTES[noteIdx];
      chrome.setBanner(`🎵 ${n.char}音（${n.solfege}）真好听！`, false);
      return;
    }

    if (state.busy || state.phase !== 'input') return;

    const expected = state.sequence[state.inputIndex];
    if (noteIdx === expected) {
      ringChimeVisual(noteIdx, 300);
      utils.spawnSparkles(btnEl);
      state.inputIndex += 1;
      renderBeatDots(-1);

      if (state.inputIndex >= state.sequence.length) {
        const token = sched.nextToken();
        state.phase = 'done';
        state.busy = true;
        beatHudLabel.textContent = '🎉 全部敲对啦！';
        chrome.setBanner('🎉 太棒啦！你是小小五音乐师！', false);
        BabyBox.emit('game:round_complete', { gameId: 'pentatonic-music', seqLen: state.seqLen });

        sched.schedule(() => {
          SoundEngine.playCelebration();
          Confetti.burst();
          SoundEngine.speak('太棒啦，敲得真好听，你是小小乐师', 'music_pass.mp3', () => {
            if (token !== sched.currentToken()) return;
            state.busy = false;
            nextSeqBtn.classList.remove('hidden');
          });
        }, 380);
      }
      return;
    }

    // 敲错：温和提示并自动重播本段乐句
    const token = sched.nextToken();
    state.busy = true;
    btnEl.classList.remove('is-wrong');
    void btnEl.offsetWidth;
    btnEl.classList.add('is-wrong');
    SoundEngine.playGentleRemind();
    chrome.setBanner('差一点点哦，再听一遍重新敲吧！', false);
    SoundEngine.speak('差一点点哦，我们再听一遍吧', 'music_retry.mp3', () => {
      if (token !== sched.currentToken()) return;
      sched.schedule(() => playEchoSequence(), 280);
    });
  }

  function startMode() {
    syncUI();
    if (state.mode === 'echo') startEchoRound();
    else startFreeMode();
  }

  demoSongBtn.addEventListener('click', () => playDemoJasmine());
  replaySeqBtn.addEventListener('click', () => {
    if (state.mode === 'echo' && !state.busy) playEchoSequence();
  });
  nextSeqBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startEchoRound();
  });

  if (chrome.bannerEl) {
    chrome.bannerEl.addEventListener('click', () => {
      if (state.mode === 'echo' && state.phase === 'input' && !state.busy) {
        playEchoSequence();
      }
    });
  }

  function syncUI() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);

    const showLen = state.mode === 'echo';
    if (quickLenRow) quickLenRow.classList.toggle('hidden', !showLen);
    if (quickLenDivider) quickLenDivider.classList.toggle('hidden', !showLen);
    if (lenSettingGroup) lenSettingGroup.classList.toggle('hidden', !showLen);

    document.querySelectorAll('#quickModeRow .q-chip, #modeChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    document.querySelectorAll('#quickInstRow .q-chip, #instChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.inst === state.instrument);
    });
    document.querySelectorAll('#quickLenRow .q-chip, #lenChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.len) === state.seqLen);
    });

    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
  }

  document.querySelectorAll('#quickModeRow .q-chip, #modeChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.mode = btn.dataset.mode;
      saveSettings();
      startMode();
    });
  });

  document.querySelectorAll('#quickInstRow .q-chip, #instChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.instrument = btn.dataset.inst;
      saveSettings();
      syncUI();
      SoundEngine.playPentatonicNote(2, state.instrument);
    });
  });

  document.querySelectorAll('#quickLenRow .q-chip, #lenChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.seqLen = Number(btn.dataset.len);
      saveSettings();
      startMode();
    });
  });

  voiceToggleBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    SoundEngine.setMuted(state.muted);
    saveSettings();
    syncUI();
  });

  quickBarToggleBtn.addEventListener('click', () => {
    state.showQuickBar = !state.showQuickBar;
    saveSettings();
    syncUI();
  });

  renderChimes();
  startMode();
})();
