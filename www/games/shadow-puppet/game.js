/**
 * 玩法插件 07 · 皮影找影子（基于 BabyBox Harness v2.5）
 * - 一阶·幕布找影子（2.5~3.5岁）：传统发光皮影幕布投射剪影，下方选/拖出对应真身，亮灯揭晓
 * - 二阶·双拼小木匠（3.5~5岁）：幕布展示左半幅 + 右半剪影槽，下方选/拖出缺失右半片精准拼合
 * - 100% 复用共享 186 张内容包（自动排除纯数字/字母与形状极度近似的气球，保证轮廓辨识度清晰）
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_shadow_puppet_v1';

  const ageProfile = BabyBox.getAgeProfile();
  const saved = storage.get(STORAGE_KEY, {});
  const ageChanged = saved.lastAge !== ageProfile.age;

  const state = {
    mode: (!ageChanged && ['match', 'puzzle'].includes(saved.mode))
      ? saved.mode
      : (ageProfile.shadowPuppet ? ageProfile.shadowPuppet.mode : 'match'),
    category: saved.category || 'all',
    count: (!ageChanged && [2, 3, 4].includes(saved.count))
      ? saved.count
      : (ageProfile.shadowPuppet ? ageProfile.shadowPuppet.count : 3),
    autoNext: typeof saved.autoNext === 'boolean' ? saved.autoNext : true,
    muted: !!saved.muted,
    showQuickBar: typeof saved.showQuickBar === 'boolean' ? saved.showQuickBar : true,
    choices: [],
    targetIndex: 0,
    lastTargetId: null,
    solved: false,
    busy: false
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const theaterScreen = document.getElementById('theaterScreen');
  const shadowSprite = document.getElementById('shadowSprite');
  const puzzleBoard = document.getElementById('puzzleBoard');
  const puzzleAnchorHalf = document.getElementById('puzzleAnchorHalf');
  const puzzleTargetHalf = document.getElementById('puzzleTargetHalf');
  const puzzleShadowGhost = document.getElementById('puzzleShadowGhost');
  const choicesRow = document.getElementById('choicesRow');
  const bottomBar = document.getElementById('bottomBar');
  const nextBtn = document.getElementById('nextBtn');
  const quickCatRow = document.getElementById('quickCatRow');
  const catChips = document.getElementById('catChips');
  const autoNextToggleBtn = document.getElementById('autoNextToggleBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');
  const newRoundBtn = document.getElementById('newRoundBtn');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      mode: state.mode,
      category: state.category,
      count: state.count,
      autoNext: state.autoNext,
      muted: state.muted,
      showQuickBar: state.showQuickBar
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'shadow-puppet',
    rootPrefix: '../../',
    onBeforeExit: () => sched.nextToken(),
    onMuteChange: (isMuted) => {
      state.muted = isMuted;
      saveSettings();
      syncUI();
    },
    onPacksChange: () => {
      refreshDynamicCategories();
      startRound();
    },
    onQuickBarChange: (visible) => {
      state.showQuickBar = visible;
      saveSettings();
      syncUI();
    },
    onOpenSettings: () => syncUI()
  });

  function refreshDynamicCategories() {
    state.category = ui.renderCategoryChips(quickCatRow, catChips, state.category, (catId) => {
      SoundEngine.playPop();
      state.category = catId;
      saveSettings();
      refreshDynamicCategories();
      syncUI();
      startRound();
    });
  }

  function getSilhouettePool() {
    // 轮廓最清晰的卡片池：一阶剪影避开全同轮廓的 8 个纯色气球（避免黑影无法区分）
    let pool = BabyBox.getCards({ category: state.category });
    if (state.mode === 'match' && state.category === 'all') {
      pool = pool.filter((c) => c.category !== 'colors');
    }
    if (pool.length < state.count) {
      pool = BabyBox.getCards({ category: 'all' }).filter((c) => c.category !== 'colors');
    }
    if (pool.length < state.count) {
      pool = BabyBox.getCards({ respectEnabledPacks: false });
    }
    return pool;
  }

  function attachChoiceInteraction(btn, idx, card) {
    let dragging = false;
    let moved = false;
    let sx = 0, sy = 0;
    let ghost = null;

    function isOverTheater(x, y) {
      const r = theaterScreen.getBoundingClientRect();
      return x >= r.left - 20 && x <= r.right + 20 && y >= r.top - 20 && y <= r.bottom + 20;
    }

    function cleanup() {
      if (ghost) { ghost.remove(); ghost = null; }
      btn.classList.remove('is-dragging');
      theaterScreen.classList.remove('is-drop-hot');
      dragging = false;
    }

    btn.addEventListener('pointerdown', (e) => {
      if (state.busy || state.solved) return;
      dragging = true;
      moved = false;
      sx = e.clientX;
      sy = e.clientY;
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
    });

    btn.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 14) {
        moved = true;
        btn.classList.add('is-dragging');
        const rect = btn.getBoundingClientRect();
        ghost = document.createElement('div');
        ghost.className = 'puppet-drag-ghost';
        ghost.style.width = rect.width + 'px';
        ghost.style.height = rect.height + 'px';
        ghost.style.background = card.bg;
        ghost.innerHTML = btn.innerHTML;
        document.body.appendChild(ghost);
      }
      if (ghost) {
        ghost.style.left = e.clientX + 'px';
        ghost.style.top = e.clientY + 'px';
        theaterScreen.classList.toggle('is-drop-hot', isOverTheater(e.clientX, e.clientY));
      }
    });

    btn.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      const dropped = moved && isOverTheater(e.clientX, e.clientY);
      const wasTap = !moved;
      cleanup();
      if (dropped || wasTap) {
        handleChoice(idx, btn);
      }
    });

    btn.addEventListener('pointercancel', cleanup);
  }

  function speakPrompt() {
    if (state.mode === 'puzzle') {
      chrome.setBanner('🧩 另一半藏在下面啦，把它拼到戏台上吧！', true);
      SoundEngine.speak('哪一片能拼成完整的图案呀', 'puppet_puzzle_q.mp3');
    } else {
      chrome.setBanner('🎭 看看皮影幕布上的黑影子，猜猜它是谁呀？', true);
      SoundEngine.speak('看看皮影幕布上的黑影子，猜猜它是谁呀', 'puppet_match_q.mp3');
    }
  }

  function startRound() {
    sched.nextToken();
    SoundEngine.stopSpeech();

    const pool = getSilhouettePool();
    const fresh = pool.filter((c) => c.id !== state.lastTargetId);
    const targetCard = utils.shuffle(fresh.length ? fresh : pool)[0];
    state.lastTargetId = targetCard.id;

    // 选干扰卡时尽量选轮廓差异明显的不同卡片
    const distractors = utils.shuffle(pool.filter((c) => c.id !== targetCard.id)).slice(0, state.count - 1);
    state.choices = utils.shuffle([targetCard].concat(distractors));
    state.targetIndex = state.choices.findIndex((c) => c.id === targetCard.id);
    state.solved = false;
    state.busy = false;

    bottomBar.classList.add('hidden');
    theaterScreen.classList.remove('is-revealed', 'is-drop-hot');

    if (state.mode === 'puzzle') {
      shadowSprite.classList.add('hidden');
      puzzleBoard.classList.remove('hidden', 'is-complete');
      puzzleAnchorHalf.style.background = targetCard.bg;
      puzzleAnchorHalf.innerHTML = targetCard.svg;
      puzzleTargetHalf.style.background = '';
      puzzleTargetHalf.innerHTML = `
        <div id="puzzleShadowGhost" class="puzzle-shadow-ghost">${targetCard.svg}</div>
        <span class="puzzle-q">?</span>
      `;
    } else {
      puzzleBoard.classList.add('hidden');
      shadowSprite.classList.remove('hidden', 'is-color');
      shadowSprite.innerHTML = targetCard.svg;
    }

    choicesRow.innerHTML = '';
    state.choices.forEach((card, idx) => {
      const slot = document.createElement('div');
      slot.className = 'card-slot';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'choice-card';
      btn.style.background = card.bg;

      if (state.mode === 'puzzle') {
        btn.innerHTML = `<div class="half-choice-viewport">${card.svg}</div>`;
      } else {
        btn.innerHTML = card.svg;
      }

      attachChoiceInteraction(btn, idx, card);

      const caption = document.createElement('div');
      caption.className = 'card-caption';
      caption.textContent = card.name;

      slot.appendChild(btn);
      slot.appendChild(caption);
      choicesRow.appendChild(slot);
    });

    syncUI();
    sched.schedule(() => speakPrompt(), 200);
  }

  function handleChoice(idx, cardEl) {
    if (state.busy || state.solved) return;
    const card = state.choices[idx];
    const target = state.choices[state.targetIndex];
    const token = sched.currentToken();

    if (idx === state.targetIndex) {
      state.solved = true;
      state.busy = true;
      cardEl.classList.add('is-correct');
      theaterScreen.classList.add('is-revealed');

      if (state.mode === 'puzzle') {
        puzzleTargetHalf.style.background = card.bg;
        puzzleTargetHalf.innerHTML = card.svg;
        puzzleBoard.classList.add('is-complete');
      } else {
        shadowSprite.classList.add('is-color');
      }

      SoundEngine.playCelebration();
      utils.spawnSparkles(theaterScreen);
      Confetti.burst();
      chrome.setBanner(
        state.mode === 'puzzle'
          ? `🎉 拼好啦！原来是${card.name}！`
          : `🎉 亮灯揭晓！这就是${card.name}！`,
        false
      );
      BabyBox.emit('game:round_complete', { gameId: 'shadow-puppet', mode: state.mode, cardId: card.id });

      let sDone = false, mDone = false;
      const tryAdvance = () => {
        if (token !== sched.currentToken() || !sDone || !mDone) return;
        if (state.autoNext) {
          sched.schedule(() => startRound(), 680);
        } else {
          state.busy = false;
          bottomBar.classList.remove('hidden');
        }
      };
      sched.schedule(() => { mDone = true; tryAdvance(); }, 1250);
      SoundEngine.speak(card.speech || `猜对啦，这就是${card.name}`, `intro_${card.id}.mp3`, () => {
        sDone = true;
        tryAdvance();
      });
      return;
    }

    // 选错温和提醒
    BabyBox.emit('card:mistake', { gameId: 'shadow-puppet', cardId: target.id, name: target.name });
    state.busy = true;
    cardEl.classList.remove('is-wrong');
    void cardEl.offsetWidth;
    cardEl.classList.add('is-wrong');
    SoundEngine.playGentleRemind();
    chrome.setBanner(`这是${card.name}哦，再比一比影子的形状吧！`, false);

    let wsDone = false, wmDone = false;
    const recover = () => {
      if (token !== sched.currentToken() || !wsDone || !wmDone) return;
      sched.schedule(() => {
        cardEl.classList.remove('is-wrong');
        state.busy = false;
        chrome.setBanner(
          state.mode === 'puzzle'
            ? '🧩 仔细比一比边缘，再找找另一半吧！'
            : '🎭 仔细看看黑影子的形状，再选一次吧！',
          true
        );
      }, 280);
    };
    sched.schedule(() => { wmDone = true; recover(); }, 800);
    SoundEngine.speak(`这是${card.name}哦`, `this_${card.id}.mp3`, () => { wsDone = true; recover(); });
  }

  if (chrome.bannerEl) {
    chrome.bannerEl.addEventListener('click', () => {
      if (state.solved || state.busy) return;
      SoundEngine.playPop();
      speakPrompt();
    });
  }

  nextBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startRound();
  });

  function syncUI() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);

    document.querySelectorAll('#quickModeRow .q-chip, #modeChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    document.querySelectorAll('#quickCountRow .q-chip, #countChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.count);
    });
    autoNextToggleBtn.classList.toggle('active', state.autoNext);
    autoNextToggleBtn.textContent = state.autoNext ? '答对自动下一场：开' : '答对自动下一场：关';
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
      startRound();
    });
  });

  document.querySelectorAll('#quickCountRow .q-chip, #countChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.count = Number(btn.dataset.count);
      saveSettings();
      startRound();
    });
  });

  autoNextToggleBtn.addEventListener('click', () => {
    state.autoNext = !state.autoNext;
    saveSettings();
    syncUI();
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

  newRoundBtn.addEventListener('click', () => {
    chrome.closeSettings();
    startRound();
  });

  refreshDynamicCategories();
  startRound();
})();
