/**
 * ContextDrop — 产品推广页面交互
 * 轻盈·简洁·高效
 */

document.addEventListener('DOMContentLoaded', function () {

  /* ===========================================================
     1. SCROLL REVEAL — IntersectionObserver 入场动画
     =========================================================== */
  const revealEls = document.querySelectorAll('.step, .feature-card, .case-card, .trust-stat, .cta-final');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    revealEls.forEach((el) => {
      el.classList.add('reveal');
      observer.observe(el);
    });
  } else {
    // Fallback: 直接显示全部
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  /* ===========================================================
     2. NAV — 滚动高亮当前 section
     =========================================================== */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            navLinks.forEach((link) => {
              link.style.color = '';
            });
            const active = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
            if (active) active.style.color = 'var(--accent)';
          }
        });
      },
      { threshold: 0.3 }
    );

    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* ===========================================================
     3. NAV CTA — Chrome 商店安装弹窗（演示用）
     =========================================================== */
  const ctaBtns = document.querySelectorAll('.nav-cta, .btn-primary');

  ctaBtns.forEach((btn) => {
    btn.addEventListener('click', function (e) {
      // 如果链接有真实 href 则正常跳转
      const href = this.getAttribute('href');
      if (href && href !== '#' && !href.startsWith('#')) return;

      e.preventDefault();
      showInstallDialog();
    });
  });

  function showInstallDialog() {
    // 移除已存在的弹窗
    const existing = document.querySelector('.install-toast');
    if (existing) existing.remove();

    const toast = document.createElement('div');
    toast.className = 'install-toast';
    toast.innerHTML = `
      <div class="install-toast-inner">
        <div class="install-toast-icon">🎉</div>
        <div class="install-toast-title">即将上线 Chrome 商店</div>
        <div class="install-toast-desc">ContextDrop 正在 Chrome 扩展商店审核中。<br>敬请期待正式发布！</div>
        <button class="install-toast-close">知道了</button>
      </div>
    `;

    // Toast 样式
    Object.assign(toast.style, {
      position: 'fixed',
      inset: '0',
      zIndex: '9999',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'oklch(0% 0 0 / 0.35)',
      backdropFilter: 'blur(6px)',
      WebkitBackdropFilter: 'blur(6px)',
      animation: 'toastFadeIn 0.3s ease-out',
    });

    const inner = toast.querySelector('.install-toast-inner');
    Object.assign(inner.style, {
      background: '#fff',
      borderRadius: '20px',
      padding: '40px 48px',
      maxWidth: '400px',
      textAlign: 'center',
      boxShadow: '0 20px 60px oklch(0% 0 0 / 0.12)',
    });

    const icon = toast.querySelector('.install-toast-icon');
    icon.style.fontSize = '48px';
    icon.style.display = 'block';
    icon.style.marginBottom = '16px';

    const title = toast.querySelector('.install-toast-title');
    Object.assign(title.style, {
      fontFamily: "var(--font-display, -apple-system, system-ui, sans-serif)",
      fontSize: '20px',
      fontWeight: '700',
      marginBottom: '8px',
      color: 'var(--fg, #111)',
    });

    const desc = toast.querySelector('.install-toast-desc');
    Object.assign(desc.style, {
      fontSize: '14px',
      color: 'var(--muted, #666)',
      lineHeight: '1.6',
      marginBottom: '24px',
    });

    const closeBtn = toast.querySelector('.install-toast-close');
    Object.assign(closeBtn.style, {
      padding: '10px 32px',
      borderRadius: '999px',
      background: 'var(--accent, #FF6B9D)',
      color: '#fff',
      border: 'none',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      transition: 'background 0.2s',
    });

    closeBtn.addEventListener('mouseenter', () => {
      closeBtn.style.background = 'var(--accent-hover, #e85a8a)';
    });
    closeBtn.addEventListener('mouseleave', () => {
      closeBtn.style.background = 'var(--accent, #FF6B9D)';
    });
    closeBtn.addEventListener('click', () => toast.remove());
    toast.addEventListener('click', (e) => {
      if (e.target === toast) toast.remove();
    });

    document.body.appendChild(toast);
  }

  // 注入 toast 动画 keyframes
  const styleSheet = document.createElement('style');
  styleSheet.textContent = `
    @keyframes toastFadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
  `;
  document.head.appendChild(styleSheet);

});
