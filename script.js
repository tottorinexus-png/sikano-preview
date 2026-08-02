'use strict';

// 店舗リンクはここだけ変更すれば、ページ内の全ボタンへ反映されます。
const SITE_CONFIG = Object.freeze({
  instagram: 'https://www.instagram.com/ramen_shikano/',
  x: 'https://x.com/ramen_shikano',
  map: 'https://maps.app.goo.gl/AB6pd3iPbhynuDiEA',
  phone: '' // 公開情報から確認できていないため未設定
});

function applyConfiguredLinks() {
  document.querySelectorAll('[data-link]').forEach((element) => {
    const key = element.dataset.link;
    const url = SITE_CONFIG[key];
    if (!url) {
      element.hidden = true;
      return;
    }
    element.setAttribute('href', url);
  });
}

function setupMobileMenu() {
  const toggle = document.querySelector('[data-menu-toggle]');
  const menu = document.querySelector('[data-mobile-menu]');
  if (!toggle || !menu) return;

  const closeMenu = () => {
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'メニューを開く');
    menu.classList.remove('is-open');
    document.body.classList.remove('menu-open');
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'メニューを開く' : 'メニューを閉じる');
    menu.classList.toggle('is-open', !isOpen);
    document.body.classList.toggle('menu-open', !isOpen);
  });

  menu.querySelectorAll('a').forEach((link) => link.addEventListener('click', closeMenu));
  window.addEventListener('resize', () => {
    if (window.innerWidth > 980) closeMenu();
  });
}

function setupMenuTabs() {
  const tabs = [...document.querySelectorAll('[data-tab]')];
  const panels = [...document.querySelectorAll('[data-panel]')];
  if (!tabs.length || !panels.length) return;

  const activate = (name) => {
    tabs.forEach((tab) => tab.setAttribute('aria-selected', String(tab.dataset.tab === name)));
    panels.forEach((panel) => { panel.hidden = panel.dataset.panel !== name; });
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activate(tab.dataset.tab));
    tab.addEventListener('keydown', (event) => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
      event.preventDefault();
      const current = tabs.indexOf(tab);
      const next = event.key === 'ArrowRight'
        ? (current + 1) % tabs.length
        : (current - 1 + tabs.length) % tabs.length;
      tabs[next].focus();
      activate(tabs[next].dataset.tab);
    });
  });
}

function setupScrollEffects() {
  const header = document.querySelector('[data-header]');
  const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 20);
  updateHeader();
  window.addEventListener('scroll', updateHeader, { passive: true });

  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    items.forEach((item) => item.classList.add('is-visible'));
    return;
  }
  const observer = new IntersectionObserver((entries, instance) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      instance.unobserve(entry.target);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -30px' });
  items.forEach((item) => observer.observe(item));
}

function setupLightbox() {
  const dialog = document.querySelector('[data-lightbox-dialog]');
  const image = document.querySelector('[data-lightbox-image]');
  const close = document.querySelector('[data-lightbox-close]');
  if (!dialog || !image || !close || typeof dialog.showModal !== 'function') return;

  document.querySelectorAll('[data-lightbox]').forEach((button) => {
    button.addEventListener('click', () => {
      const source = button.dataset.lightbox;
      const thumbnail = button.querySelector('img');
      image.src = source;
      image.alt = thumbnail?.alt || '店舗写真';
      dialog.showModal();
    });
  });
  const closeDialog = () => dialog.close();
  close.addEventListener('click', closeDialog);
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) closeDialog();
  });
}

applyConfiguredLinks();
setupMobileMenu();
setupMenuTabs();
setupScrollEffects();
setupLightbox();
