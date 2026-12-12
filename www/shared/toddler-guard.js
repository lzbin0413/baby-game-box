/**
 * 宝宝防误触外壳（借鉴开源项目 sofi-games 的低龄幼儿交互防护理念，MIT）
 * 1. 禁止双指缩放、双击放大、长按弹出系统菜单
 * 2. 屏蔽多指同时乱拍造成的连点混乱
 * 3. 提供「长按 1.2 秒解锁」家长按钮，防止宝宝误点退出或乱改设置
 */
(function (global) {
  let toastTimer = null;

  function showToast(text) {
    let el = document.getElementById('toddler-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'toddler-toast';
      el.className = 'toast-tip';
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 1600);
  }

  function init() {
    // 禁用右键和长按菜单
    document.addEventListener('contextmenu', (e) => e.preventDefault(), { passive: false });
    document.addEventListener('selectstart', (e) => e.preventDefault(), { passive: false });
    document.addEventListener('dragstart', (e) => e.preventDefault(), { passive: false });

    // 拦截双指缩放与多指滑动
    document.addEventListener('touchstart', (e) => {
      if (e.touches && e.touches.length > 1) {
        e.preventDefault();
      }
    }, { passive: false });

    document.addEventListener('touchmove', (e) => {
      if (e.touches && e.touches.length > 1) {
        e.preventDefault();
      }
    }, { passive: false });

    // 拦截 Safari / WebView 手势缩放
    ['gesturestart', 'gesturechange', 'gestureend'].forEach((evt) => {
      document.addEventListener(evt, (e) => e.preventDefault(), { passive: false });
    });

    // 拦截高频双击放大
    let lastTouchEnd = 0;
    document.addEventListener('touchend', (e) => {
      const now = Date.now();
      if (now - lastTouchEnd <= 280) {
        e.preventDefault();
      }
      lastTouchEnd = now;
    }, { passive: false });

    // 浏览器端阻止意外返回
    try {
      history.pushState(null, '', location.href);
      window.addEventListener('popstate', () => {
        history.pushState(null, '', location.href);
      });
    } catch (_) {}
  }

  /**
   * 给家长按钮绑定长按解锁
   */
  function bindLongPress(buttonEl, options) {
    const duration = (options && options.duration) || 1200;
    const onTrigger = (options && options.onTrigger) || function () {};
    const hintText = (options && options.hint) || '家长操作：请按住不放 1 秒';

    let fillEl = buttonEl.querySelector('.hold-fill');
    if (!fillEl) {
      fillEl = document.createElement('span');
      fillEl.className = 'hold-fill';
      buttonEl.prepend(fillEl);
    }

    let timer = null;
    let rafId = null;
    let startTime = 0;
    let triggered = false;

    function reset(showHint) {
      clearTimeout(timer);
      cancelAnimationFrame(rafId);
      timer = null;
      rafId = null;
      fillEl.style.width = '0%';
      if (showHint && !triggered && startTime > 0 && Date.now() - startTime < duration) {
        showToast(hintText);
      }
      startTime = 0;
    }

    function tick() {
      if (!startTime) return;
      const elapsed = Date.now() - startTime;
      const pct = Math.min(100, (elapsed / duration) * 100);
      fillEl.style.width = pct + '%';
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      }
    }

    function start(e) {
      if (e.touches && e.touches.length > 1) return;
      triggered = false;
      startTime = Date.now();
      rafId = requestAnimationFrame(tick);
      timer = setTimeout(() => {
        triggered = true;
        fillEl.style.width = '100%';
        setTimeout(() => {
          fillEl.style.width = '0%';
          onTrigger();
        }, 80);
      }, duration);
    }

    buttonEl.addEventListener('pointerdown', start);
    buttonEl.addEventListener('pointerup', () => reset(true));
    buttonEl.addEventListener('pointerleave', () => reset(false));
    buttonEl.addEventListener('pointercancel', () => reset(false));
  }

  global.ToddlerGuard = {
    init,
    bindLongPress,
    showToast
  };
})(window);
