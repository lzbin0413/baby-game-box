/**
 * 玩法插件 09 · 四季小院排排队（基于 BabyBox Harness v2.6）
 * 8 组原创四季自然与生活好习惯 3 步连环画故事：
 * - 引导排序（3岁）：按 ①先 → ②再 → ③最后 依次填入，错选温和提示
 * - 自由排卷轴（4~5岁）：可自由点击或拖拽到任意槽位，排满立即校验
 * - 全部排对后，逐张高亮连播完整讲述小故事！
 */
(function () {
  const { storage, utils, ui } = window.BabyBox;
  const STORAGE_KEY = 'baby_seasons_story_v1';
  const STEP_NAMES = ['① 先', '② 再', '③ 最后'];

  const STORIES = [
  {
    "id": "flower_grow",
    "title": "🌸 小花成长记",
    "theme": "nature",
    "steps": [
      {
        "label": "埋下种子",
        "narration": "先在暖暖的泥土里，埋下一颗小种子",
        "bg": "#EFEBE9",
        "svg": "<svg viewBox=\"0 0 120 120\"><path d=\"M12,76 Q60,64 108,76 V108 H12 Z\" fill=\"#A1887F\" stroke=\"#6D4C41\" stroke-width=\"3\"/><ellipse cx=\"60\" cy=\"86\" rx=\"11\" ry=\"7\" fill=\"#5D4037\" stroke=\"#FFF3E0\" stroke-width=\"2\" transform=\"rotate(-18 60 86)\"/><circle cx=\"60\" cy=\"40\" r=\"14\" fill=\"#FFD54F\"/></svg>"
      },
      {
        "label": "浇水发芽",
        "narration": "再淋上清凉小雨滴，钻出两片绿嫩芽",
        "bg": "#E8F5E9",
        "svg": "<svg viewBox=\"0 0 120 120\"><path d=\"M12,84 Q60,74 108,84 V108 H12 Z\" fill=\"#A1887F\" stroke=\"#6D4C41\" stroke-width=\"3\"/><path d=\"M60,82 V52\" stroke=\"#43A047\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M60,56 C42,50 32,36 42,30 C52,28 58,42 60,56 Z\" fill=\"#81C784\" stroke=\"#2E7D32\" stroke-width=\"2.5\"/><path d=\"M60,56 C78,50 88,36 78,30 C68,28 62,42 60,56 Z\" fill=\"#66BB6A\" stroke=\"#2E7D32\" stroke-width=\"2.5\"/><path d=\"M32,18 C32,18 24,28 24,33 A8,8 0 0,0 40,33 C40,28 32,18 32,18 Z\" fill=\"#4FC3F7\"/></svg>"
      },
      {
        "label": "开出大花",
        "narration": "最后长大开花，开出香喷喷的大粉花",
        "bg": "#FCE4EC",
        "svg": "<svg viewBox=\"0 0 120 120\"><path d=\"M12,92 Q60,84 108,92 V108 H12 Z\" fill=\"#A1887F\"/><line x1=\"60\" y1=\"54\" x2=\"60\" y2=\"92\" stroke=\"#43A047\" stroke-width=\"6\" stroke-linecap=\"round\"/><circle cx=\"60\" cy=\"28\" r=\"14\" fill=\"#FF80AB\"/><circle cx=\"80\" cy=\"42\" r=\"14\" fill=\"#FF80AB\"/><circle cx=\"72\" cy=\"64\" r=\"14\" fill=\"#FF80AB\"/><circle cx=\"48\" cy=\"64\" r=\"14\" fill=\"#FF80AB\"/><circle cx=\"40\" cy=\"42\" r=\"14\" fill=\"#FF80AB\"/><circle cx=\"60\" cy=\"48\" r=\"13\" fill=\"#FFD54F\" stroke=\"#F57F17\" stroke-width=\"3\"/></svg>"
      }
    ]
  },
  {
    "id": "rain_rainbow",
    "title": "🌈 雨过天晴啦",
    "theme": "nature",
    "steps": [
      {
        "label": "乌云聚拢",
        "narration": "先是天边飘来厚厚的灰乌云",
        "bg": "#ECEFF1",
        "svg": "<svg viewBox=\"0 0 120 120\"><path d=\"M24,78 H96 A16,16 0 0,0 96,46 A24,24 0 0,0 50,38 A18,18 0 0,0 24,78 Z\" fill=\"#90A4AE\" stroke=\"#546E7A\" stroke-width=\"4\"/></svg>"
      },
      {
        "label": "哗啦下雨",
        "narration": "再哗啦啦下起凉爽的小雨滴",
        "bg": "#E3F2FD",
        "svg": "<svg viewBox=\"0 0 120 120\"><path d=\"M24,54 H96 A14,14 0 0,0 96,26 A20,20 0 0,0 54,22 A15,15 0 0,0 24,54 Z\" fill=\"#78909C\" stroke=\"#455A64\" stroke-width=\"3.5\"/><line x1=\"36\" y1=\"64\" x2=\"32\" y2=\"86\" stroke=\"#29B6F6\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"60\" y1=\"64\" x2=\"56\" y2=\"90\" stroke=\"#29B6F6\" stroke-width=\"6\" stroke-linecap=\"round\"/><line x1=\"84\" y1=\"64\" x2=\"80\" y2=\"86\" stroke=\"#29B6F6\" stroke-width=\"6\" stroke-linecap=\"round\"/></svg>"
      },
      {
        "label": "彩虹出现",
        "narration": "最后雨停太阳出来，天上挂起大彩虹",
        "bg": "#E0F7FA",
        "svg": "<svg viewBox=\"0 0 120 120\"><circle cx=\"92\" cy=\"28\" r=\"14\" fill=\"#FFD54F\" stroke=\"#F57F17\" stroke-width=\"3\"/><path d=\"M16,86 A44,44 0 0,1 104,86\" fill=\"none\" stroke=\"#FF5252\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M24,86 A36,36 0 0,1 96,86\" fill=\"none\" stroke=\"#FFD54F\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M32,86 A28,28 0 0,1 88,86\" fill=\"none\" stroke=\"#48C78E\" stroke-width=\"8\" stroke-linecap=\"round\"/><path d=\"M40,86 A20,20 0 0,1 80,86\" fill=\"none\" stroke=\"#42A5F5\" stroke-width=\"8\" stroke-linecap=\"round\"/></svg>"
      }
    ]
  },
  {
    "id": "bird_grow",
    "title": "🐣 小鸟长大啦",
    "theme": "nature",
    "steps": [
      {
        "label": "窝里鸟蛋",
        "narration": "先在暖暖的鸟窝里，躺着一颗白鸟蛋",
        "bg": "#FFF8E1",
        "svg": "<svg viewBox=\"0 0 120 120\"><ellipse cx=\"60\" cy=\"60\" rx=\"22\" ry=\"28\" fill=\"#FFFDF7\" stroke=\"#D7B18A\" stroke-width=\"3.5\"/><path d=\"M20,76 Q60,104 100,76 Q92,96 60,98 Q28,96 20,76 Z\" fill=\"#A16B47\" stroke=\"#6D4327\" stroke-width=\"3.5\"/></svg>"
      },
      {
        "label": "破壳出世",
        "narration": "再咔嚓裂开蛋壳，钻出毛茸茸小雏鸟",
        "bg": "#FFFDE7",
        "svg": "<svg viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"52\" r=\"22\" fill=\"#FFEE58\" stroke=\"#F9A825\" stroke-width=\"3\"/><circle cx=\"52\" cy=\"48\" r=\"3.5\" fill=\"#3E2723\"/><circle cx=\"68\" cy=\"48\" r=\"3.5\" fill=\"#3E2723\"/><polygon points=\"56,55 64,55 60,62\" fill=\"#FF7043\"/><path d=\"M32,68 L44,58 L54,68 L66,58 L76,68 L88,60 C88,88 76,98 60,98 C44,98 32,88 32,68 Z\" fill=\"#FFFDF7\" stroke=\"#BCAAA4\" stroke-width=\"3\" stroke-linejoin=\"round\"/></svg>"
      },
      {
        "label": "展翅高飞",
        "narration": "最后长出大翅膀，自由飞上蓝蓝的天空",
        "bg": "#E3F2FD",
        "svg": "<svg viewBox=\"0 0 120 120\"><path d=\"M22,52 Q42,24 62,54 Q82,24 102,52\" fill=\"none\" stroke=\"#FFCA28\" stroke-width=\"11\" stroke-linecap=\"round\"/><ellipse cx=\"62\" cy=\"62\" rx=\"22\" ry=\"16\" fill=\"#FFD54F\" stroke=\"#F57F17\" stroke-width=\"3\"/><circle cx=\"74\" cy=\"58\" r=\"3\" fill=\"#3E2723\"/><polygon points=\"84,58 96,62 84,66\" fill=\"#FF7043\"/><circle cx=\"28\" cy=\"88\" r=\"10\" fill=\"#FFFFFF\" opacity=\"0.9\"/><circle cx=\"40\" cy=\"88\" r=\"12\" fill=\"#FFFFFF\" opacity=\"0.9\"/></svg>"
      }
    ]
  },
  {
    "id": "farm_harvest",
    "title": "🌾 春播秋收记",
    "theme": "nature",
    "steps": [
      {
        "label": "春天插秧",
        "narration": "先在春天的水田里，插下一排绿秧苗",
        "bg": "#E8F5E9",
        "svg": "<svg viewBox=\"0 0 120 120\"><rect x=\"14\" y=\"64\" width=\"92\" height=\"36\" rx=\"10\" fill=\"#81D4FA\" stroke=\"#0288D1\" stroke-width=\"3\"/><path d=\"M34,76 L28,50 M34,76 L40,50 M60,76 L54,48 M60,76 L66,48 M86,76 L80,50 M86,76 L92,50\" stroke=\"#43A047\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>"
      },
      {
        "label": "秋天金麦",
        "narration": "再到了秋天，田野长满金黄大麦穗",
        "bg": "#FFF8E1",
        "svg": "<svg viewBox=\"0 0 120 120\"><line x1=\"40\" y1=\"30\" x2=\"40\" y2=\"98\" stroke=\"#E6A100\" stroke-width=\"4.5\"/><line x1=\"80\" y1=\"30\" x2=\"80\" y2=\"98\" stroke=\"#E6A100\" stroke-width=\"4.5\"/><g fill=\"#FFD54F\" stroke=\"#D48806\" stroke-width=\"2\"><ellipse cx=\"32\" cy=\"40\" rx=\"6\" ry=\"10\"/><ellipse cx=\"48\" cy=\"40\" rx=\"6\" ry=\"10\"/><ellipse cx=\"32\" cy=\"58\" rx=\"6\" ry=\"10\"/><ellipse cx=\"48\" cy=\"58\" rx=\"6\" ry=\"10\"/><ellipse cx=\"72\" cy=\"40\" rx=\"6\" ry=\"10\"/><ellipse cx=\"88\" cy=\"40\" rx=\"6\" ry=\"10\"/><ellipse cx=\"72\" cy=\"58\" rx=\"6\" ry=\"10\"/><ellipse cx=\"88\" cy=\"58\" rx=\"6\" ry=\"10\"/></g></svg>"
      },
      {
        "label": "香喷白饭",
        "narration": "最后收割煮成一碗热腾腾的香米饭",
        "bg": "#FFF3E0",
        "svg": "<svg viewBox=\"0 0 120 120\"><path d=\"M24,62 C24,36 42,28 60,28 C78,28 96,36 96,62 Z\" fill=\"#FFFFFF\" stroke=\"#CFD8DC\" stroke-width=\"3\"/><path d=\"M18,60 H102 C100,88 82,98 60,98 C38,98 20,88 18,60 Z\" fill=\"#FF7043\" stroke=\"#D84315\" stroke-width=\"3.5\"/></svg>"
      }
    ]
  },
  {
    "id": "brush_teeth",
    "title": "🪥 清晨刷刷牙",
    "theme": "life",
    "steps": [
      {
        "label": "挤上牙膏",
        "narration": "先在小牙刷上，挤出一点点香牙膏",
        "bg": "#E0F7FA",
        "svg": "<svg viewBox=\"0 0 120 120\"><rect x=\"18\" y=\"64\" width=\"84\" height=\"14\" rx=\"7\" fill=\"#4FC3F7\" stroke=\"#0288D1\" stroke-width=\"3\"/><rect x=\"74\" y=\"48\" width=\"24\" height=\"16\" rx=\"4\" fill=\"#FFFFFF\" stroke=\"#0288D1\" stroke-width=\"2.5\"/><path d=\"M76,48 Q86,34 96,48\" fill=\"#FF80AB\" stroke=\"#D81B60\" stroke-width=\"2.5\"/></svg>"
      },
      {
        "label": "认真刷牙",
        "narration": "再上上下下认真刷，刷出好多白泡泡",
        "bg": "#E3F2FD",
        "svg": "<svg viewBox=\"0 0 120 120\"><rect x=\"30\" y=\"34\" width=\"60\" height=\"52\" rx=\"16\" fill=\"#FFFFFF\" stroke=\"#90A4AE\" stroke-width=\"3.5\"/><line x1=\"34\" y1=\"60\" x2=\"86\" y2=\"60\" stroke=\"#CFD8DC\" stroke-width=\"3\"/><circle cx=\"34\" cy=\"36\" r=\"11\" fill=\"#E1F5FE\" stroke=\"#4FC3F7\" stroke-width=\"2.5\"/><circle cx=\"88\" cy=\"40\" r=\"13\" fill=\"#E1F5FE\" stroke=\"#4FC3F7\" stroke-width=\"2.5\"/><circle cx=\"76\" cy=\"86\" r=\"10\" fill=\"#E1F5FE\" stroke=\"#4FC3F7\" stroke-width=\"2.5\"/></svg>"
      },
      {
        "label": "亮白笑脸",
        "narration": "最后漱漱口，露出亮闪闪的白牙笑脸",
        "bg": "#FFFDE7",
        "svg": "<svg viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"60\" r=\"38\" fill=\"#FFE082\" stroke=\"#F9A825\" stroke-width=\"4\"/><circle cx=\"46\" cy=\"50\" r=\"4.5\" fill=\"#3E2723\"/><circle cx=\"74\" cy=\"50\" r=\"4.5\" fill=\"#3E2723\"/><path d=\"M40,66 Q60,86 80,66 Z\" fill=\"#FFFFFF\" stroke=\"#D84315\" stroke-width=\"3\" stroke-linejoin=\"round\"/><polygon points=\"94,22 97,30 105,33 97,36 94,44 91,36 83,33 91,30\" fill=\"#FFD54F\"/></svg>"
      }
    ]
  },
  {
    "id": "steam_bun",
    "title": "🥟 香喷喷蒸包",
    "theme": "life",
    "steps": [
      {
        "label": "揉白面团",
        "narration": "先把软软的白面团，揉得圆圆鼓鼓的",
        "bg": "#FFF8E1",
        "svg": "<svg viewBox=\"0 0 120 120\"><ellipse cx=\"60\" cy=\"78\" rx=\"44\" ry=\"14\" fill=\"#D7B18A\" stroke=\"#8D5524\" stroke-width=\"3\"/><ellipse cx=\"60\" cy=\"64\" rx=\"30\" ry=\"22\" fill=\"#FFFDF7\" stroke=\"#CFD8DC\" stroke-width=\"3.5\"/></svg>"
      },
      {
        "label": "上笼蒸熟",
        "narration": "再放进竹蒸笼，冒出白白的热蒸汽",
        "bg": "#FFF3E0",
        "svg": "<svg viewBox=\"0 0 120 120\"><path d=\"M44,36 Q40,22 48,16 M60,34 Q56,18 64,12 M76,36 Q72,22 80,16\" fill=\"none\" stroke=\"#90A4AE\" stroke-width=\"4.5\" stroke-linecap=\"round\"/><rect x=\"24\" y=\"46\" width=\"72\" height=\"48\" rx=\"10\" fill=\"#FFB74D\" stroke=\"#A16B47\" stroke-width=\"3.5\"/><line x1=\"24\" y1=\"68\" x2=\"96\" y2=\"68\" stroke=\"#A16B47\" stroke-width=\"3.5\"/></svg>"
      },
      {
        "label": "端出包子",
        "narration": "最后揭开盖子，端出白白胖胖的大包子",
        "bg": "#FCE4EC",
        "svg": "<svg viewBox=\"0 0 120 120\"><ellipse cx=\"60\" cy=\"88\" rx=\"44\" ry=\"12\" fill=\"#90CAF9\" stroke=\"#1E88E5\" stroke-width=\"3\"/><path d=\"M26,80 C26,48 42,32 60,32 C78,32 94,48 94,80 C94,90 80,92 60,92 C40,92 26,90 26,80 Z\" fill=\"#FFFDF7\" stroke=\"#D7B18A\" stroke-width=\"3.5\"/><path d=\"M60,34 L53,48 M60,34 L60,50 M60,34 L67,48\" stroke=\"#D7B18A\" stroke-width=\"3\" stroke-linecap=\"round\"/></svg>"
      }
    ]
  },
  {
    "id": "paper_boat",
    "title": "⛵ 折只小纸船",
    "theme": "life",
    "steps": [
      {
        "label": "一张彩纸",
        "narration": "先准备一张方方正正的蓝彩纸",
        "bg": "#E3F2FD",
        "svg": "<svg viewBox=\"0 0 120 120\"><rect x=\"24\" y=\"24\" width=\"72\" height=\"72\" rx=\"8\" fill=\"#64B5F6\" stroke=\"#1565C0\" stroke-width=\"4\"/><line x1=\"24\" y1=\"60\" x2=\"96\" y2=\"60\" stroke=\"#FFFFFF\" stroke-width=\"3\" stroke-dasharray=\"6 5\"/></svg>"
      },
      {
        "label": "折成纸船",
        "narration": "再沿着虚线折呀折，折成尖尖小纸船",
        "bg": "#FFF8E1",
        "svg": "<svg viewBox=\"0 0 120 120\"><polygon points=\"60,26 36,68 84,68\" fill=\"#90CAF9\" stroke=\"#1565C0\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/><polygon points=\"16,66 104,66 86,92 34,92\" fill=\"#42A5F5\" stroke=\"#1565C0\" stroke-width=\"3.5\" stroke-linejoin=\"round\"/></svg>"
      },
      {
        "label": "水上漂呀",
        "narration": "最后轻轻放进水里，小纸船快乐漂呀漂",
        "bg": "#E0F7FA",
        "svg": "<svg viewBox=\"0 0 120 120\"><polygon points=\"60,24 40,60 80,60\" fill=\"#FFFFFF\" stroke=\"#1565C0\" stroke-width=\"3\"/><polygon points=\"22,58 98,58 84,78 36,78\" fill=\"#42A5F5\" stroke=\"#1565C0\" stroke-width=\"3\"/><path d=\"M12,84 Q30,74 48,84 T84,84 T108,84\" fill=\"none\" stroke=\"#0288D1\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M18,98 Q36,90 54,98 T90,98\" fill=\"none\" stroke=\"#4FC3F7\" stroke-width=\"5\" stroke-linecap=\"round\"/></svg>"
      }
    ]
  },
  {
    "id": "snowman_day",
    "title": "⛄ 堆个大雪人",
    "theme": "nature",
    "steps": [
      {
        "label": "滚大雪球",
        "narration": "先在冬天雪地里，滚出两个白白大雪球",
        "bg": "#E3F2FD",
        "svg": "<svg viewBox=\"0 0 120 120\"><circle cx=\"42\" cy=\"74\" r=\"24\" fill=\"#FFFFFF\" stroke=\"#90CAF9\" stroke-width=\"3.5\"/><circle cx=\"84\" cy=\"80\" r=\"18\" fill=\"#FFFFFF\" stroke=\"#90CAF9\" stroke-width=\"3.5\"/></svg>"
      },
      {
        "label": "戴帽雪人",
        "narration": "再叠在一起戴红帽，堆出可爱大雪人",
        "bg": "#E8EAF6",
        "svg": "<svg viewBox=\"0 0 120 120\"><circle cx=\"60\" cy=\"82\" r=\"24\" fill=\"#FFFFFF\" stroke=\"#90CAF9\" stroke-width=\"3.5\"/><circle cx=\"60\" cy=\"48\" r=\"17\" fill=\"#FFFFFF\" stroke=\"#90CAF9\" stroke-width=\"3.5\"/><rect x=\"44\" y=\"22\" width=\"32\" height=\"12\" rx=\"4\" fill=\"#FF5252\" stroke=\"#C62828\" stroke-width=\"2.5\"/><circle cx=\"54\" cy=\"45\" r=\"2.8\" fill=\"#263238\"/><circle cx=\"66\" cy=\"45\" r=\"2.8\" fill=\"#263238\"/><polygon points=\"60,49 72,52 60,55\" fill=\"#FF9800\"/></svg>"
      },
      {
        "label": "春暖融化",
        "narration": "最后春天大太阳照呀照，雪人化成小水洼",
        "bg": "#FFF8E1",
        "svg": "<svg viewBox=\"0 0 120 120\"><circle cx=\"84\" cy=\"30\" r=\"16\" fill=\"#FFD54F\" stroke=\"#F57F17\" stroke-width=\"3.5\"/><ellipse cx=\"56\" cy=\"88\" rx=\"38\" ry=\"14\" fill=\"#4FC3F7\" stroke=\"#0288D1\" stroke-width=\"3\"/><rect x=\"42\" y=\"72\" width=\"26\" height=\"10\" rx=\"4\" fill=\"#FF5252\" stroke=\"#C62828\" stroke-width=\"2.5\"/></svg>"
      }
    ]
  }
];

  const ageProfile = BabyBox.getAgeProfile();
  const saved = storage.get(STORAGE_KEY, {});
  const ageChanged = saved.lastAge !== ageProfile.age;

  const state = {
    mode: (!ageChanged && ['guided', 'free'].includes(saved.mode))
      ? saved.mode
      : (ageProfile.seasonsStory ? ageProfile.seasonsStory.mode : 'guided'),
    theme: ['all', 'nature', 'life'].includes(saved.theme) ? saved.theme : 'all',
    muted: !!saved.muted,
    showQuickBar: typeof saved.showQuickBar === 'boolean' ? saved.showQuickBar : true,
    story: null,
    lastStoryId: null,
    trayOrder: [],
    placed: [null, null, null], // 每个槽位放的原始 stepIndex (0, 1, 2)
    solved: false,
    busy: false
  };

  const sched = utils.createScheduler();
  SoundEngine.setMuted(state.muted);

  const storyTitleBadge = document.getElementById('storyTitleBadge');
  const scrollSlotsRow = document.getElementById('scrollSlotsRow');
  const storyTrayRow = document.getElementById('storyTrayRow');
  const bottomBar = document.getElementById('bottomBar');
  const replayStoryBtn = document.getElementById('replayStoryBtn');
  const nextStoryBtn = document.getElementById('nextStoryBtn');
  const voiceToggleBtn = document.getElementById('voiceToggleBtn');
  const quickBarToggleBtn = document.getElementById('quickBarToggleBtn');
  const newStoryBtn = document.getElementById('newStoryBtn');

  function saveSettings() {
    storage.set(STORAGE_KEY, {
      lastAge: BabyBox.getAgeLevel(),
      mode: state.mode,
      theme: state.theme,
      muted: state.muted,
      showQuickBar: state.showQuickBar
    });
  }

  const chrome = ui.mountGameChrome({
    gameId: 'seasons-story',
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

  function getNextEmptySlot() {
    return state.placed.findIndex((v) => v === null);
  }

  function renderScrollSlots() {
    scrollSlotsRow.innerHTML = '';
    const nextEmpty = getNextEmptySlot();

    for (let i = 0; i < 3; i++) {
      if (i > 0) {
        const arrow = document.createElement('span');
        arrow.className = 'scroll-arrow';
        arrow.textContent = '➜';
        scrollSlotsRow.appendChild(arrow);
      }

      const wrap = document.createElement('div');
      wrap.className = 'scroll-slot';

      const box = document.createElement('div');
      box.className = 'scroll-slot-box';
      box.dataset.slot = String(i);

      const placedStepIdx = state.placed[i];
      if (placedStepIdx !== null) {
        const stepObj = state.story.steps[placedStepIdx];
        box.classList.add('is-filled');
        box.style.background = stepObj.bg;
        box.innerHTML = stepObj.svg;
        if (!state.solved && state.mode === 'free') {
          box.title = '点一下放回下面';
          box.addEventListener('click', () => {
            if (state.busy || state.solved) return;
            SoundEngine.playPop();
            state.placed[i] = null;
            renderAll();
          });
        }
      } else {
        if (state.mode === 'guided' && i === nextEmpty) {
          box.classList.add('is-target');
        }
        box.innerHTML = `<span class="slot-num-hint">${i + 1}</span>`;
      }

      const lbl = document.createElement('span');
      lbl.className = 'slot-step-label';
      lbl.textContent = placedStepIdx !== null
        ? `${STEP_NAMES[i]} · ${state.story.steps[placedStepIdx].label}`
        : STEP_NAMES[i];

      wrap.appendChild(box);
      wrap.appendChild(lbl);
      scrollSlotsRow.appendChild(wrap);
    }
  }

  function attachCardDrag(btn, stepIdx, stepObj) {
    let dragging = false;
    let moved = false;
    let sx = 0, sy = 0;
    let ghost = null;

    function findSlotAt(x, y) {
      const boxes = Array.from(scrollSlotsRow.querySelectorAll('.scroll-slot-box'));
      for (const b of boxes) {
        const r = b.getBoundingClientRect();
        if (x >= r.left - 14 && x <= r.right + 14 && y >= r.top - 14 && y <= r.bottom + 14) {
          return Number(b.dataset.slot);
        }
      }
      return -1;
    }

    function clearHot() {
      scrollSlotsRow.querySelectorAll('.scroll-slot-box').forEach((b) => b.classList.remove('is-hot'));
    }

    function cleanup() {
      if (ghost) { ghost.remove(); ghost = null; }
      btn.classList.remove('is-dragging');
      clearHot();
      dragging = false;
    }

    btn.addEventListener('pointerdown', (e) => {
      if (state.busy || state.solved || state.placed.includes(stepIdx)) return;
      dragging = true;
      moved = false;
      sx = e.clientX;
      sy = e.clientY;
      try { btn.setPointerCapture(e.pointerId); } catch (_) {}
    });

    btn.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      if (!moved && Math.hypot(e.clientX - sx, e.clientY - sy) > 12) {
        moved = true;
        btn.classList.add('is-dragging');
        const rect = btn.getBoundingClientRect();
        ghost = document.createElement('div');
        ghost.className = 'story-drag-ghost';
        ghost.style.width = rect.width + 'px';
        ghost.style.height = rect.height + 'px';
        ghost.style.background = stepObj.bg;
        ghost.innerHTML = stepObj.svg;
        document.body.appendChild(ghost);
      }
      if (ghost) {
        ghost.style.left = e.clientX + 'px';
        ghost.style.top = e.clientY + 'px';
        clearHot();
        const hitSlot = findSlotAt(e.clientX, e.clientY);
        if (hitSlot >= 0) {
          const targetBox = scrollSlotsRow.querySelector(`.scroll-slot-box[data-slot="${hitSlot}"]`);
          if (targetBox) targetBox.classList.add('is-hot');
        }
      }
    });

    btn.addEventListener('pointerup', (e) => {
      if (!dragging) return;
      const hitSlot = moved ? findSlotAt(e.clientX, e.clientY) : -1;
      const wasTap = !moved;
      cleanup();
      if (hitSlot >= 0) {
        tryPlace(stepIdx, hitSlot, btn);
      } else if (wasTap) {
        const targetSlot = getNextEmptySlot();
        if (targetSlot >= 0) tryPlace(stepIdx, targetSlot, btn);
      }
    });

    btn.addEventListener('pointercancel', cleanup);
  }

  function renderTray() {
    storyTrayRow.innerHTML = '';
    state.trayOrder.forEach((stepIdx) => {
      const stepObj = state.story.steps[stepIdx];
      const used = state.placed.includes(stepIdx);
      const slot = document.createElement('div');
      slot.className = 'card-slot';

      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'story-card' + (used ? ' is-used' : '');
      btn.style.background = stepObj.bg;
      btn.innerHTML = stepObj.svg;
      attachCardDrag(btn, stepIdx, stepObj);

      const cap = document.createElement('div');
      cap.className = 'card-caption';
      cap.textContent = stepObj.label;

      slot.appendChild(btn);
      slot.appendChild(cap);
      storyTrayRow.appendChild(slot);
    });
  }

  function renderAll() {
    renderScrollSlots();
    renderTray();
  }

  function narrateFullStory() {
    const token = sched.nextToken();
    state.busy = true;
    const steps = state.story.steps;

    function playStep(idx) {
      if (token !== sched.currentToken()) return;
      const boxes = Array.from(scrollSlotsRow.querySelectorAll('.scroll-slot-box'));
      boxes.forEach((b) => b.classList.remove('is-narrating'));

      if (idx >= steps.length) {
        state.busy = false;
        chrome.setBanner(`🎉 故事讲完啦！${state.story.title}排得真棒！`, false);
        bottomBar.classList.remove('hidden');
        return;
      }

      const box = boxes[idx];
      if (box) {
        box.classList.add('is-narrating');
        utils.spawnSparkles(box);
      }
      chrome.setBanner(`${STEP_NAMES[idx]}：${steps[idx].narration}`, false);
      SoundEngine.speak(steps[idx].narration, `story_${state.story.id}_${idx + 1}.mp3`, () => {
        if (token !== sched.currentToken()) return;
        sched.schedule(() => playStep(idx + 1), 360);
      });
    }

    playStep(0);
  }

  function onStorySolved() {
    state.solved = true;
    state.busy = true;
    SoundEngine.playCelebration();
    Confetti.burst();
    BabyBox.emit('game:round_complete', { gameId: 'seasons-story', storyId: state.story.id });
    sched.schedule(() => narrateFullStory(), 650);
  }

  function tryPlace(stepIdx, slotIdx, cardBtn) {
    if (state.busy || state.solved) return;

    if (state.mode === 'guided') {
      const expectedSlot = getNextEmptySlot();
      if (stepIdx === expectedSlot) {
        state.placed[expectedSlot] = stepIdx;
        SoundEngine.playSuccess();
        renderAll();
        const box = scrollSlotsRow.querySelector(`.scroll-slot-box[data-slot="${expectedSlot}"]`);
        if (box) utils.spawnSparkles(box);

        if (getNextEmptySlot() === -1) {
          onStorySolved();
        } else {
          const nextIdx = getNextEmptySlot();
          chrome.setBanner(`真棒！接下来找一找「${STEP_NAMES[nextIdx]}」发生什么？`, false);
          SoundEngine.speak(state.story.steps[stepIdx].narration, `story_${state.story.id}_${stepIdx + 1}.mp3`);
        }
      } else {
        cardBtn.classList.remove('is-wrong');
        void cardBtn.offsetWidth;
        cardBtn.classList.add('is-wrong');
        SoundEngine.playGentleRemind();
        chrome.setBanner(`再想想哦，哪一张画应该排在「${STEP_NAMES[expectedSlot]}」呀？`, false);
        SoundEngine.speak('再想想，哪一步应该先发生呀', 'story_retry.mp3');
      }
      return;
    }

    // 自由排卷轴模式：支持放到任意槽位，满 3 格后整体检验顺序
    if (state.placed[slotIdx] !== null) {
      // 目标槽位已被占 -> 放进下一个空槽
      const alt = getNextEmptySlot();
      if (alt < 0) return;
      slotIdx = alt;
    }
    state.placed[slotIdx] = stepIdx;
    SoundEngine.playPop();
    renderAll();

    if (getNextEmptySlot() === -1) {
      const isRight = state.placed[0] === 0 && state.placed[1] === 1 && state.placed[2] === 2;
      if (isRight) {
        onStorySolved();
      } else {
        state.busy = true;
        SoundEngine.playGentleRemind();
        chrome.setBanner('顺序好像有一点点颠倒哦，把排错的画放回去重排吧！', false);
        // 仅把放错位置的卡片弹回下方，放对的保留给宝宝成就感
        sched.schedule(() => {
          for (let i = 0; i < 3; i++) {
            if (state.placed[i] !== i) state.placed[i] = null;
          }
          renderAll();
          state.busy = false;
        }, 780);
        SoundEngine.speak('再想想，哪一步应该先发生呀', 'story_retry.mp3');
      }
    }
  }

  function startNewStory() {
    sched.nextToken();
    SoundEngine.stopSpeech();

    let pool = state.theme === 'all' ? STORIES : STORIES.filter((s) => s.theme === state.theme);
    if (!pool.length) pool = STORIES;
    const fresh = pool.filter((s) => s.id !== state.lastStoryId);
    const chosen = utils.shuffle(fresh.length ? fresh : pool)[0];

    state.story = chosen;
    state.lastStoryId = chosen.id;
    // 确保打乱后的顺序不直接等于 [0, 1, 2]
    let order = utils.shuffle([0, 1, 2]);
    if (order[0] === 0 && order[1] === 1 && order[2] === 2) order = [1, 2, 0];
    state.trayOrder = order;
    state.placed = [null, null, null];
    state.solved = false;
    state.busy = false;

    storyTitleBadge.textContent = chosen.title;
    bottomBar.classList.add('hidden');
    renderAll();
    syncUI();

    chrome.setBanner('📜 按「① 先 → ② 再 → ③ 最后」的顺序，把小故事排好吧！', true);
    SoundEngine.speak('看看这三幅画，按先、再、最后的顺序排一排吧', 'story_start.mp3');
  }

  if (chrome.bannerEl) {
    chrome.bannerEl.addEventListener('click', () => {
      if (state.busy || state.solved) return;
      SoundEngine.playPop();
      SoundEngine.speak('看看这三幅画，按先、再、最后的顺序排一排吧', 'story_start.mp3');
    });
  }

  replayStoryBtn.addEventListener('click', () => {
    if (!state.busy && state.solved) narrateFullStory();
  });

  nextStoryBtn.addEventListener('click', () => {
    SoundEngine.playPop();
    startNewStory();
  });

  function syncUI() {
    chrome.setQuickBarVisible(state.showQuickBar);
    chrome.syncVoiceIcon(state.muted);
    chrome.setSettingsBadge(`⚙️ ${BabyBox.getAgeProfile().short}`);

    document.querySelectorAll('#quickModeRow .q-chip, #modeChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.mode === state.mode);
    });
    document.querySelectorAll('#quickThemeRow .q-chip, #themeChips .chip-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.theme === state.theme);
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
      startNewStory();
    });
  });

  document.querySelectorAll('#quickThemeRow .q-chip, #themeChips .chip-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      SoundEngine.playPop();
      state.theme = btn.dataset.theme;
      saveSettings();
      startNewStory();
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

  newStoryBtn.addEventListener('click', () => {
    chrome.closeSettings();
    startNewStory();
  });

  startNewStory();
})();
