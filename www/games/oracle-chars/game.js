/**
 * 玩法插件 08 · 甲骨寻宝记（基于 BabyBox Harness v2.6）
 * - 一阶·看画寻甲骨：图画提示 → 找对应甲骨文 → 演变揭晓楷书汉字与拼音
 * - 二阶·认楷书寻甲骨：楷书大字提示 → 找对应甲骨文 → 揭晓自然图画本源
 * - 汉字演变馆：12 个象形字自由点击，循环切换「图画 → 甲骨文 → 现代楷书」并听造字故事
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_oracle_chars_v1';
  const CHARS = window.ORACLE_CHAR_PACK || [];

  const ageProfile = BabyBox.getAgeProfile();
  const saved = storage.get(STORAGE_KEY, {});
  const ageChanged = saved.lastAge !== ageProfile.age;

  const state = {
    mode: (!ageChanged && ['pic2oracle', 'char2oracle', 'museum'].includes(saved.mode))
      ? saved.mode
      : (ageProfile.oracleChars ? ageProfile.oracleChars.mode : 'pic2oracle'),
    count: (!ageChanged && [2, 3, 4].includes(saved.count))
      ? saved.count
      : (ageProfile.oracleChars ? ageProfile.oracleChars.count : 3),
    autoNext: typeof saved.autoNext === 'boolean' ? saved.autoNext : true,
    muted: !!saved.muted,
    showQuickBar: saved.qbV296 ? !!saved.showQuickBar : false,
    choices: [],
    targetIndex: 0,
    lastTargetId: null,
    solved: false,
    busy: false,
    museumSteps: {} // id -> 0(图画) | 1(甲骨) | 2(楷书)
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const quizStage = document.getElementById('quizStage');
  const museumStage = document.getElementById('museumStage');
  const museumGrid = document.getElementById('museumGrid');
  const evoPicBox = document.getElementById('evoPicBox');
  const evoOracleBox = document.getElementById('evoOracleBox');
  const evoModernBox = document.getElementById('evoModernBox');
  const evoPinyinLbl = document.getElementById('evoPinyinLbl');
  const oracleChoicesRow = document.getElementById('oracleChoicesRow');
  const bottomBar = document.getElementById('bottomBar');
  const nextBtn = document.getElementById('nextBtn');
  const quickCountRow = document.getElementById('quickCountRow');
  const quickCountDivider = document.getElementById('quickCountDivider');
  const countSettingGroup = document.getElementById('countSettingGroup');
  const autoNextToggleBtn = document.getElementById('autoNextToggleBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      mode: state.mode,
      count: state.count,
      autoNext: state.autoNext,
      muted: state.muted,
      showQuickBar: state.showQuickBar,
      qbV296: true
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'oracle-chars',
    isLiteracyGame: true,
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

  function renderMuseum() {
    sched.nextToken();
    SoundEngine.stopSpeech();
    quizStage.classList.add('hidden');
    museumStage.classList.remove('hidden');
    bottomBar.classList.add('hidden');
    chrome.setBanner('🏛️ 点任意字牌，看看「图画 → 甲骨文 → 汉字」的神奇变化！', false);

    museumGrid.innerHTML = '';
    CHARS.forEach((item) => {
      const step = state.museumSteps[item.id] || 0;
      const tile = document.createElement('button');
      tile.type = 'button';
      tile.className = 'museum-tile';
      tile.dataset.id = item.id;

      function paintTile(st) {
        const stepLabels = ['① 自然图画（点变甲骨）', '② 古代甲骨（点变汉字）', '③ 现代楷书（点回图画）'];
        const artHtml = st === 0 ? item.picSvg : (st === 1 ? item.oracleSvg : item.char);
        const artBg = st === 0 ? item.bg : (st === 1 ? '#EFE0C6' : '#FFFDF8');
        tile.innerHTML = `
          <div class="museum-art" style="background:${artBg}">${artHtml}</div>
          <div class="museum-meta">${item.char}（${item.pinyin}）· ${item.tag}</div>
          <span class="museum-step-tag">${stepLabels[st]}</span>
        `;
      }
      paintTile(step);

      tile.addEventListener('click', () => {
        const nextSt = ((state.museumSteps[item.id] || 0) + 1) % 3;
        state.museumSteps[item.id] = nextSt;
        museumGrid.querySelectorAll('.museum-tile').forEach((el) => el.classList.remove('is-active'));
        tile.classList.add('is-active');
        paintTile(nextSt);
        SoundEngine.playPop();
        utils.spawnSparkles(tile);
        chrome.setBanner(`✨ ${item.char}（${item.pinyin}）：${item.speech}`, false);
        SoundEngine.speak(item.speech, `intro_${item.id}.mp3`);
      });

      museumGrid.appendChild(tile);
    });
  }

  function speakCurrentQuestion() {
    const target = state.choices[state.targetIndex];
    if (!target) return;
    if (state.mode === 'char2oracle') {
      chrome.setBanner(`✍️ 哪一块龟甲上刻着古代的「${target.char}」字呀？`, true);
      SoundEngine.speak(`哪一块龟甲上是${target.name}呀`, `find_${target.id}.mp3`);
    } else {
      chrome.setBanner(`🖼️ ${target.clue}`, true);
      SoundEngine.speak(target.clue, `clue_${target.id}.mp3`);
    }
  }

  function startQuizRound() {
    sched.nextToken();
    SoundEngine.stopSpeech();
    quizStage.classList.remove('hidden');
    museumStage.classList.add('hidden');
    bottomBar.classList.add('hidden');

    const fresh = CHARS.filter((c) => c.id !== state.lastTargetId);
    const target = utils.shuffle(fresh.length ? fresh : CHARS)[0];
    state.lastTargetId = target.id;
    const distractors = utils.shuffle(CHARS.filter((c) => c.id !== target.id)).slice(0, state.count - 1);
    state.choices = utils.shuffle([target].concat(distractors));
    state.targetIndex = state.choices.findIndex((c) => c.id === target.id);
    state.solved = false;
    state.busy = false;

    // 重置演变展台
    evoPicBox.className = 'evo-tile';
    evoOracleBox.className = 'evo-tile is-shell is-mystery';
    evoModernBox.className = 'evo-tile is-hanzi';

    if (state.mode === 'char2oracle') {
      evoPicBox.style.background = '#FFF9F0';
      evoPicBox.classList.add('is-mystery');
      evoPicBox.innerHTML = '?';
      evoOracleBox.innerHTML = '?';
      evoModernBox.textContent = target.char;
      evoPinyinLbl.textContent = `${target.pinyin} · 现代汉字`;
    } else {
      evoPicBox.style.background = target.bg;
      evoPicBox.innerHTML = target.picSvg;
      evoOracleBox.innerHTML = '?';
      evoModernBox.classList.add('is-mystery');
      evoModernBox.textContent = '?';
      evoPinyinLbl.textContent = '现代汉字';
    }

    oracleChoicesRow.innerHTML = '';
    state.choices.forEach((item, idx) => {
      const slot = document.createElement('div');
      slot.className = 'card-slot';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'shell-card';
      btn.innerHTML = item.oracleSvg;
      btn.addEventListener('click', () => handleChoiceTap(idx, btn));

      const cap = document.createElement('div');
      cap.className = 'card-caption';
      cap.textContent = state.mode === 'char2oracle' ? '' : item.tag;

      slot.appendChild(btn);
      slot.appendChild(cap);
      oracleChoicesRow.appendChild(slot);
    });

    syncUI();
    sched.schedule(() => speakCurrentQuestion(), 200);
  }

  function handleChoiceTap(idx, btnEl) {
    if (state.busy || state.solved) return;
    const item = state.choices[idx];
    const target = state.choices[state.targetIndex];
    const token = sched.currentToken();

    if (idx === state.targetIndex) {
      state.solved = true;
      state.busy = true;
      btnEl.classList.add('is-correct');

      // 三态演变揭晓动画
      evoPicBox.classList.remove('is-mystery');
      evoPicBox.style.background = item.bg;
      evoPicBox.innerHTML = item.picSvg;

      evoOracleBox.classList.remove('is-mystery');
      evoOracleBox.innerHTML = item.oracleSvg;
      evoOracleBox.classList.add('is-lit');

      sched.schedule(() => {
        evoModernBox.classList.remove('is-mystery');
        evoModernBox.textContent = item.char;
        evoModernBox.classList.add('is-lit');
        evoPinyinLbl.textContent = `${item.pinyin} · ${item.name}`;
      }, 320);

      SoundEngine.playCelebration();
      utils.spawnSparkles(evoOracleBox);
      Confetti.burst();
      chrome.setBanner(`🎉 找到啦！这就是「${item.char}（${item.pinyin}）」！`, false);
      BabyBox.emit('game:round_complete', { gameId: 'oracle-chars', mode: state.mode, charId: item.id });

      let sDone = false, mDone = false;
      const tryNext = () => {
        if (token !== sched.currentToken() || !sDone || !mDone) return;
        if (state.autoNext) {
          sched.schedule(() => startQuizRound(), 780);
        } else {
          state.busy = false;
          bottomBar.classList.remove('hidden');
        }
      };
      sched.schedule(() => { mDone = true; tryNext(); }, 1500);
      SoundEngine.speak(item.speech, `intro_${item.id}.mp3`, () => {
        sDone = true;
        tryNext();
      });
      return;
    }

    // 选错温和提示
    BabyBox.emit('card:mistake', { gameId: 'oracle-chars', cardId: target.id, name: target.name });
    state.busy = true;
    btnEl.classList.remove('is-wrong');
    void btnEl.offsetWidth;
    btnEl.classList.add('is-wrong');
    SoundEngine.playGentleRemind();
    chrome.setBanner(`这块龟甲刻的是「${item.char}（${item.tag}）」哦，再比一比形状！`, false);

    let wsDone = false, wmDone = false;
    const recover = () => {
      if (token !== sched.currentToken() || !wsDone || !wmDone) return;
      sched.schedule(() => {
        btnEl.classList.remove('is-wrong');
        state.busy = false;
        speakCurrentQuestion();
      }, 300);
    };
    sched.schedule(() => { wmDone = true; recover(); }, 820);
    SoundEngine.speak(`这是${item.name}哦`, `this_${item.id}.mp3`, () => { wsDone = true; recover(); });
  }

  function startMode() {
    syncUI();
    if (state.mode === 'museum') renderMuseum();
    else startQuizRound();
  }

  if (chrome.bannerEl) {
    chrome.bannerEl.addEventListener('click', () => {
      if (state.mode !== 'museum' && !state.solved && !state.busy) {
        SoundEngine.playPop();
        speakCurrentQuestion();
      }
    });
  }

  nextBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startQuizRound();
  });

  function syncUI() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);

    const isMuseum = state.mode === 'museum';
    if (quickCountRow) quickCountRow.classList.toggle('hidden', isMuseum);
    if (quickCountDivider) quickCountDivider.classList.toggle('hidden', isMuseum);
    if (countSettingGroup) countSettingGroup.classList.toggle('hidden', isMuseum);

    document.querySelectorAll('#quickModeRow .q-chip, #modeChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    document.querySelectorAll('#quickCountRow .q-chip, #countChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.count) === state.count);
    });
    autoNextToggleBtn.classList.toggle('active', state.autoNext);
    autoNextToggleBtn.textContent = state.autoNext ? '演变讲完自动下一题：开' : '演变讲完自动下一题：关';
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

  document.querySelectorAll('#quickCountRow .q-chip, #countChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.count = Number(btn.dataset.count);
      saveSettings();
      startMode();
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

  startMode();
})();
