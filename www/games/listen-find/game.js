(function () {
  ToddlerGuard.init();
  SoundEngine.setAudioBase('../../audio/');

  const STORAGE_KEY = 'baby_listen_find_settings_v2';
  const LEGACY_STORAGE_KEY = 'baby_listen_find_settings_v1';
  const SPARK_COLORS = ['#FF9F43', '#48C78E', '#FF7B7B', '#FFD54F', '#54A0FF', '#F48FB1'];

  const state = {
    category: 'all',
    count: 2,
    autoNext: true,
    muted: false,
    fullSpeech: true,
    showQuickBar: true,
    cards: [],
    targetIndex: 0,
    lastTargetId: null,
    solved: false,
    busy: false,
    roundToken: 0
  };

  let timers = [];
  function clearTimers() {
    timers.forEach((id) => clearTimeout(id));
    timers = [];
  }
  function schedule(fn, delay) {
    const token = state.roundToken;
    const id = setTimeout(() => {
      timers = timers.filter((t) => t !== id);
      if (token !== state.roundToken) return;
      fn();
    }, delay);
    timers.push(id);
    return id;
  }

  try {
    const raw = localStorage.getItem(STORAGE_KEY) || localStorage.getItem(LEGACY_STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      if (saved.category) state.category = saved.category;
      if (saved.count >= 2 && saved.count <= 6) state.count = saved.count;
      if (typeof saved.autoNext === 'boolean') state.autoNext = saved.autoNext;
      if (typeof saved.muted === 'boolean') state.muted = saved.muted;
      if (typeof saved.fullSpeech === 'boolean') state.fullSpeech = saved.fullSpeech;
      if (typeof saved.showQuickBar === 'boolean') state.showQuickBar = saved.showQuickBar;
    }
  } catch (_) {}

  SoundEngine.setMuted(state.muted);

  const cardsGrid = document.getElementById('cardsGrid');
  const promptBanner = document.getElementById('promptBanner');
  const bottomBar = document.getElementById('bottomBar');
  const nextBtn = document.getElementById('nextBtn');
  const backHallBtn = document.getElementById('backHallBtn');
  const quickVoiceBtn = document.getElementById('quickVoiceBtn');
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsModal = document.getElementById('settingsModal');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const fullSpeechToggleBtn = document.getElementById('fullSpeechToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');
  const newRoundBtn = document.getElementById('newRoundBtn');
  const quickBar = document.getElementById('quickBar');
  const lockBarBtn = document.getElementById('lockBarBtn');

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        category: state.category,
        count: state.count,
        autoNext: state.autoNext,
        muted: state.muted,
        fullSpeech: state.fullSpeech,
        showQuickBar: state.showQuickBar
      }));
    } catch (_) {}
  }

  function shuffle(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function spawnSparkles(el) {
    const rect = el.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    for (let i = 0; i < 10; i++) {
      const dot = document.createElement('span');
      dot.className = 'tap-spark';
      const angle = (Math.PI * 2 * i) / 10 + (Math.random() - 0.5) * 0.4;
      const dist = 42 + Math.random() * 44;
      dot.style.left = `${cx - 6}px`;
      dot.style.top = `${cy - 6}px`;
      dot.style.background = SPARK_COLORS[i % SPARK_COLORS.length];
      dot.style.setProperty('--dx', `${Math.cos(angle) * dist}px`);
      dot.style.setProperty('--dy', `${Math.sin(angle) * dist}px`);
      document.body.appendChild(dot);
      setTimeout(() => dot.remove(), 580);
    }
  }

  function syncQuickControls() {
    quickBar.classList.toggle('hidden', !state.showQuickBar);
    quickVoiceBtn.textContent = state.muted ? '🔇' : '🔊';
    quickVoiceBtn.classList.toggle('is-muted', state.muted);

    document.querySelectorAll('#quickCatRow .q-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === state.category);
    });
    document.querySelectorAll('#quickCountRow .q-chip').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.count);
    });
  }

  function speakCardIntro(card) {
    if (state.fullSpeech && card.speech) {
      SoundEngine.speak(card.speech, `intro_${card.id}.mp3`);
    } else {
      SoundEngine.speak(card.name, `${card.id}.mp3`);
    }
  }

  function speakQuestion(card) {
    promptBanner.textContent = `🔊 ${card.name}在哪里呀？`;
    promptBanner.classList.add('can-replay');
    SoundEngine.speak(`${card.name}在哪里呀`, `find_${card.id}.mp3`);
  }

  function startRound() {
    state.roundToken += 1;
    clearTimers();
    SoundEngine.stopSpeech();

    const all = window.BABY_CARDS || [];
    const pool = state.category === 'all'
      ? all
      : all.filter((c) => c.category === state.category);

    // 优先保证目标不和上一轮重复
    const candidateTargets = pool.filter((c) => c.id !== state.lastTargetId);
    const targetCard = shuffle(candidateTargets.length ? candidateTargets : pool)[0];
    state.lastTargetId = targetCard.id;

    const distractors = shuffle(pool.filter((c) => c.id !== targetCard.id)).slice(0, state.count - 1);
    state.cards = shuffle([targetCard].concat(distractors));
    state.targetIndex = state.cards.findIndex((c) => c.id === targetCard.id);
    state.solved = false;
    state.busy = false;

    bottomBar.classList.add('hidden');
    cardsGrid.className = `cards-row count-${state.count}`;
    cardsGrid.innerHTML = '';

    state.cards.forEach((card, idx) => {
      const slot = document.createElement('div');
      slot.className = 'card-slot';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pic-card';
      btn.style.background = card.bg;
      btn.innerHTML = `<div class="card-art">${card.svg}</div>`;
      btn.addEventListener('click', () => handleTap(idx, btn));

      const caption = document.createElement('div');
      caption.className = 'card-caption';
      caption.textContent = card.name;

      slot.appendChild(btn);
      slot.appendChild(caption);
      cardsGrid.appendChild(slot);
    });

    syncQuickControls();
    schedule(() => speakQuestion(targetCard), 180);
  }

  function handleTap(idx, cardEl) {
    if (state.busy) return;
    const card = state.cards[idx];
    const target = state.cards[state.targetIndex];

    if (state.solved) {
      SoundEngine.playPop();
      cardEl.classList.remove('bounce');
      void cardEl.offsetWidth;
      cardEl.classList.add('bounce');
      spawnSparkles(cardEl);
      speakCardIntro(card);
      return;
    }

    if (idx === state.targetIndex) {
      state.solved = true;
      state.busy = true;
      cardEl.classList.add('is-correct');
      Array.from(cardsGrid.children).forEach((el, i) => {
        if (i !== idx) el.classList.add('is-dimmed');
      });

      promptBanner.textContent = `🎉 真棒！这就是${card.name}！`;
      promptBanner.classList.remove('can-replay');
      SoundEngine.playCelebration();
      spawnSparkles(cardEl);
      Confetti.burst();
      speakCardIntro(card);

      if (state.autoNext) {
        schedule(() => startRound(), 1550);
      } else {
        schedule(() => {
          state.busy = false;
          bottomBar.classList.remove('hidden');
        }, 650);
      }
      return;
    }

    // 点错：温和晃动并报出点到的名字，引导继续找目标
    state.busy = true;
    cardEl.classList.remove('is-wrong');
    void cardEl.offsetWidth;
    cardEl.classList.add('is-wrong');
    SoundEngine.playGentleRemind();
    promptBanner.textContent = `这是${card.name}哦，再找找${target.name}`;
    SoundEngine.speak(`这是${card.name}哦`, `this_${card.id}.mp3`);

    schedule(() => {
      cardEl.classList.remove('is-wrong');
      state.busy = false;
      speakQuestion(target);
    }, 1150);
  }

  promptBanner.addEventListener('click', () => {
    if (state.solved || state.busy) return;
    const target = state.cards[state.targetIndex];
    if (!target) return;
    SoundEngine.playPop();
    speakQuestion(target);
  });

  nextBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startRound();
  });

  quickVoiceBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    SoundEngine.setMuted(state.muted);
    saveSettings();
    syncQuickControls();
    renderSettingsUI();
    if (!state.muted) {
      SoundEngine.playSuccess();
      SoundEngine.speak('声音打开啦', 'voice_on.mp3');
    }
  });

  document.querySelectorAll('#quickCatRow .q-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.category = btn.dataset.cat;
      saveSettings();
      renderSettingsUI();
      startRound();
    });
  });

  document.querySelectorAll('#quickCountRow .q-chip').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.count = Number(btn.dataset.count);
      saveSettings();
      renderSettingsUI();
      startRound();
    });
  });

  lockBarBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    state.showQuickBar = false;
    saveSettings();
    syncQuickControls();
    ToddlerGuard.showToast('已隐藏快捷栏，长按右上角「设置」可恢复');
  });

  ToddlerGuard.bindLongPress(backHallBtn, {
    duration: 1200,
    hint: '返回大厅：请按住不放 1 秒',
    onTrigger: () => {
      state.roundToken += 1;
      clearTimers();
      SoundEngine.stopSpeech();
      window.location.href = '../../index.html';
    }
  });

  function renderSettingsUI() {
    document.querySelectorAll('#catChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.cat === state.category);
    });
    document.querySelectorAll('#countChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.count);
    });
    document.querySelectorAll('#paceChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', (btn.dataset.auto === 'true') === state.autoNext);
    });
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    fullSpeechToggleBtn.classList.toggle('active', state.fullSpeech);
    fullSpeechToggleBtn.textContent = state.fullSpeech ? '完整描述语音：开' : '完整描述语音：关';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
  }

  ToddlerGuard.bindLongPress(settingsBtn, {
    duration: 1200,
    hint: '家长设置：请按住不放 1 秒',
    onTrigger: () => {
      renderSettingsUI();
      settingsModal.classList.add('open');
    }
  });

  closeSettingsBtn.addEventListener('click', () => settingsModal.classList.remove('open'));
  settingsModal.addEventListener('click', (e) => {
    if (e.target === settingsModal) settingsModal.classList.remove('open');
  });

  document.querySelectorAll('#catChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.category = btn.dataset.cat;
      saveSettings();
      renderSettingsUI();
      startRound();
    });
  });

  document.querySelectorAll('#countChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.count = Number(btn.dataset.count);
      saveSettings();
      renderSettingsUI();
      startRound();
    });
  });

  document.querySelectorAll('#paceChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.autoNext = btn.dataset.auto === 'true';
      saveSettings();
      renderSettingsUI();
      startRound();
    });
  });

  voiceToggleBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    SoundEngine.setMuted(state.muted);
    saveSettings();
    syncQuickControls();
    renderSettingsUI();
  });

  fullSpeechToggleBtn.addEventListener('click', () => {
    state.fullSpeech = !state.fullSpeech;
    saveSettings();
    renderSettingsUI();
  });

  quickBarToggleBtn.addEventListener('click', () => {
    state.showQuickBar = !state.showQuickBar;
    saveSettings();
    syncQuickControls();
    renderSettingsUI();
  });

  newRoundBtn.addEventListener('click', () => {
    settingsModal.classList.remove('open');
    startRound();
  });

  startRound();
})();
