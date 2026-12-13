/**
 * 玩法插件 02 · 听音找一找（v2.3 三阶进阶：听名找图 / 用途猜谜 / 卡片互动反应）
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_listen_find_v3';
  const VALID_STAGES = ['name', 'clue', 'reaction'];

  const ageProfile = BabyBox.getAgeProfile();
  const saved = storage.get(STORAGE_KEY, {});
  const ageChangedSinceSave = saved.lastAge !== ageProfile.age;

  const state = {
    stage: (!ageChangedSinceSave && VALID_STAGES.includes(saved.stage))
      ? saved.stage
      : (ageProfile.listenFind ? ageProfile.listenFind.stage : 'clue'),
    category: saved.category || 'all',
    count: (!ageChangedSinceSave && saved.count >= 2 && saved.count <= 6)
      ? saved.count
      : (ageProfile.listenFind ? ageProfile.listenFind.count : 3),
    autoNext: typeof saved.autoNext === 'boolean' ? saved.autoNext : true,
    muted: !!saved.muted,
    fullSpeech: typeof saved.fullSpeech === 'boolean' ? saved.fullSpeech : true,
    showQuickBar: typeof saved.showQuickBar === 'boolean' ? saved.showQuickBar : true,
    cards: [],
    targetIndex: 0,
    lastTargetId: null,
    currentReaction: null,
    lastReactionId: null,
    solved: false,
    busy: false
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const cardsGrid = document.getElementById('cardsGrid');
  const bottomBar = document.getElementById('bottomBar');
  const nextBtn = document.getElementById('nextBtn');
  const quickCatRow = document.getElementById('quickCatRow');
  const quickCatDivider = document.getElementById('quickCatDivider');
  const catChips = document.getElementById('catChips');
  const catSettingGroup = document.getElementById('catSettingGroup');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const fullSpeechToggleBtn = document.getElementById('fullSpeechToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');
  const newRoundBtn = document.getElementById('newRoundBtn');

  // 三阶互动反应舞台 DOM
  const reactionArena = document.getElementById('reactionArena');
  const reactionSubjectCard = document.getElementById('reactionSubjectCard');
  const reactionSubjectName = document.getElementById('reactionSubjectName');
  const reactionDropSlot = document.getElementById('reactionDropSlot');
  const reactionDropName = document.getElementById('reactionDropName');
  const reactionResultOrb = document.getElementById('reactionResultOrb');
  const reactionResultCaption = document.getElementById('reactionResultCaption');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      stage: state.stage,
      category: state.category,
      count: state.count,
      autoNext: state.autoNext,
      muted: state.muted,
      fullSpeech: state.fullSpeech,
      showQuickBar: state.showQuickBar
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'listen-find',
    rootPrefix: '../../',
    onBeforeExit: () => sched.nextToken(),
    onMuteChange: (isMuted) => {
      state.muted = isMuted;
      saveSettings();
      renderSettingsUI();
    },
    onPacksChange: () => {
      refreshDynamicCategories();
      startRound();
    },
    onQuickBarChange: (visible) => {
      state.showQuickBar = visible;
      saveSettings();
      renderSettingsUI();
    },
    onOpenSettings: () => renderSettingsUI()
  });

  function refreshDynamicCategories() {
    state.category = ui.renderCategoryChips(quickCatRow, catChips, state.category, (catId) => {
      SoundEngine.playPop();
      state.category = catId;
      saveSettings();
      refreshDynamicCategories();
      renderSettingsUI();
      startRound();
    });
  }

  function syncQuickControls() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);

    const isReact = state.stage === 'reaction';
    if (quickCatRow) quickCatRow.classList.toggle('hidden', isReact);
    if (quickCatDivider) quickCatDivider.classList.toggle('hidden', isReact);
    if (catSettingGroup) catSettingGroup.classList.toggle('hidden', isReact);

    document.querySelectorAll('#quickStageRow .q-chip').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.stage === state.stage);
    });
    document.querySelectorAll('#quickCountRow .q-chip').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.count);
    });
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);
  }

  function speakCardIntro(card, onEnd) {
    if (state.fullSpeech && card.speech) {
      SoundEngine.speak(card.speech, `intro_${card.id}.mp3`, onEnd);
    } else {
      SoundEngine.speak(card.name, `${card.id}.mp3`, onEnd);
    }
  }

  function speakCurrentPrompt() {
    if (state.stage === 'reaction' && state.currentReaction) {
      chrome.setBanner(`✨ ${state.currentReaction.prompt}`, true);
      SoundEngine.speak(state.currentReaction.prompt, `react_q_${state.currentReaction.id}.mp3`);
      return;
    }
    const card = state.cards[state.targetIndex];
    if (!card) return;
    if (state.stage === 'clue' && card.clue) {
      chrome.setBanner(`💡 ${card.clue}`, true);
      SoundEngine.speak(card.clue, `clue_${card.id}.mp3`);
    } else {
      chrome.setBanner(`🔊 ${card.name}在哪里呀？`, true);
      SoundEngine.speak(`${card.name}在哪里呀`, `find_${card.id}.mp3`);
    }
  }

  // ---------------- 拖拽 + 点击双支持（三阶互动反应） ----------------
  function attachInteractiveChoice(btn, idx, card) {
    let dragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let ghost = null;

    function isOverArena(clientX, clientY) {
      const r = reactionArena.getBoundingClientRect();
      return clientX >= r.left - 24 && clientX <= r.right + 24 && clientY >= r.top - 24 && clientY <= r.bottom + 24;
    }

    function cleanupDrag() {
      if (ghost) {
        ghost.remove();
        ghost = null;
      }
      btn.classList.remove('is-dragging');
      reactionArena.classList.remove('is-drop-hot');
      dragging = false;
    }

    btn.addEventListener('pointerdown', (e) => {
      if (state.busy || state.solved) return;
      if (state.stage !== 'reaction') return;
      dragging = true;
      moved = false;
      startX = e.clientX;
      startY = e.clientY;
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
    });

    btn.addEventListener('pointermove', (e) => {
      if (!dragging || state.stage !== 'reaction') return;
      const dist = Math.hypot(e.clientX - startX, e.clientY - startY);
      if (!moved && dist > 14) {
        moved = true;
        btn.classList.add('is-dragging');
        const rect = btn.getBoundingClientRect();
        ghost = document.createElement('div');
        ghost.className = 'drag-ghost';
        ghost.style.width = rect.width + 'px';
        ghost.style.height = rect.height + 'px';
        ghost.style.background = card.bg;
        ghost.innerHTML = card.svg;
        document.body.appendChild(ghost);
      }
      if (ghost) {
        ghost.style.left = e.clientX + 'px';
        ghost.style.top = e.clientY + 'px';
        reactionArena.classList.toggle('is-drop-hot', isOverArena(e.clientX, e.clientY));
      }
    });

    btn.addEventListener('pointerup', (e) => {
      if (state.stage !== 'reaction') {
        handleTap(idx, btn);
        return;
      }
      if (!dragging) return;
      const dropped = moved && isOverArena(e.clientX, e.clientY);
      const wasTap = !moved;
      cleanupDrag();
      if (dropped || wasTap) {
        handleTap(idx, btn);
      }
    });

    btn.addEventListener('pointercancel', cleanupDrag);
  }

  function startReactionRound() {
    const reactions = BabyBox.getReactions();
    if (!reactions.length) {
      state.stage = 'clue';
      startStandardRound();
      return;
    }

    const candidates = reactions.filter((r) => r.id !== state.lastReactionId);
    const rx = utils.shuffle(candidates.length ? candidates : reactions)[0];
    state.lastReactionId = rx.id;
    state.currentReaction = rx;

    const subjectCard = BabyBox.getCardById(rx.subjectId);
    const answerCard = BabyBox.getCardById(rx.answerId);
    if (!subjectCard || !answerCard) {
      state.stage = 'clue';
      startStandardRound();
      return;
    }

    const choiceCount = Math.min(4, Math.max(2, state.count));
    const distractorCards = [];
    utils.shuffle(rx.distractorIds || []).forEach((did) => {
      if (distractorCards.length >= choiceCount - 1) return;
      const c = BabyBox.getCardById(did);
      if (c && c.id !== answerCard.id && c.id !== subjectCard.id) distractorCards.push(c);
    });
    if (distractorCards.length < choiceCount - 1) {
      const fallbackPool = utils.shuffle(BabyBox.getCards({ respectEnabledPacks: false }));
      for (const c of fallbackPool) {
        if (distractorCards.length >= choiceCount - 1) break;
        if (c.id !== answerCard.id && c.id !== subjectCard.id && !distractorCards.some((x) => x.id === c.id)) {
          distractorCards.push(c);
        }
      }
    }

    state.cards = utils.shuffle([answerCard].concat(distractorCards));
    state.targetIndex = state.cards.findIndex((c) => c.id === answerCard.id);
    state.solved = false;
    state.busy = false;

    // 渲染上方互动反应舞台
    reactionArena.classList.remove('hidden', 'is-drop-hot');
    reactionSubjectCard.style.background = subjectCard.bg;
    reactionSubjectCard.innerHTML = subjectCard.svg;
    reactionSubjectName.textContent = subjectCard.name;

    reactionDropSlot.className = 'reaction-drop-slot';
    reactionDropSlot.style.background = '#FFF9F0';
    reactionDropSlot.innerHTML = '<span class="drop-q">?</span><span class="drop-tip">点或拖卡片过来</span>';
    reactionDropName.textContent = '';

    reactionResultOrb.className = 'reaction-result-orb';
    reactionResultOrb.style.background = '';
    reactionResultOrb.textContent = '✨';
    reactionResultCaption.textContent = '会发生什么？';

    bottomBar.classList.add('hidden');
    cardsGrid.className = `cards-row count-${choiceCount} is-reaction-row`;
    cardsGrid.innerHTML = '';

    state.cards.forEach((card, idx) => {
      const slot = document.createElement('div');
      slot.className = 'card-slot';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'pic-card';
      btn.style.background = card.bg;
      btn.innerHTML = `<div class="card-art">${card.svg}</div>`;
      attachInteractiveChoice(btn, idx, card);

      const caption = document.createElement('div');
      caption.className = 'card-caption';
      caption.textContent = card.name;

      slot.appendChild(btn);
      slot.appendChild(caption);
      cardsGrid.appendChild(slot);
    });

    syncQuickControls();
    sched.schedule(() => speakCurrentPrompt(), 180);
  }

  function startStandardRound() {
    state.currentReaction = null;
    reactionArena.classList.add('hidden');

    let pool = BabyBox.getCards({ category: state.category });
    if (pool.length < state.count) pool = BabyBox.getCards({ category: 'all' });
    if (pool.length < state.count) pool = BabyBox.getCards({ respectEnabledPacks: false });

    const candidateTargets = pool.filter((c) => c.id !== state.lastTargetId);
    const targetCard = utils.shuffle(candidateTargets.length ? candidateTargets : pool)[0];
    state.lastTargetId = targetCard.id;

    const distractors = utils.shuffle(pool.filter((c) => c.id !== targetCard.id)).slice(0, state.count - 1);
    state.cards = utils.shuffle([targetCard].concat(distractors));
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
      attachInteractiveChoice(btn, idx, card);

      const caption = document.createElement('div');
      caption.className = 'card-caption';
      caption.textContent = card.name;

      slot.appendChild(btn);
      slot.appendChild(caption);
      cardsGrid.appendChild(slot);
    });

    syncQuickControls();
    sched.schedule(() => speakCurrentPrompt(), 180);
  }

  function startRound() {
    sched.nextToken();
    SoundEngine.stopSpeech();
    if (state.stage === 'reaction') {
      startReactionRound();
    } else {
      startStandardRound();
    }
  }

  function handleTap(idx, cardEl) {
    if (state.busy) return;
    const card = state.cards[idx];
    const target = state.cards[state.targetIndex];
    if (!card || !target) return;

    if (state.solved) {
      SoundEngine.playPop();
      cardEl.classList.remove('bounce');
      void cardEl.offsetWidth;
      cardEl.classList.add('bounce');
      utils.spawnSparkles(cardEl);
      speakCardIntro(card);
      return;
    }

    const token = sched.currentToken();
    if (idx === state.targetIndex) {
      state.solved = true;
      state.busy = true;
      cardEl.classList.add('is-correct');
      Array.from(cardsGrid.children).forEach((el, i) => {
        if (i !== idx) el.classList.add('is-dimmed');
      });

      if (state.stage === 'reaction' && state.currentReaction) {
        const rx = state.currentReaction;
        reactionDropSlot.classList.add('is-filled');
        reactionDropSlot.style.background = card.bg;
        reactionDropSlot.innerHTML = card.svg;
        reactionDropName.textContent = card.name;

        reactionResultOrb.classList.add('is-active');
        reactionResultOrb.style.background = rx.resultColor || '#FFF3E0';
        reactionResultOrb.textContent = rx.resultEmoji || '🎉';
        reactionResultCaption.textContent = '反应成功！';

        chrome.setBanner(rx.resultTitle, false);
        if (rx.effect === 'extinguish' || rx.effect === 'melt') {
          SoundEngine.playSplash();
        } else {
          SoundEngine.playCelebration();
        }
        utils.spawnSparkles(reactionResultOrb);
        Confetti.burst();
        BabyBox.emit('game:round_complete', { gameId: 'listen-find', stage: 'reaction', reactionId: rx.id });

        let sDone = false, mDone = false;
        const tryAdvance = () => {
          if (token !== sched.currentToken() || !sDone || !mDone) return;
          if (state.autoNext) sched.schedule(() => startRound(), 720);
          else {
            state.busy = false;
            bottomBar.classList.remove('hidden');
          }
        };
        sched.schedule(() => { mDone = true; tryAdvance(); }, 1400);
        SoundEngine.speak(rx.resultSpeech, `react_res_${rx.id}.mp3`, () => { sDone = true; tryAdvance(); });
        return;
      }

      // 一阶 / 二阶答对
      chrome.setBanner(`🎉 真棒！这就是${card.name}！`, false);
      SoundEngine.playCelebration();
      utils.spawnSparkles(cardEl);
      Confetti.burst();
      BabyBox.emit('game:round_complete', { gameId: 'listen-find', stage: state.stage, cardId: card.id });

      let sDone = false, mDone = false;
      const tryAdvance = () => {
        if (token !== sched.currentToken() || !sDone || !mDone) return;
        if (state.autoNext) sched.schedule(() => startRound(), 650);
        else {
          state.busy = false;
          bottomBar.classList.remove('hidden');
        }
      };
      sched.schedule(() => { mDone = true; tryAdvance(); }, 1200);
      speakCardIntro(card, () => { sDone = true; tryAdvance(); });
      return;
    }

    // 点错：记录常错卡片供家长复盘，等报完点到的名字再温和重问
    BabyBox.emit('card:mistake', { gameId: 'listen-find', cardId: target.id, name: target.name });
    state.busy = true;
    cardEl.classList.remove('is-wrong');
    void cardEl.offsetWidth;
    cardEl.classList.add('is-wrong');
    SoundEngine.playGentleRemind();
    chrome.setBanner(
      state.stage === 'reaction'
        ? `这是${card.name}哦，再想想用什么配最合适呀`
        : `这是${card.name}哦，再找一找`,
      false
    );

    let wsDone = false, wmDone = false;
    const tryRecover = () => {
      if (token !== sched.currentToken() || !wsDone || !wmDone) return;
      sched.schedule(() => {
        cardEl.classList.remove('is-wrong');
        state.busy = false;
        speakCurrentPrompt();
      }, 320);
    };
    sched.schedule(() => { wmDone = true; tryRecover(); }, 800);
    SoundEngine.speak(`这是${card.name}哦`, `this_${card.id}.mp3`, () => { wsDone = true; tryRecover(); });
  }

  if (chrome.bannerEl) {
    chrome.bannerEl.addEventListener('click', () => {
      if (state.solved || state.busy) return;
      SoundEngine.playPop();
      speakCurrentPrompt();
    });
  }

  nextBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startRound();
  });

  function renderSettingsUI() {
    document.querySelectorAll('#stageChips .chip-btn').forEach((btn) => btn.classList.toggle('active', btn.dataset.stage === state.stage));
    document.querySelectorAll('#countChips .chip-btn').forEach((btn) => btn.classList.toggle('active', Number(btn.dataset.count) === state.count));
    document.querySelectorAll('#paceChips .chip-btn').forEach((btn) => btn.classList.toggle('active', (btn.dataset.auto === 'true') === state.autoNext));
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
    fullSpeechToggleBtn.classList.toggle('active', state.fullSpeech);
    fullSpeechToggleBtn.textContent = state.fullSpeech ? '完整描述语音：开' : '完整描述语音：关';
    quickBarToggleBtn.classList.toggle('active', state.showQuickBar);
    quickBarToggleBtn.textContent = state.showQuickBar ? '顶部快捷栏：显示' : '顶部快捷栏：隐藏';
  }

  document.querySelectorAll('#quickStageRow .q-chip, #stageChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.stage = btn.dataset.stage;
      saveSettings();
      renderSettingsUI();
      startRound();
    });
  });

  document.querySelectorAll('#quickCountRow .q-chip, #countChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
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
    chrome.closeSettings();
    startRound();
  });

  refreshDynamicCategories();
  startRound();
})();
