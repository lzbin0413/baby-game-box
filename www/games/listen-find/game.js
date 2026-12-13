(function () {
  ToddlerGuard.init();
  SoundEngine.setAudioBase('../../audio/');

  const STORAGE_KEY = 'baby_listen_find_settings_v1';

  const state = {
    category: 'all',
    count: 2,
    autoNext: true,
    muted: false,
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
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    if (saved.category) state.category = saved.category;
    if ([2, 3, 4, 6].includes(saved.count)) state.count = saved.count;
    if (typeof saved.autoNext === 'boolean') state.autoNext = saved.autoNext;
    if (typeof saved.muted === 'boolean') state.muted = saved.muted;
  } catch (_) {}

  SoundEngine.setMuted(state.muted);

  const cardsGrid = document.getElementById('cardsGrid');
  const promptBanner = document.getElementById('promptBanner');
  const bottomBar = document.getElementById('bottomBar');
  const nextBtn = document.getElementById('nextBtn');
  const backHallBtn = document.getElementById('backHallBtn');
  const settingsBtn = document.getElementById('settingsBtn');
  const settingsModal = document.getElementById('settingsModal');
  const closeSettingsBtn = document.getElementById('closeSettingsBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const newRoundBtn = document.getElementById('newRoundBtn');

  function saveSettings() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        category: state.category,
        count: state.count,
        autoNext: state.autoNext,
        muted: state.muted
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

  function speakQuestion(card) {
    promptBanner.textContent = `🔊 ${card.name}在哪里呀？`;
    SoundEngine.speak(`${card.name}在哪里呀`, `../../audio/find_${card.id}.mp3`);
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
    cardsGrid.className = `cards-grid count-${state.count}`;
    cardsGrid.innerHTML = '';

    state.cards.forEach((card, idx) => {
      const slot = document.createElement('div');
      slot.className = 'pic-slot';
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pic-card';
      btn.style.background = card.bg;
      btn.innerHTML = `<div class="pic-art">${card.svg}</div>`;
      btn.addEventListener('click', () => handleTap(idx, btn));
      const caption = document.createElement('div');
      caption.className = 'pic-caption';
      caption.textContent = card.name;
      slot.appendChild(btn);
      slot.appendChild(caption);
      cardsGrid.appendChild(slot);
    });

    schedule(() => speakQuestion(targetCard), 180);
  }

  function handleTap(idx, cardEl) {
    if (state.busy) return;
    const card = state.cards[idx];
    const target = state.cards[state.targetIndex];

    if (state.solved) {
      SoundEngine.playPop();
      SoundEngine.speak(card.speech || card.name, `intro_${card.id}.mp3`);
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
      SoundEngine.playCelebration();
      Confetti.burst();
      SoundEngine.speak(card.speech || `这就是${card.name}`, `intro_${card.id}.mp3`);

      if (state.autoNext) {
        schedule(() => startRound(), 1450);
      } else {
        schedule(() => {
          state.busy = false;
          bottomBar.classList.remove('hidden');
        }, 600);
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
    SoundEngine.speak(`这是${card.name}哦`, `../../audio/this_${card.id}.mp3`);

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
    renderSettingsUI();
  });

  newRoundBtn.addEventListener('click', () => {
    settingsModal.classList.remove('open');
    startRound();
  });

  startRound();
})();
