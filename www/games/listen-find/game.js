(function () {
  ToddlerGuard.init();
  SoundEngine.setAudioBase('../../audio/');

  const STORAGE_KEY = 'baby_listen_find_settings_v3';
  const LEGACY_STORAGE_KEY = 'baby_listen_find_settings_v2';
  const VALID_CATS = ['all', 'animals', 'fruits', 'vehicles', 'shapes', 'colors', 'life'];
  const VALID_LEVELS = ['basic', 'all', 'advanced'];
  const SPARK_COLORS = ['#FF9F43', '#48C78E', '#FF7B7B', '#FFD54F', '#54A0FF', '#F48FB1'];

  const state = {
    category: 'all',
    level: 'basic',        // basic（3岁日常，默认）| all（含进阶）| advanced（仅进阶）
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
      if (VALID_CATS.includes(saved.category)) state.category = saved.category;
      if (VALID_LEVELS.includes(saved.level)) state.level = saved.level;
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
  const settingsBtnLabel = settingsBtn.querySelector('.hold-label');
  const levelSettingLabel = document.getElementById('levelSettingLabel');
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
        level: state.level,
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

  function getFilteredPool(cat, lvl) {
    const all = window.BABY_CARDS || [];
    return all.filter((c) => {
      const catOk = cat === 'all' || c.category === cat;
      const cardLvl = c.level || 'basic';
      const lvlOk = lvl === 'all' || cardLvl === lvl;
      return catOk && lvlOk;
    });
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
    if (settingsBtnLabel) {
      settingsBtnLabel.textContent = state.level === 'basic' ? '⚙️ 设置' : '⚙️ 进阶';
    }
  }

  function speakCardIntro(card, onEnd) {
    if (state.fullSpeech && card.speech) {
      SoundEngine.speak(card.speech, `intro_${card.id}.mp3`, onEnd);
    } else {
      SoundEngine.speak(card.name, `${card.id}.mp3`, onEnd);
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

    let pool = getFilteredPool(state.category, state.level);
    if (pool.length < state.count && state.level === 'advanced') {
      pool = getFilteredPool('all', 'advanced');
    }
    if (pool.length < state.count) {
      pool = getFilteredPool(state.category, 'all');
    }
    if (pool.length < state.count) {
      pool = window.BABY_CARDS || [];
    }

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
      const token = state.roundToken;

      cardEl.classList.add('is-correct');
      Array.from(cardsGrid.children).forEach((el, i) => {
        if (i !== idx) el.classList.add('is-dimmed');
      });

      promptBanner.textContent = `🎉 真棒！这就是${card.name}！`;
      promptBanner.classList.remove('can-replay');
      SoundEngine.playCelebration();
      spawnSparkles(cardEl);
      Confetti.burst();

      // 核心修复：必须等完整语音彻底念完 + 最少庆祝动画时间(1200ms)都满足，再停顿 650ms 才进下一关
      let speechDone = false;
      let minWaitDone = false;
      const tryAdvance = () => {
        if (token !== state.roundToken || !speechDone || !minWaitDone) return;
        if (state.autoNext) {
          schedule(() => startRound(), 650);
        } else {
          state.busy = false;
          bottomBar.classList.remove('hidden');
        }
      };

      schedule(() => {
        minWaitDone = true;
        tryAdvance();
      }, 1200);

      speakCardIntro(card, () => {
        speechDone = true;
        tryAdvance();
      });
      return;
    }

    // 点错：等“这是XX哦”说完再温和重问目标，避免声音打架
    state.busy = true;
    const token = state.roundToken;
    cardEl.classList.remove('is-wrong');
    void cardEl.offsetWidth;
    cardEl.classList.add('is-wrong');
    SoundEngine.playGentleRemind();
    promptBanner.textContent = `这是${card.name}哦，再找找${target.name}`;

    let wrongSpeechDone = false;
    let wrongMinDone = false;
    const tryRecover = () => {
      if (token !== state.roundToken || !wrongSpeechDone || !wrongMinDone) return;
      schedule(() => {
        cardEl.classList.remove('is-wrong');
        state.busy = false;
        speakQuestion(target);
      }, 320);
    };

    schedule(() => {
      wrongMinDone = true;
      tryRecover();
    }, 800);

    SoundEngine.speak(`这是${card.name}哦`, `this_${card.id}.mp3`, () => {
      wrongSpeechDone = true;
      tryRecover();
    });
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
      if (state.level === 'advanced' && getFilteredPool(state.category, 'advanced').length < state.count) {
        state.level = 'all';
        ToddlerGuard.showToast('当前分类进阶卡较少，已自动切为「含进阶」');
      }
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
    document.querySelectorAll('#levelChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.level === state.level);
    });
    if (levelSettingLabel) {
      const matched = getFilteredPool(state.category, state.level).length;
      const lvlName = state.level === 'basic' ? '基础' : (state.level === 'all' ? '含进阶' : '仅进阶');
      levelSettingLabel.textContent = `词库难度（当前「${lvlName}」· 共 ${matched} 张）`;
    }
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
      if (state.level === 'advanced' && getFilteredPool(state.category, 'advanced').length < state.count) {
        state.level = 'all';
        ToddlerGuard.showToast('当前分类进阶卡较少，已自动切为「含进阶」');
      }
      saveSettings();
      renderSettingsUI();
      startRound();
    });
  });

  document.querySelectorAll('#levelChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.level = btn.dataset.level;
      if (state.level === 'advanced' && state.category !== 'all' && getFilteredPool(state.category, 'advanced').length < state.count) {
        state.category = 'all';
        ToddlerGuard.showToast('已切换为「混合 + 仅进阶」，覆盖全部进阶认知卡片');
      }
      saveSettings();
      renderSettingsUI();
      startRound();
    });
  });

  document.querySelectorAll('#countChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.count = Number(btn.dataset.count);
      if (state.level === 'advanced' && state.category !== 'all' && getFilteredPool(state.category, 'advanced').length < state.count) {
        state.category = 'all';
      }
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
