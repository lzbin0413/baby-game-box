/**
 * 玩法插件 06 · 静心小汤锅（基于 BabyBox Harness v2.0）
 * 专为 2.5~6 岁幼儿情绪命名、情绪降温宣泄与正向需求表达设计：
 * ① 说出心情 -> ② 国风静心小仪式（煮消气汤+呼吸吹凉 / 雨滴开花 / 点平安灯笼 / 放祈福花灯） -> ③ 点出我想要什么
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_emotion_soup_v1';

  const MOODS = [
    {
      id: 'angry',
      title: '我生气了',
      bg: '#FFEBEE',
      theme: 'theme-angry',
      speech: '我现在好生气呀，心里像着火一样',
      audio: 'emo_angry.mp3',
      guideSpeech: '把小火球放进汤锅搅一搅，再吹三口气把生气汤吹凉吧',
      guideAudio: 'emo_angry_guide.mp3',
      parentTip: '家长小贴士：3 岁发脾气时大脑刹车还没长好，先陪她把气“吹出来”，等呼吸慢下来再说事。',
      svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="64" r="38" fill="#FF6B6B" stroke="#C62828" stroke-width="4"/><path d="M50,24 Q58,10 64,22 Q72,12 72,26" fill="none" stroke="#FF8F00" stroke-width="5" stroke-linecap="round"/><line x1="38" y1="50" x2="53" y2="57" stroke="#4E342E" stroke-width="4.5" stroke-linecap="round"/><line x1="82" y1="50" x2="67" y2="57" stroke="#4E342E" stroke-width="4.5" stroke-linecap="round"/><circle cx="46" cy="62" r="4.5" fill="#3E2723"/><circle cx="74" cy="62" r="4.5" fill="#3E2723"/><path d="M46,82 Q60,72 74,82" fill="none" stroke="#3E2723" stroke-width="4" stroke-linecap="round"/></svg>`
    },
    {
      id: 'sad',
      title: '我难过了',
      bg: '#E3F2FD',
      theme: 'theme-sad',
      speech: '我现在好难过，想哭一哭',
      audio: 'emo_sad.mp3',
      guideSpeech: '点一点蓝色小雨滴变成小花，再抱抱小雨云给它变暖吧',
      guideAudio: 'emo_sad_guide.mp3',
      parentTip: '家长小贴士：允许孩子哭出来，替她命名「你是觉得委屈难过了」，情绪被看见就会快很多平复。',
      svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="62" r="38" fill="#64B5F6" stroke="#1565C0" stroke-width="4"/><circle cx="46" cy="56" r="4.5" fill="#1A237E"/><circle cx="74" cy="56" r="4.5" fill="#1A237E"/><path d="M40,66 Q38,76 43,78 Q48,76 46,66 Z" fill="#E1F5FE"/><path d="M74,66 Q72,76 77,78 Q82,76 80,66 Z" fill="#E1F5FE"/><path d="M48,80 Q60,72 72,80" fill="none" stroke="#1A237E" stroke-width="4" stroke-linecap="round"/></svg>`
    },
    {
      id: 'scared',
      title: '我害怕了',
      bg: '#EDE7F6',
      theme: 'theme-scared',
      speech: '我现在有点害怕，想找爸爸妈妈陪着',
      audio: 'emo_scared.mp3',
      guideSpeech: '拍一拍把平安小灯笼都点亮，亮堂堂的就不怕啦',
      guideAudio: 'emo_scared_guide.mp3',
      parentTip: '家长小贴士：不要说「这有什么好怕的」，直接握紧她的手一起点亮灯笼，给足安全感。',
      svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="62" r="38" fill="#B39DDB" stroke="#5E35B1" stroke-width="4"/><circle cx="46" cy="56" r="7" fill="#FFFFFF"/><circle cx="74" cy="56" r="7" fill="#FFFFFF"/><circle cx="46" cy="56" r="3.5" fill="#311B92"/><circle cx="74" cy="56" r="3.5" fill="#311B92"/><ellipse cx="60" cy="78" rx="9" ry="7" fill="#5E35B1"/><path d="M22,42 Q16,50 22,58 M98,42 Q104,50 98,58" fill="none" stroke="#7E57C2" stroke-width="3.5" stroke-linecap="round"/></svg>`
    },
    {
      id: 'happy',
      title: '我好开心',
      bg: '#FFFDE7',
      theme: 'theme-happy',
      speech: '我现在好开心，心里暖洋洋的',
      audio: 'emo_happy.mp3',
      guideSpeech: '点一点小笑脸，把开心的花灯放飞到天上吧',
      guideAudio: 'emo_happy_guide.mp3',
      parentTip: '家长小贴士：开心的时候也可以多玩玩这个游戏，帮宝宝把「好情绪」也说出来、记住它。',
      svg: `<svg viewBox="0 0 120 120"><circle cx="60" cy="62" r="38" fill="#FFD54F" stroke="#F57F17" stroke-width="4"/><path d="M40,56 Q46,48 52,56" fill="none" stroke="#4E342E" stroke-width="4.5" stroke-linecap="round"/><path d="M68,56 Q74,48 80,56" fill="none" stroke="#4E342E" stroke-width="4.5" stroke-linecap="round"/><circle cx="36" cy="68" r="6" fill="#FF8A80" opacity="0.7"/><circle cx="84" cy="68" r="6" fill="#FF8A80" opacity="0.7"/><path d="M44,72 Q60,88 76,72" fill="none" stroke="#D84315" stroke-width="4.5" stroke-linecap="round"/></svg>`
    }
  ];

  const NEEDS = [
    { id: 'hug',   emoji: '🤗', title: '想要大抱抱', speech: '爸爸妈妈，我现在想要一个大大的抱抱', audio: 'need_hug.mp3',   bg: '#FCE4EC' },
    { id: 'water', emoji: '🥤', title: '喝口温水',   speech: '爸爸妈妈，我想喝一口温水歇一歇',     audio: 'need_water.mp3', bg: '#E0F7FA' },
    { id: 'rest',  emoji: '🛋️', title: '安静坐会儿', speech: '我想先安静坐一会儿，等会儿就好了',   audio: 'need_rest.mp3',  bg: '#F3E5F5' },
    { id: 'retry', emoji: '💪', title: '再试一次',   speech: '我现在平静下来啦，我想再试一次',     audio: 'need_retry.mp3', bg: '#E8F5E9' }
  ];

  const saved = storage.get(STORAGE_KEY, {});
  const state = {
    breathGoal: [2, 3, 4].includes(saved.breathGoal) ? saved.breathGoal : 3,
    muted: !!saved.muted,
    step: 1, // 1=pick, 2=ritual, 3=needs
    currentMood: null,
    busy: false
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const shellEl = document.getElementById('emoShell');
  const dotStep1 = document.getElementById('dotStep1');
  const dotStep2 = document.getElementById('dotStep2');
  const dotStep3 = document.getElementById('dotStep3');
  const viewPick = document.getElementById('viewPick');
  const viewRitual = document.getElementById('viewRitual');
  const viewNeeds = document.getElementById('viewNeeds');
  const moodGrid = document.getElementById('moodGrid');
  const ritualScene = document.getElementById('ritualScene');
  const ritualCounter = document.getElementById('ritualCounter');
  const ritualActionBtn = document.getElementById('ritualActionBtn');
  const needsGrid = document.getElementById('needsGrid');
  const parentCareTip = document.getElementById('parentCareTip');
  const backToPickBtn = document.getElementById('backToPickBtn');
  const finishAllBtn = document.getElementById('finishAllBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      breathGoal: state.breathGoal,
      muted: state.muted
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'emotion-soup',
    rootPrefix: '../../',
    onBeforeExit: () => sched.nextToken(),
    onMuteChange: (isMuted) => {
      state.muted = isMuted;
      saveSettings();
      renderSettingsUI();
    },
    onOpenSettings: () => renderSettingsUI()
  });

  function setTheme(themeClass) {
    shellEl.classList.remove('theme-neutral', 'theme-angry', 'theme-sad', 'theme-scared', 'theme-happy', 'is-lit');
    shellEl.classList.add(themeClass || 'theme-neutral');
  }

  function setStepUI(step) {
    state.step = step;
    viewPick.classList.toggle('hidden', step !== 1);
    viewRitual.classList.toggle('hidden', step !== 2);
    viewNeeds.classList.toggle('hidden', step !== 3);

    dotStep1.className = 'step-pill' + (step === 1 ? ' active' : ' done');
    dotStep2.className = 'step-pill' + (step === 2 ? ' active' : (step > 2 ? ' done' : ''));
    dotStep3.className = 'step-pill' + (step === 3 ? ' active' : '');

    backToPickBtn.classList.toggle('hidden', step === 1);
    finishAllBtn.classList.toggle('hidden', step !== 3);
  }

  // ---------------- 步骤 1：选心情 ----------------
  function showPickView(announce) {
    sched.nextToken();
    SoundEngine.stopSpeech();
    state.currentMood = null;
    state.busy = false;
    setTheme('theme-neutral');
    setStepUI(1);
    chrome.setBanner('宝宝，你现在心里是什么小天气呀？点一点告诉我', false);

    moodGrid.innerHTML = '';
    MOODS.forEach((mood) => {
      const slot = document.createElement('div');
      slot.className = 'mood-slot';
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'mood-card';
      card.style.background = mood.bg;
      card.innerHTML = mood.svg;
      card.addEventListener('click', () => selectMood(mood, card));

      const lbl = document.createElement('div');
      lbl.className = 'mood-label';
      lbl.textContent = mood.title;

      slot.appendChild(card);
      slot.appendChild(lbl);
      moodGrid.appendChild(slot);
    });

    if (announce) {
      sched.schedule(() => {
        SoundEngine.speak('宝宝，你现在心里是什么小天气呀？点一点告诉我吧', 'emo_welcome.mp3');
      }, 180);
    }
  }

  function selectMood(mood, cardEl) {
    if (state.busy) return;
    state.busy = true;
    state.currentMood = mood;
    const token = sched.nextToken();

    SoundEngine.playPop();
    utils.spawnSparkles(cardEl);
    setTheme(mood.theme);
    chrome.setBanner(`「${mood.speech}」`, false);

    SoundEngine.speak(mood.speech, mood.audio, () => {
      if (token !== sched.currentToken()) return;
      sched.schedule(() => {
        state.busy = false;
        enterRitualView(mood);
      }, 360);
    });
  }

  // ---------------- 步骤 2：专属国风静心小仪式 ----------------
  function enterRitualView(mood) {
    const token = sched.nextToken();
    setStepUI(2);
    ritualScene.innerHTML = '';
    ritualActionBtn.classList.add('hidden');
    ritualActionBtn.className = 'big-action-btn ritual-btn hidden';
    ritualActionBtn.onclick = null;

    chrome.setBanner(mood.guideSpeech, false);
    SoundEngine.speak(mood.guideSpeech, mood.guideAudio);

    if (mood.id === 'angry') {
      runAngrySoupRitual(token);
    } else if (mood.id === 'sad') {
      runSadRainRitual(token);
    } else if (mood.id === 'scared') {
      runScaredLanternRitual(token);
    } else {
      runHappyLanternRitual(token);
    }
  }

  // 仪式 A：生气 → 煮一锅青瓷「消气汤」+ 3 口深呼吸吹凉
  function runAngrySoupRitual(token) {
    let fireDropped = 0;
    let breathsDone = 0;
    let breathingLock = false;

    ritualScene.innerHTML = `
      <div id="fireballsRow" class="fireballs-row">
        <button class="fireball-btn" type="button">🔥</button>
        <button class="fireball-btn" type="button">🔥</button>
        <button class="fireball-btn" type="button">🔥</button>
      </div>
      <div id="potWrap" class="pot-wrap">
        <div class="breath-halo" aria-hidden="true"></div>
        <svg viewBox="0 0 180 140" class="pot-svg">
          <g id="steamLines" stroke="#FF8A65" stroke-width="5" stroke-linecap="round" fill="none">
            <path d="M62,38 Q56,22 66,12"/>
            <path d="M90,34 Q84,18 94,8"/>
            <path d="M118,38 Q112,22 122,12"/>
          </g>
          <path d="M32,56 H148 C145,106 122,124 90,124 C58,124 35,106 32,56 Z" fill="#4DB6AC" stroke="#00695C" stroke-width="5" stroke-linejoin="round"/>
          <ellipse id="soupTop" cx="90" cy="56" rx="58" ry="14" fill="#FF8A65" stroke="#00695C" stroke-width="4"/>
          <path d="M22,64 C10,64 10,84 32,84 M158,64 C170,64 170,84 148,84" fill="none" stroke="#00695C" stroke-width="6" stroke-linecap="round"/>
          <circle cx="72" cy="88" r="4.5" fill="#FFFFFF"/>
          <circle cx="108" cy="88" r="4.5" fill="#FFFFFF"/>
          <path id="potSmile" d="M78,100 Q90,108 102,100" fill="none" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>
        </svg>
      </div>
    `;

    const potWrap = ritualScene.querySelector('#potWrap');
    const soupTop = ritualScene.querySelector('#soupTop');
    const steamLines = ritualScene.querySelector('#steamLines');
    ritualCounter.textContent = '第一步：点一点小火球，丢进汤锅里（0 / 3）';

    ritualScene.querySelectorAll('.fireball-btn').forEach((fb) => {
      fb.addEventListener('click', () => {
        if (fb.classList.contains('dropped')) return;
        fb.classList.add('dropped');
        fireDropped += 1;
        SoundEngine.playSplash();
        utils.spawnSparkles(potWrap);
        ritualCounter.textContent = `第一步：丢进小火球（${fireDropped} / 3）`;

        if (fireDropped >= 3) {
          sched.schedule(() => {
            if (token !== sched.currentToken()) return;
            ritualCounter.textContent = `第二步：跟着吹凉消气汤（已吹 0 / ${state.breathGoal} 口气）`;
            ritualActionBtn.classList.remove('hidden');
            ritualActionBtn.classList.add('is-inhale');
            ritualActionBtn.textContent = '🌸 点一下：先吸气闻花香，再呼气吹凉汤';
            chrome.setBanner('准备好了吗？点下面大按钮，深呼吸吹凉生气汤！', false);
          }, 420);
        }
      });
    });

    ritualActionBtn.onclick = () => {
      if (breathingLock || token !== sched.currentToken()) return;
      breathingLock = true;

      // 吸气阶段（2.4秒）
      potWrap.classList.remove('is-exhaling');
      potWrap.classList.add('is-inhaling');
      ritualActionBtn.classList.remove('is-exhale');
      ritualActionBtn.classList.add('is-inhale');
      ritualActionBtn.textContent = '🌸 慢慢吸气，闻花香……';
      chrome.setBanner('慢慢吸气，闻一闻花香……', false);
      SoundEngine.playChime();
      SoundEngine.speak('慢慢吸气，闻一闻花香', 'emo_inhale.mp3');

      // 呼气吹凉阶段（2.8秒）
      sched.schedule(() => {
        if (token !== sched.currentToken()) return;
        potWrap.classList.remove('is-inhaling');
        potWrap.classList.add('is-exhaling');
        ritualActionBtn.classList.remove('is-inhale');
        ritualActionBtn.classList.add('is-exhale');
        ritualActionBtn.textContent = '💨 长长呼气，把热汤吹凉凉……呼！';
        chrome.setBanner('长长呼气，把热汤吹凉凉……呼！', false);
        SoundEngine.playSlide();
        SoundEngine.speak('长长呼气，把热汤吹凉凉，呼', 'emo_exhale.mp3');

        sched.schedule(() => {
          if (token !== sched.currentToken()) return;
          potWrap.classList.remove('is-exhaling');
          breathsDone += 1;
          breathingLock = false;

          // 随吹气次数让热汤颜色由滚烫红逐步变温润青碧
          const soupColors = ['#FFAB91', '#FFE082', '#B2DFDB', '#A5D6A7'];
          soupTop.setAttribute('fill', soupColors[Math.min(breathsDone, soupColors.length - 1)]);
          steamLines.setAttribute('opacity', String(Math.max(0.15, 1 - breathsDone / state.breathGoal)));
          ritualCounter.textContent = `消气汤降温中（已吹 ${breathsDone} / ${state.breathGoal} 口气）`;
          utils.spawnSparkles(potWrap);

          if (breathsDone >= state.breathGoal) {
            ritualActionBtn.classList.add('hidden');
            completeRitual();
          } else {
            ritualActionBtn.classList.remove('is-exhale');
            ritualActionBtn.classList.add('is-inhale');
            ritualActionBtn.textContent = `💨 真棒！再吹第 ${breathsDone + 1} 口气`;
          }
        }, 2800);
      }, 2400);
    };
  }

  // 仪式 B：难过 → 点 4 滴蓝色小雨滴化成小花
  function runSadRainRitual(token) {
    let count = 0;
    const flowers = ['🌷', '🌻', '🌸', '🌼'];
    ritualCounter.textContent = '点一点蓝色小雨滴，让它们开出小花（0 / 4）';

    const row = document.createElement('div');
    row.className = 'ritual-items-row';
    flowers.forEach((fl) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ritual-item-btn';
      btn.textContent = '💧';
      btn.addEventListener('click', () => {
        if (btn.classList.contains('is-transformed')) return;
        btn.classList.add('is-transformed');
        btn.textContent = fl;
        count += 1;
        SoundEngine.playChime();
        utils.spawnSparkles(btn);
        ritualCounter.textContent = `小雨滴开出小花啦（${count} / 4）`;
        if (count >= 4) {
          sched.schedule(() => {
            if (token === sched.currentToken()) completeRitual();
          }, 700);
        }
      });
      row.appendChild(btn);
    });
    ritualScene.appendChild(row);
  }

  // 仪式 C：害怕 → 点亮 4 盏平安暖黄小灯笼
  function runScaredLanternRitual(token) {
    let count = 0;
    ritualCounter.textContent = '拍一拍点亮平安小灯笼（0 / 4）';

    const row = document.createElement('div');
    row.className = 'ritual-items-row';
    for (let i = 0; i < 4; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ritual-item-btn is-dark-lantern';
      btn.textContent = '🏮';
      btn.addEventListener('click', () => {
        if (btn.classList.contains('is-transformed')) return;
        btn.classList.add('is-transformed');
        count += 1;
        SoundEngine.playChime();
        utils.spawnSparkles(btn);
        ritualCounter.textContent = `平安小灯笼点亮啦（${count} / 4）`;
        if (count >= 2) shellEl.classList.add('is-lit');
        if (count >= 4) {
          sched.schedule(() => {
            if (token === sched.currentToken()) completeRitual();
          }, 750);
        }
      });
      row.appendChild(btn);
    }
    ritualScene.appendChild(row);
  }

  // 仪式 D：开心 → 放飞 4 盏祈福小花灯
  function runHappyLanternRitual(token) {
    let count = 0;
    ritualCounter.textContent = '点一点放飞开心小花灯（0 / 4）';

    const row = document.createElement('div');
    row.className = 'ritual-items-row';
    for (let i = 0; i < 4; i++) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ritual-item-btn';
      btn.textContent = '😊';
      btn.addEventListener('click', () => {
        if (btn.classList.contains('is-floated')) return;
        btn.classList.add('is-floated');
        btn.textContent = '🏮';
        count += 1;
        SoundEngine.playSparkle();
        utils.spawnSparkles(btn);
        ritualCounter.textContent = `开心花灯飞起来啦（${count} / 4）`;
        if (count >= 4) {
          sched.schedule(() => {
            if (token === sched.currentToken()) completeRitual();
          }, 750);
        }
      });
      row.appendChild(btn);
    }
    ritualScene.appendChild(row);
  }

  function completeRitual() {
    const token = sched.currentToken();
    SoundEngine.playSuccess();
    Confetti.burst();
    chrome.setBanner('✨ 舒服多啦！现在点一点告诉爸爸妈妈你想要什么吧', false);
    BabyBox.emit('game:round_complete', { gameId: 'emotion-soup', mood: state.currentMood ? state.currentMood.id : '' });

    SoundEngine.speak('深呼吸之后舒服多啦！现在你最想要什么呀？点一点告诉爸爸妈妈吧', 'emo_calm_done.mp3', () => {
      if (token !== sched.currentToken()) return;
      enterNeedsView();
    });
  }

  // ---------------- 步骤 3：需求表达卡 ----------------
  function enterNeedsView() {
    setStepUI(3);
    setTheme('theme-neutral');
    chrome.setBanner('现在你最想要什么呀？点一点大声说出来！', false);

    needsGrid.innerHTML = '';
    NEEDS.forEach((need) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'need-card';
      btn.style.background = need.bg;
      btn.innerHTML = `
        <span class="need-emoji">${need.emoji}</span>
        <span class="need-title">${need.title}</span>
      `;
      btn.addEventListener('click', () => {
        needsGrid.querySelectorAll('.need-card').forEach((c) => c.classList.remove('is-picked'));
        btn.classList.add('is-picked');
        SoundEngine.playSuccess();
        utils.spawnSparkles(btn);
        chrome.setBanner(`💬 「${need.speech}」`, false);
        SoundEngine.speak(need.speech, need.audio);
      });
      needsGrid.appendChild(btn);
    });

    parentCareTip.textContent = state.currentMood ? state.currentMood.parentTip : '';
  }

  backToPickBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    showPickView(true);
  });

  finishAllBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    showPickView(true);
  });

  function renderSettingsUI() {
    chrome.syncVoiceIcon(state.muted);
    document.querySelectorAll('#breathChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.breaths) === state.breathGoal);
    });
    voiceToggleBtn.classList.toggle('active', !state.muted);
    voiceToggleBtn.textContent = state.muted ? '语音与音效：关' : '语音与音效：开';
  }

  document.querySelectorAll('#breathChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.breathGoal = Number(btn.dataset.breaths);
      saveSettings();
      renderSettingsUI();
    });
  });

  voiceToggleBtn.addEventListener('click', () => {
    state.muted = !state.muted;
    SoundEngine.setMuted(state.muted);
    saveSettings();
    renderSettingsUI();
  });

  renderSettingsUI();
  showPickView(true);
})();
