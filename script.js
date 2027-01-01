/* ==========================================================================
   SELVANAYAKI GROUPS — ADVANCED INTERACTIVE ENGINE & SITE STUDIO (script.js)
   Zero-dependency ES6+ modular architecture — ready for future upgrades.
   Modules: Toast, ThemeManager, SiteConfigEngine, NavbarController,
            ScrollWidgets, ScrollReveal, CounterAnimator, SectorSlider,
            CatalogController, GalleryLightbox, InquiryForm, CommandPalette,
            AdminStudio (Login + Add Images + Live Theme/Content Customizer)
   ========================================================================== */

(() => {
  'use strict';

  const CONFIG = {
    repoOwner: 'charlie63303-bit',
    repoName: 'selvanayakigroups',
    repoBranch: 'main',
    whatsappDefault: '919842263303',
    configStorageKey: 'sg-site-config-override',
    passHashKey: 'sg-admin-pass-hash',
    sessionAuthKey: 'sg-admin-session',
    ghTokenKey: 'sg-admin-gh-token',
    searchIndex: [
      { title: 'Home', sub: 'Selvanayaki Groups — Main Overview', href: 'index', tag: 'Page', icon: 'fa-house' },
      { title: 'About Us', sub: 'Our story since 1996, vision, mission & timeline', href: 'about', tag: 'Page', icon: 'fa-building' },
      { title: 'Gallery', sub: '20+ photos of installations, pumps & workshops', href: 'gallery', tag: 'Page', icon: 'fa-images' },
      { title: 'KSB Pumps Catalog', sub: 'Submersible, Monobloc, Openwell, Sewage, Cables & Spares', href: 'ksb-pumps', tag: 'Brand', icon: 'fa-droplet' },
      { title: 'Kirloskar Pumps Catalog', sub: 'Agricultural, Domestic, Industrial & Submersible pumps', href: 'kirloskar-pumps', tag: 'Brand', icon: 'fa-droplet' },
      { title: 'Bharat Bijlee Motors', sub: 'IE2/IE3 AC, Flameproof & Crane Duty industrial motors', href: 'bharat-bijlee', tag: 'Brand', icon: 'fa-bolt' },
      { title: 'Trubore Piping Systems', sub: 'FlowGuard Plus CPVC, uPVC, SWR, PVC, Foamcore & Borewell', href: 'Trubore', tag: 'Brand', icon: 'fa-lines-leaning' },
      { title: 'Tufropes', sub: 'Industrial, Safety, Agricultural & Marine ropes', href: 'tufropes', tag: 'Brand', icon: 'fa-link' },
      { title: 'Selvanayaki Electricals', sub: 'Authorized KSB Service Center & Spares — Siddhapudur', href: 'selvanayaki-electricals', tag: 'Company', icon: 'fa-screwdriver-wrench' },
      { title: 'Selvanayaki Traders', sub: 'Authorized KSB Pumps Distributor — Bulk B2B Supply', href: 'selvanayaki-traders', tag: 'Company', icon: 'fa-boxes-stacked' },
      { title: 'Sabari Pumps & Systems', sub: 'Authorized Kirloskar Distributor — Coimbatore & Pollachi', href: 'sabari-pumps-systems', tag: 'Company', icon: 'fa-tractor' },
      { title: 'Bharat Pumps & Systems', sub: 'Bharat Bijlee, Trubore & Tufropes Distributor', href: 'bharat-pumps', tag: 'Company', icon: 'fa-industry' },
      { title: 'Coimbatore Head Office', sub: '46, Chinnasamy Naidu Rd, Siddhapudur — 641044', href: 'https://maps.app.goo.gl/rCfxSaP7ziq2GyUZA', tag: 'Branch', icon: 'fa-location-dot', external: true },
      { title: 'Dharapuram Branch', sub: 'Selvanayaki Agency, Anna Nagar — 638656', href: 'https://maps.app.goo.gl/gUfAp7r7i9JsbpQZ8', tag: 'Branch', icon: 'fa-location-dot', external: true },
      { title: 'Pollachi Branch', sub: 'Sabare Pumps & Systems, 179 Raja Mill Rd — 642001', href: 'https://maps.app.goo.gl/pfpWYkWPwXhq5f8z7?g_st=ac', tag: 'Branch', icon: 'fa-location-dot', external: true },
      { title: 'Contact & Inquiry', sub: 'Send a quick inquiry via WhatsApp or call +91 98422 63303', href: 'index#contact', tag: 'Support', icon: 'fa-phone-volume' },
      { title: 'Privacy Policy', sub: 'How Selvanayaki Groups handles and protects data', href: 'privacy-policy', tag: 'Legal', icon: 'fa-shield-halved' },
      { title: 'Terms of Service', sub: 'Warranties, turnaround times & governing law', href: 'terms-of-service', tag: 'Legal', icon: 'fa-file-contract' }
    ]
  };

  const DEFAULT_SITE_CONFIG = {
    version: 1,
    brandColor: '#2563eb',
    defaultTheme: 'system',
    announcement: {
      enabled: false,
      text: 'Authorized KSB, Kirloskar, Bharat Bijlee, Trubore & Tufropes — Visit our Coimbatore, Pollachi & Dharapuram branches!',
      linkText: 'Contact Us',
      linkHref: 'index#contact'
    },
    hero: {
      eyebrow: 'Trusted Across Tamil Nadu Since 1996',
      subtitle: "Coimbatore's authorized dealer and factory-certified service center for KSB Pumps, Kirloskar Pumps, Bharat Bijlee Motors, Trubore Pipes & Tufropes."
    },
    contact: {
      phone: '+91 98422 63303',
      whatsapp: '919842263303',
      email: 'selvanayakiksb@gmail.com'
    },
    customGallery: []
  };

  /* ------------------------------------------------------------------------
     Utility Helpers
     ------------------------------------------------------------------------ */
  const escapeHtml = (str) =>
    String(str ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const deepMerge = (base, override) => {
    const out = { ...base };
    if (!override || typeof override !== 'object') return out;
    for (const key of Object.keys(override)) {
      if (override[key] && typeof override[key] === 'object' && !Array.isArray(override[key]) && base[key]) {
        out[key] = deepMerge(base[key], override[key]);
      } else {
        out[key] = override[key];
      }
    }
    return out;
  };

  const shiftHex = (hex, percent) => {
    const clean = (hex || '#2563eb').replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return '#2563eb';
    const num = parseInt(clean, 16);
    const r = Math.min(255, Math.max(0, Math.round(((num >> 16) & 255) + (percent < 0 ? ((num >> 16) & 255) * percent : (255 - ((num >> 16) & 255)) * percent))));
    const g = Math.min(255, Math.max(0, Math.round(((num >> 8) & 255) + (percent < 0 ? ((num >> 8) & 255) * percent : (255 - ((num >> 8) & 255)) * percent))));
    const b = Math.min(255, Math.max(0, Math.round((num & 255) + (percent < 0 ? (num & 255) * percent : (255 - (num & 255)) * percent))));
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
  };

  const hexToRgba = (hex, alpha) => {
    const clean = (hex || '#2563eb').replace('#', '');
    if (!/^[0-9a-fA-F]{6}$/.test(clean)) return `rgba(37, 99, 235, ${alpha})`;
    const num = parseInt(clean, 16);
    return `rgba(${(num >> 16) & 255}, ${(num >> 8) & 255}, ${num & 255}, ${alpha})`;
  };

  const sha256Hex = async (text) => {
    if (window.crypto?.subtle) {
      const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
      return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
    }
    // Lightweight fallback only if crypto.subtle unavailable (e.g. file://)
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return `fnv-${(h >>> 0).toString(16)}`;
  };

  const utf8ToBase64 = (str) => btoa(unescape(encodeURIComponent(str)));

  /* ------------------------------------------------------------------------
     Utility: Toast Notifications
     ------------------------------------------------------------------------ */
  const Toast = (() => {
    let container;
    const ensureContainer = () => {
      if (!container) {
        container = document.createElement('div');
        container.className = 'toast-container';
        container.setAttribute('role', 'status');
        container.setAttribute('aria-live', 'polite');
        document.body.appendChild(container);
      }
      return container;
    };

    const show = (message, icon = 'fa-circle-check', duration = 3000) => {
      const el = document.createElement('div');
      el.className = 'toast';
      el.innerHTML = `<i class="fa-solid ${icon}" aria-hidden="true"></i><span></span>`;
      el.querySelector('span').textContent = message;
      ensureContainer().appendChild(el);
      window.setTimeout(() => {
        el.classList.add('is-leaving');
        window.setTimeout(() => el.remove(), 250);
      }, duration);
    };

    return { show };
  })();

  /* ------------------------------------------------------------------------
     1. Site Config Engine (loads site-config.json + local overrides)
     ------------------------------------------------------------------------ */
  const SiteConfigEngine = {
    data: deepMerge(DEFAULT_SITE_CONFIG, {}),
    listeners: [],

    onChange(fn) {
      this.listeners.push(fn);
    },

    async init() {
      // Load published site-config.json if served over HTTP(S)
      if (window.location.protocol.startsWith('http')) {
        try {
          const res = await fetch('site-config.json', { cache: 'no-store' });
          if (res.ok) {
            const remote = await res.json();
            this.data = deepMerge(this.data, remote);
          }
        } catch {
          // Safe silent fallback when offline or missing
        }
      }

      // Layer local preview overrides created in Admin Studio
      try {
        const localRaw = localStorage.getItem(CONFIG.configStorageKey);
        if (localRaw) {
          this.data = deepMerge(this.data, JSON.parse(localRaw));
        }
      } catch {
        // Ignore corrupt local override
      }

      this.apply();
    },

    saveLocal(nextData) {
      this.data = deepMerge(DEFAULT_SITE_CONFIG, nextData);
      try {
        localStorage.setItem(CONFIG.configStorageKey, JSON.stringify(this.data));
      } catch (err) {
        Toast.show('Storage full — remove large local images or publish to GitHub.', 'fa-triangle-exclamation', 4000);
        throw err;
      }
      this.apply();
    },

    resetLocal() {
      localStorage.removeItem(CONFIG.configStorageKey);
      this.data = deepMerge(DEFAULT_SITE_CONFIG, {});
      this.apply();
    },

    apply() {
      const cfg = this.data;
      const root = document.documentElement;

      // 1. Brand accent color tokens
      if (cfg.brandColor && /^#[0-9a-fA-F]{6}$/.test(cfg.brandColor)) {
        const base = cfg.brandColor;
        const isDark = root.getAttribute('data-theme') === 'dark';
        root.style.setProperty('--brand-500', shiftHex(base, 0.16));
        root.style.setProperty('--brand-600', base);
        root.style.setProperty('--brand-700', shiftHex(base, -0.14));
        root.style.setProperty('--brand-800', shiftHex(base, -0.26));
        root.style.setProperty('--brand-900', shiftHex(base, -0.4));
        root.style.setProperty('--text-brand', isDark ? shiftHex(base, 0.42) : shiftHex(base, -0.14));
        root.style.setProperty('--border-brand', hexToRgba(base, isDark ? 0.36 : 0.25));
        root.style.setProperty('--bg-brand-soft', hexToRgba(base, isDark ? 0.16 : 0.08));
        root.style.setProperty('--shadow-brand', `0 12px 28px ${hexToRgba(base, 0.28)}`);
      }

      // 2. Announcement Banner
      let bar = document.getElementById('sgAnnouncementBar');
      const dismissed = sessionStorage.getItem('sg-banner-dismissed') === '1';
      if (cfg.announcement?.enabled && cfg.announcement?.text && !dismissed) {
        if (!bar) {
          bar = document.createElement('div');
          bar.id = 'sgAnnouncementBar';
          bar.className = 'announcement-bar';
          bar.setAttribute('role', 'region');
          bar.setAttribute('aria-label', 'Announcement');
          document.body.prepend(bar);
        }
        const linkHtml = cfg.announcement.linkText && cfg.announcement.linkHref
          ? ` <a href="${escapeHtml(cfg.announcement.linkHref)}">${escapeHtml(cfg.announcement.linkText)}</a>`
          : '';
        bar.innerHTML = `<span>${escapeHtml(cfg.announcement.text)}${linkHtml}</span>
          <button type="button" class="announcement-bar__close" aria-label="Dismiss announcement">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>`;
        bar.querySelector('.announcement-bar__close').addEventListener('click', () => {
          sessionStorage.setItem('sg-banner-dismissed', '1');
          bar.remove();
          root.style.setProperty('--banner-h', '0px');
        });
        root.style.setProperty('--banner-h', `${bar.offsetHeight || 36}px`);
      } else {
        bar?.remove();
        root.style.setProperty('--banner-h', '0px');
      }

      // 3. Hero copy (index.html)
      if (cfg.hero?.eyebrow) {
        const el = document.querySelector('#home .hero-inner .badge');
        if (el) el.innerHTML = `<i class="fa-solid fa-award" aria-hidden="true"></i> ${escapeHtml(cfg.hero.eyebrow)}`;
      }
      if (cfg.hero?.subtitle) {
        const el = document.querySelector('#home .hero-subtitle');
        if (el) el.textContent = cfg.hero.subtitle;
      }

      // 4. WhatsApp default
      if (cfg.contact?.whatsapp) {
        CONFIG.whatsappDefault = cfg.contact.whatsapp.replace(/\D/g, '') || CONFIG.whatsappDefault;
      }

      // 5. Notify listeners (e.g., GalleryLightbox to render custom uploaded images)
      this.listeners.forEach((fn) => fn(cfg));
    }
  };

  /* ------------------------------------------------------------------------
     2. Theme Manager (Light / Dark persisted in localStorage)
     ------------------------------------------------------------------------ */
  const ThemeManager = {
    storageKey: 'sg-theme',
    init() {
      const saved = localStorage.getItem(this.storageKey);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initial = saved || (prefersDark ? 'dark' : 'light');
      this.apply(initial, false);

      const actions = document.querySelector('.nav-actions') || document.querySelector('.nav-container');
      if (actions && !document.getElementById('themeToggle')) {
        const btn = document.createElement('button');
        btn.id = 'themeToggle';
        btn.type = 'button';
        btn.className = 'icon-btn';
        btn.setAttribute('aria-label', 'Toggle dark mode');
        btn.innerHTML = `<i class="fa-solid ${initial === 'dark' ? 'fa-sun' : 'fa-moon'}" aria-hidden="true"></i>`;
        btn.addEventListener('click', () => this.toggle());
        const menuToggle = actions.querySelector('.menu-toggle');
        menuToggle ? actions.insertBefore(btn, menuToggle) : actions.appendChild(btn);
      }
    },
    apply(theme, reapplyConfig = true) {
      document.documentElement.setAttribute('data-theme', theme);
      const icon = document.querySelector('#themeToggle i');
      if (icon) icon.className = `fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`;
      if (reapplyConfig) SiteConfigEngine.apply();
    },
    toggle() {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem(this.storageKey, next);
      this.apply(next, true);
      Toast.show(`Switched to ${next} mode`, next === 'dark' ? 'fa-moon' : 'fa-sun', 1600);
    }
  };

  /* ------------------------------------------------------------------------
     3. Navbar Controller (Fixed active state, Dropdowns, Mobile Drawer)
     ------------------------------------------------------------------------ */
  const NavbarController = {
    init() {
      this.navbar = document.querySelector('.navbar');
      this.menuToggle = document.getElementById('mobile-menu');
      this.navMenu = document.getElementById('nav-menu');
      if (!this.navbar) return;

      this.backdrop = document.createElement('div');
      this.backdrop.className = 'nav-backdrop';
      document.body.appendChild(this.backdrop);

      const navContainer = this.navbar.querySelector('.nav-container');
      let actions = this.navbar.querySelector('.nav-actions');
      if (!actions && navContainer) {
        actions = document.createElement('div');
        actions.className = 'nav-actions';
        if (this.menuToggle) {
          navContainer.insertBefore(actions, this.menuToggle);
          actions.appendChild(this.menuToggle);
        } else {
          navContainer.appendChild(actions);
        }
      }

      // Inject Search button
      if (actions && !document.getElementById('cmdOpenBtn')) {
        const searchBtn = document.createElement('button');
        searchBtn.id = 'cmdOpenBtn';
        searchBtn.type = 'button';
        searchBtn.className = 'icon-btn search-trigger-btn';
        searchBtn.setAttribute('aria-label', 'Quick search (Ctrl+K)');
        searchBtn.title = 'Search (Ctrl+K)';
        searchBtn.innerHTML = `<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><span class="nav-btn-label">Search</span>`;
        actions.insertBefore(searchBtn, actions.firstChild);
      }

      // Accessible mobile toggle
      if (this.menuToggle) {
        this.menuToggle.setAttribute('role', 'button');
        this.menuToggle.setAttribute('tabindex', '0');
        this.menuToggle.setAttribute('aria-label', 'Toggle navigation menu');
        this.menuToggle.setAttribute('aria-expanded', 'false');
        this.menuToggle.addEventListener('click', () => this.toggleDrawer());
        this.menuToggle.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.toggleDrawer();
          }
        });
      }

      this.backdrop.addEventListener('click', () => this.closeDrawer());

      // Accessible dropdowns
      this.navbar.querySelectorAll('.dropdown').forEach((dd) => {
        const btn = dd.querySelector('.dropbtn');
        if (!btn) return;
        btn.setAttribute('type', 'button');
        btn.setAttribute('aria-expanded', 'false');
        btn.addEventListener('click', (e) => {
          e.stopPropagation();
          const open = dd.classList.toggle('is-open');
          btn.setAttribute('aria-expanded', String(open));
        });
      });

      document.addEventListener('click', (e) => {
        if (!e.target.closest('.dropdown')) {
          this.navbar.querySelectorAll('.dropdown.is-open').forEach((dd) => {
            dd.classList.remove('is-open');
            dd.querySelector('.dropbtn')?.setAttribute('aria-expanded', 'false');
          });
        }
      });

      this.navMenu?.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => this.closeDrawer());
      });

      // Fixed Active Link detection: skip hash links (#contact) unless hash explicitly matches
      const path = window.location.pathname.split('/').pop().replace(/\.html$/i, '') || 'index';
      const currentHash = window.location.hash;
      this.navMenu?.querySelectorAll('a').forEach((a) => {
        const rawHref = a.getAttribute('href') || '';
        const [rawPage, hash] = rawHref.split('#');
        const page = (rawPage || 'index').replace(/\.html$/i, '');
        if (hash) {
          if (currentHash === `#${hash}` && page.toLowerCase() === path.toLowerCase()) {
            a.classList.add('is-active');
          }
          return;
        }
        if (page && page.toLowerCase() === path.toLowerCase()) {
          a.classList.add('is-active');
          a.setAttribute('aria-current', 'page');
        }
      });

      const onScroll = () => this.navbar.classList.toggle('scrolled', window.scrollY > 36);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    },

    toggleDrawer() {
      const open = this.navMenu?.classList.toggle('active');
      this.backdrop?.classList.toggle('is-visible', Boolean(open));
      document.body.style.overflow = open ? 'hidden' : '';
      this.menuToggle?.setAttribute('aria-expanded', String(Boolean(open)));
      const icon = this.menuToggle?.querySelector('i');
      if (icon) icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    },

    closeDrawer() {
      this.navMenu?.classList.remove('active');
      this.backdrop?.classList.remove('is-visible');
      document.body.style.overflow = '';
      this.menuToggle?.setAttribute('aria-expanded', 'false');
      const icon = this.menuToggle?.querySelector('i');
      if (icon) icon.className = 'fa-solid fa-bars';
    }
  };

  /* ------------------------------------------------------------------------
     4. Scroll Progress Bar & Floating Action Buttons
     ------------------------------------------------------------------------ */
  const ScrollWidgets = {
    init() {
      const progress = document.createElement('div');
      progress.className = 'scroll-progress';
      progress.setAttribute('aria-hidden', 'true');
      const bar = document.createElement('div');
      bar.className = 'scroll-progress__bar';
      progress.appendChild(bar);
      document.body.appendChild(progress);

      const stack = document.createElement('div');
      stack.className = 'fab-stack';
      stack.innerHTML = `
        <button type="button" class="scroll-top-btn" aria-label="Scroll back to top">
          <svg viewBox="0 0 48 48" aria-hidden="true">
            <circle class="ring-bg" cx="24" cy="24" r="20"></circle>
            <circle class="ring-progress" cx="24" cy="24" r="20"></circle>
          </svg>
          <i class="fa-solid fa-arrow-up" aria-hidden="true"></i>
        </button>
        <a href="https://wa.me/${CONFIG.whatsappDefault}?text=${encodeURIComponent('Hi Selvanayaki Groups, I would like to inquire about your products/services.')}"
           target="_blank" rel="noopener noreferrer" class="fab-whatsapp" aria-label="Chat on WhatsApp">
          <i class="fab fa-whatsapp" aria-hidden="true"></i>
        </a>
      `;
      document.body.appendChild(stack);

      const topBtn = stack.querySelector('.scroll-top-btn');
      const ring = stack.querySelector('.ring-progress');
      const circumference = 2 * Math.PI * 20;
      ring.style.strokeDasharray = String(circumference);

      topBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

      const update = () => {
        const scrollTop = window.scrollY;
        const max = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
        const pct = Math.min(Math.max(scrollTop / max, 0), 1);
        bar.style.width = `${pct * 100}%`;
        ring.style.strokeDashoffset = String(circumference * (1 - pct));
        topBtn.classList.toggle('is-visible', scrollTop > 320);
      };

      window.addEventListener('scroll', update, { passive: true });
      window.addEventListener('resize', update, { passive: true });
      update();
    }
  };

  /* ------------------------------------------------------------------------
     5. Scroll Reveal Engine
     ------------------------------------------------------------------------ */
  const ScrollReveal = {
    init() {
      const targets = document.querySelectorAll('[data-reveal]');
      if (!targets.length) return;
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reduced || !('IntersectionObserver' in window)) {
        targets.forEach((el) => el.classList.add('is-visible'));
        return;
      }
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
      );
      targets.forEach((el) => io.observe(el));
    }
  };

  /* ------------------------------------------------------------------------
     6. Smooth Ease-Out Counter Animator
     ------------------------------------------------------------------------ */
  const CounterAnimator = {
    init() {
      const wrappers = document.querySelectorAll('.achievements-wrapper');
      if (!wrappers.length) return;
      const animateOne = (el) => {
        const target = Number(el.getAttribute('data-target')) || 0;
        const duration = target > 1500 ? 1500 : 1200;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(target * eased));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.querySelectorAll('.counter').forEach(animateOne);
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.28 }
      );
      wrappers.forEach((w) => io.observe(w));
    }
  };

  /* ------------------------------------------------------------------------
     7. Sector Tabs & Swipeable Carousel
     ------------------------------------------------------------------------ */
  const SectorSlider = {
    init() {
      const track = document.getElementById('sectorTrack');
      const prevBtn = document.getElementById('prevSector');
      const nextBtn = document.getElementById('nextSector');
      if (!track || !prevBtn || !nextBtn) return;

      const slides = Array.from(track.children);
      const wrapper = track.closest('.sector-slider-wrapper');
      const tabs = Array.from(document.querySelectorAll('.sector-tab'));
      let index = 0;
      let timer = null;
      let touchStartX = 0;

      const dotsWrap = document.createElement('div');
      dotsWrap.className = 'slider-dots';
      const dots = slides.map((_, i) => {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'slider-dot';
        dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
        dot.addEventListener('click', () => { go(i); restart(); });
        dotsWrap.appendChild(dot);
        return dot;
      });
      wrapper?.after(dotsWrap);

      const syncUI = () => {
        track.style.transform = `translateX(-${index * 100}%)`;
        dots.forEach((d, i) => d.classList.toggle('is-active', i === index));
        tabs.forEach((t, i) => {
          const active = i === index;
          t.classList.toggle('is-active', active);
          t.setAttribute('aria-selected', String(active));
        });
      };

      const go = (next) => { index = (next + slides.length) % slides.length; syncUI(); };
      const stop = () => { if (timer) clearInterval(timer); timer = null; };
      const start = () => { stop(); timer = setInterval(() => go(index + 1), 5500); };
      const restart = () => { stop(); start(); };

      prevBtn.addEventListener('click', () => { go(index - 1); restart(); });
      nextBtn.addEventListener('click', () => { go(index + 1); restart(); });
      tabs.forEach((tab, i) => tab.addEventListener('click', () => { go(i); restart(); }));

      track.addEventListener('touchstart', (e) => { touchStartX = e.changedTouches[0].clientX; stop(); }, { passive: true });
      track.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - touchStartX;
        if (Math.abs(dx) > 48) go(dx < 0 ? index + 1 : index - 1);
        start();
      }, { passive: true });

      wrapper?.addEventListener('mouseenter', stop);
      wrapper?.addEventListener('mouseleave', start);
      document.addEventListener('visibilitychange', () => (document.hidden ? stop() : start()));
      syncUI();
      start();
    }
  };

  /* ------------------------------------------------------------------------
     8. Product Catalog Controller
     ------------------------------------------------------------------------ */
  const CatalogController = {
    init() {
      const grid = document.querySelector('.catalog-grid');
      if (!grid) return;

      const cards = Array.from(grid.querySelectorAll('.catalog-card'));
      const searchInput = document.getElementById('catalogSearch');
      const countEl = document.getElementById('catalogCount');
      const pageBrand = document.querySelector('.page-header h1')?.textContent.trim() || 'Selvanayaki Groups';

      const modal = document.createElement('div');
      modal.className = 'sg-modal';
      modal.id = 'quickViewModal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="sg-modal__dialog">
          <button type="button" class="sg-modal__close" aria-label="Close product details">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
          <div class="qv-grid">
            <img class="qv-img" src="" alt="">
            <div class="qv-body">
              <span class="primary-use"></span>
              <h3></h3>
              <p class="qv-desc"></p>
              <div class="qv-actions">
                <a class="whatsapp-btn btn-sm qv-wa" href="#" target="_blank" rel="noopener noreferrer">
                  <i class="fab fa-whatsapp" aria-hidden="true"></i> Get Quote on WhatsApp
                </a>
                <a class="btn btn-secondary btn-sm" href="tel:+919842263303">
                  <i class="fa-solid fa-phone" aria-hidden="true"></i> Call Sales
                </a>
              </div>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const closeModal = () => { modal.classList.remove('is-open'); document.body.style.overflow = ''; };
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('.sg-modal__close')) closeModal();
      });

      const openQuickView = (card) => {
        const img = card.querySelector('img');
        const title = card.querySelector('h3')?.textContent.trim() || 'Product';
        const use = card.querySelector('.primary-use')?.textContent.trim() || 'Authorized Genuine Supply';
        const desc = Array.from(card.querySelectorAll('.catalog-content p:not(.primary-use)')).map((p) => p.textContent.trim()).join(' ');
        const msg = `Hi ${pageBrand}, I would like pricing and availability for: ${title}.`;
        modal.querySelector('.qv-img').src = img?.getAttribute('src') || '';
        modal.querySelector('.qv-img').alt = img?.alt || title;
        modal.querySelector('.primary-use').textContent = use;
        modal.querySelector('h3').textContent = title;
        modal.querySelector('.qv-desc').textContent = desc;
        modal.querySelector('.qv-wa').href = `https://wa.me/${CONFIG.whatsappDefault}?text=${encodeURIComponent(msg)}`;
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      };

      cards.forEach((card) => {
        const content = card.querySelector('.catalog-content');
        const title = card.querySelector('h3')?.textContent.trim() || 'Product';
        if (content && !content.querySelector('.catalog-actions')) {
          const actions = document.createElement('div');
          actions.className = 'catalog-actions';
          const qvBtn = document.createElement('button');
          qvBtn.type = 'button';
          qvBtn.className = 'btn btn-secondary btn-sm';
          qvBtn.innerHTML = `<i class="fa-regular fa-eye" aria-hidden="true"></i> Quick View`;
          qvBtn.addEventListener('click', () => openQuickView(card));

          const waBtn = document.createElement('a');
          waBtn.className = 'whatsapp-btn btn-sm';
          waBtn.target = '_blank';
          waBtn.rel = 'noopener noreferrer';
          waBtn.href = `https://wa.me/${CONFIG.whatsappDefault}?text=${encodeURIComponent(`Hi, I'm interested in ${title} from ${pageBrand}.`)}`;
          waBtn.innerHTML = `<i class="fab fa-whatsapp" aria-hidden="true"></i> Inquire`;

          actions.append(qvBtn, waBtn);
          content.appendChild(actions);
        }
      });

      const applyFilter = () => {
        const q = (searchInput?.value || '').trim().toLowerCase();
        let shown = 0;
        cards.forEach((card) => {
          const match = !q || card.textContent.toLowerCase().includes(q);
          card.classList.toggle('is-hidden', !match);
          if (match) shown++;
        });
        if (countEl) countEl.textContent = `Showing ${shown} of ${cards.length} products`;
      };

      searchInput?.addEventListener('input', applyFilter);
      applyFilter();
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
      });
    }
  };

  /* ------------------------------------------------------------------------
     9. Gallery Filter, Custom Images Renderer & Lightbox
     ------------------------------------------------------------------------ */
  const GalleryLightbox = {
    grid: null,
    lb: null,
    items: [],
    visibleItems: [],
    current: 0,
    activeFilter: 'all',

    init() {
      this.grid = document.querySelector('.gallery-grid');
      if (!this.grid) return;

      const chips = Array.from(document.querySelectorAll('.filter-chip'));
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          this.activeFilter = chip.dataset.filter || 'all';
          chips.forEach((c) => {
            const active = c === chip;
            c.classList.toggle('is-active', active);
            c.setAttribute('aria-pressed', String(active));
          });
          this.refreshFilter();
        });
      });

      this.lb = document.createElement('div');
      this.lb.className = 'sg-modal';
      this.lb.id = 'galleryLightbox';
      this.lb.setAttribute('role', 'dialog');
      this.lb.setAttribute('aria-modal', 'true');
      this.lb.innerHTML = `
        <button type="button" class="sg-modal__close" style="position:fixed;top:18px;right:18px;" aria-label="Close viewer">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        <button type="button" class="lb-nav lb-prev" aria-label="Previous image">
          <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
        </button>
        <div class="lb-dialog">
          <div class="lb-stage"><img src="" alt=""></div>
          <div class="lb-caption"><span class="lb-title"></span><span class="lb-counter"></span></div>
        </div>
        <button type="button" class="lb-nav lb-next" aria-label="Next image">
          <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
      `;
      document.body.appendChild(this.lb);

      const lbImg = this.lb.querySelector('.lb-stage img');
      lbImg.addEventListener('click', () => lbImg.classList.toggle('is-zoomed'));
      this.lb.querySelector('.sg-modal__close').addEventListener('click', () => this.close());
      this.lb.querySelector('.lb-prev').addEventListener('click', () => this.step(-1));
      this.lb.querySelector('.lb-next').addEventListener('click', () => this.step(1));
      this.lb.addEventListener('click', (e) => { if (e.target === this.lb) this.close(); });

      let startX = 0;
      this.lb.addEventListener('touchstart', (e) => { startX = e.changedTouches[0].clientX; }, { passive: true });
      this.lb.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) this.step(dx < 0 ? 1 : -1);
      }, { passive: true });

      document.addEventListener('keydown', (e) => {
        if (!this.lb.classList.contains('is-open')) return;
        if (e.key === 'Escape') this.close();
        if (e.key === 'ArrowRight') this.step(1);
        if (e.key === 'ArrowLeft') this.step(-1);
      });

      this.syncCustomImages(SiteConfigEngine.data);
      SiteConfigEngine.onChange((cfg) => this.syncCustomImages(cfg));
    },

    bindItem(item) {
      if (item.dataset.lbBound === '1') return;
      item.dataset.lbBound = '1';
      item.setAttribute('tabindex', '0');
      item.setAttribute('role', 'button');
      const activate = () => {
        const idx = this.visibleItems.indexOf(item);
        if (idx >= 0) this.open(idx);
      };
      item.addEventListener('click', (e) => { e.preventDefault(); activate(); });
      item.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
      });
    },

    syncCustomImages(cfg) {
      if (!this.grid) return;
      this.grid.querySelectorAll('.gallery-item[data-custom="1"]').forEach((el) => el.remove());

      const list = Array.isArray(cfg?.customGallery) ? cfg.customGallery : [];
      list.forEach((imgObj) => {
        const cat = imgObj.category || 'brands';
        const cap = imgObj.caption || 'Custom Photo';
        const el = document.createElement('div');
        el.className = 'gallery-item';
        el.dataset.custom = '1';
        el.dataset.category = cat;
        el.dataset.caption = cap;
        el.dataset.full = imgObj.src;
        el.innerHTML = `
          <img src="${escapeHtml(imgObj.src)}" alt="${escapeHtml(cap)}" loading="lazy" decoding="async" />
          <div class="gallery-overlay"><small>${escapeHtml(cat)}</small><span>${escapeHtml(cap)}</span></div>
        `;
        this.grid.prepend(el);
      });

      this.items = Array.from(this.grid.querySelectorAll('.gallery-item'));
      this.items.forEach((it) => this.bindItem(it));
      const allChip = document.querySelector('.filter-chip[data-filter="all"]');
      if (allChip) allChip.textContent = `All Photos (${this.items.length})`;
      this.refreshFilter();
    },

    refreshFilter() {
      this.visibleItems = [];
      this.items.forEach((item) => {
        const match = this.activeFilter === 'all' || (item.dataset.category || '') === this.activeFilter;
        item.classList.toggle('is-hidden', !match);
        if (match) this.visibleItems.push(item);
      });
    },

    render() {
      const item = this.visibleItems[this.current];
      if (!item) return;
      const img = item.querySelector('img');
      const lbImg = this.lb.querySelector('.lb-stage img');
      lbImg.classList.remove('is-zoomed');
      lbImg.src = item.dataset.full || img?.getAttribute('src') || '';
      lbImg.alt = img?.alt || 'Gallery image';
      this.lb.querySelector('.lb-title').textContent = item.dataset.caption || img?.alt || 'Selvanayaki Groups';
      this.lb.querySelector('.lb-counter').textContent = `${this.current + 1} / ${this.visibleItems.length}`;
    },

    open(idx) { this.current = idx; this.render(); this.lb.classList.add('is-open'); document.body.style.overflow = 'hidden'; },
    close() { this.lb.classList.remove('is-open'); document.body.style.overflow = ''; this.lb.querySelector('.lb-stage img').classList.remove('is-zoomed'); },
    step(delta) { if (!this.visibleItems.length) return; this.current = (this.current + delta + this.visibleItems.length) % this.visibleItems.length; this.render(); }
  };

  /* ------------------------------------------------------------------------
     10. Interactive WhatsApp Inquiry Form
     ------------------------------------------------------------------------ */
  const InquiryForm = {
    init() {
      document.querySelectorAll('.inquiry-form').forEach((form) => {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          const name = form.querySelector('[name="name"]')?.value.trim() || '';
          const phone = form.querySelector('[name="phone"]')?.value.trim() || '';
          const category = form.querySelector('[name="category"]')?.value || 'General Inquiry';
          const message = form.querySelector('[name="message"]')?.value.trim() || '';
          const targetWa = form.dataset.whatsapp || CONFIG.whatsappDefault;
          if (!name) {
            Toast.show('Please enter your name.', 'fa-circle-exclamation');
            form.querySelector('[name="name"]')?.focus();
            return;
          }
          const lines = [
            'Hello Selvanayaki Groups!',
            `Name: ${name}`,
            phone ? `Phone: ${phone}` : '',
            `Requirement: ${category}`,
            message ? `Details: ${message}` : ''
          ].filter(Boolean);
          window.open(`https://wa.me/${targetWa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener,noreferrer');
          Toast.show('Opening WhatsApp with your inquiry!');
          form.reset();
        });
      });
    }
  };

  /* ------------------------------------------------------------------------
     11. Global Command Palette (Ctrl+K)
     ------------------------------------------------------------------------ */
  const CommandPalette = {
    init() {
      const modal = document.createElement('div');
      modal.className = 'sg-modal';
      modal.id = 'cmdPalette';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.innerHTML = `
        <div class="sg-modal__dialog">
          <button type="button" class="sg-modal__close" aria-label="Close search"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
          <div class="cmd-input-wrap">
            <i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i>
            <input type="search" class="cmd-input" placeholder="Search brands, pumps, motors, branches..." autocomplete="off">
          </div>
          <div class="cmd-results"></div>
          <div class="cmd-footer">
            <span><kbd>↑</kbd> <kbd>↓</kbd> navigate · <kbd>Enter</kbd> open</span>
            <span><kbd>Esc</kbd> close</span>
          </div>
        </div>
      `;
      document.body.appendChild(modal);

      const input = modal.querySelector('.cmd-input');
      const results = modal.querySelector('.cmd-results');
      let filtered = [...CONFIG.searchIndex];
      let selected = 0;

      const render = () => {
        if (!filtered.length) {
          results.innerHTML = `<div class="cmd-empty">No matching results found. Try "KSB", "Kirloskar", or "Pollachi".</div>`;
          return;
        }
        results.innerHTML = filtered.map((item, i) => `
          <a href="${item.href}" class="cmd-item ${i === selected ? 'is-selected' : ''}" ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
            <div class="cmd-item__left">
              <div class="cmd-item__icon"><i class="fa-solid ${item.icon}" aria-hidden="true"></i></div>
              <div><div class="cmd-item__title">${item.title}</div><div class="cmd-item__sub">${item.sub}</div></div>
            </div>
            <span class="cmd-item__tag">${item.tag}</span>
          </a>`).join('');
      };

      const open = () => {
        modal.classList.add('is-open');
        document.body.style.overflow = 'hidden';
        input.value = '';
        filtered = [...CONFIG.searchIndex];
        selected = 0;
        render();
        setTimeout(() => input.focus(), 40);
      };
      const close = () => { modal.classList.remove('is-open'); document.body.style.overflow = ''; };

      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        filtered = CONFIG.searchIndex.filter((i) => !q || `${i.title} ${i.sub} ${i.tag}`.toLowerCase().includes(q));
        selected = 0;
        render();
      });
      input.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowDown' && filtered.length) {
          e.preventDefault();
          selected = (selected + 1) % filtered.length;
          render();
          results.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'ArrowUp' && filtered.length) {
          e.preventDefault();
          selected = (selected - 1 + filtered.length) % filtered.length;
          render();
          results.querySelector('.is-selected')?.scrollIntoView({ block: 'nearest' });
        } else if (e.key === 'Enter' && filtered[selected]) {
          e.preventDefault();
          const item = filtered[selected];
          close();
          item.external ? window.open(item.href, '_blank', 'noopener,noreferrer') : (window.location.href = item.href);
        }
      });

      document.getElementById('cmdOpenBtn')?.addEventListener('click', open);
      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('.sg-modal__close')) close();
      });
      document.addEventListener('keydown', (e) => {
        if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
          e.preventDefault();
          modal.classList.contains('is-open') ? close() : open();
        } else if (e.key === 'Escape' && modal.classList.contains('is-open')) {
          close();
        }
      });
    }
  };

  /* ------------------------------------------------------------------------
     12. ADMIN LOGIN & SITE CUSTOMIZER STUDIO (Future-Ready Static CMS)
     ------------------------------------------------------------------------ */
  const AdminStudio = {
    loginBtn: null,
    loginModal: null,
    drawer: null,
    pendingImageData: null,

    isAuthed() { return sessionStorage.getItem(CONFIG.sessionAuthKey) === '1'; },
    getGhToken() { return sessionStorage.getItem(CONFIG.ghTokenKey) || ''; },

    init() {
      const actions = document.querySelector('.nav-actions');
      if (!actions) return;

      // 1. Inject Login / Admin button in navbar
      this.loginBtn = document.createElement('button');
      this.loginBtn.id = 'adminLoginBtn';
      this.loginBtn.type = 'button';
      this.loginBtn.className = 'icon-btn admin-login-btn';
      this.loginBtn.setAttribute('aria-label', 'Admin Login & Site Customizer');
      this.loginBtn.title = 'Admin Login / Customize Site';
      this.updateLoginButton();
      this.loginBtn.addEventListener('click', () => (this.isAuthed() ? this.openDrawer() : this.openLogin()));

      const menuToggle = actions.querySelector('.menu-toggle');
      menuToggle ? actions.insertBefore(this.loginBtn, menuToggle) : actions.appendChild(this.loginBtn);

      this.buildLoginModal();
      this.buildStudioDrawer();
    },

    updateLoginButton() {
      if (!this.loginBtn) return;
      const authed = this.isAuthed();
      this.loginBtn.classList.toggle('is-authed', authed);
      this.loginBtn.innerHTML = authed
        ? `<i class="fa-solid fa-sliders" aria-hidden="true"></i><span class="nav-btn-label">Customize</span>`
        : `<i class="fa-solid fa-user-shield" aria-hidden="true"></i><span class="nav-btn-label">Login</span>`;
    },

    buildLoginModal() {
      const hasPass = Boolean(localStorage.getItem(CONFIG.passHashKey));
      this.loginModal = document.createElement('div');
      this.loginModal.className = 'sg-modal';
      this.loginModal.id = 'adminLoginModal';
      this.loginModal.setAttribute('role', 'dialog');
      this.loginModal.setAttribute('aria-modal', 'true');
      this.loginModal.innerHTML = `
        <div class="sg-modal__dialog" style="max-width:480px;">
          <button type="button" class="sg-modal__close" aria-label="Close login"><i class="fa-solid fa-xmark" aria-hidden="true"></i></button>
          <div class="admin-modal__body">
            <div class="admin-modal__header">
              <div class="admin-modal__icon"><i class="fa-solid fa-user-shield" aria-hidden="true"></i></div>
              <div>
                <h3>Site Studio Login</h3>
                <p>Add images, change colors &amp; customize your website</p>
              </div>
            </div>

            <div class="admin-tabs" role="tablist">
              <button type="button" class="admin-tab is-active" data-mode="local">Local Preview</button>
              <button type="button" class="admin-tab" data-mode="github">GitHub Live Publish</button>
            </div>

            <form class="admin-form" id="localLoginForm">
              <div class="form-field">
                <label for="adminLocalPass">${hasPass ? 'Enter your Admin Passcode' : 'Create your Local Admin Passcode (first-time setup)'}</label>
                <input id="adminLocalPass" type="password" placeholder="Min. 4 characters" minlength="4" required autocomplete="current-password" />
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%;">
                <i class="fa-solid fa-right-to-bracket" aria-hidden="true"></i> ${hasPass ? 'Sign In' : 'Set Passcode & Sign In'}
              </button>
              <p class="admin-note">
                <strong>Local Preview Mode:</strong> Changes save securely in your browser so you can upload images, test colors, and export <code>site-config.json</code> anytime.
              </p>
            </form>

            <form class="admin-form" id="githubLoginForm" style="display:none;">
              <div class="form-field">
                <label for="adminGhToken">GitHub Fine-Grained Token (PAT)</label>
                <input id="adminGhToken" type="password" placeholder="github_pat_..." required autocomplete="off" />
              </div>
              <button type="submit" class="btn btn-primary" style="width:100%;">
                <i class="fa-brands fa-github" aria-hidden="true"></i> Connect &amp; Sign In
              </button>
              <p class="admin-note">
                <strong>Live Publish Mode:</strong> Token stays only in this tab’s <code>sessionStorage</code> (never uploaded anywhere except <code>api.github.com</code>). Lets you upload images and publish <code>site-config.json</code> directly to <code>${CONFIG.repoOwner}/${CONFIG.repoName}</code>.
              </p>
            </form>
          </div>
        </div>
      `;
      document.body.appendChild(this.loginModal);

      this.loginModal.addEventListener('click', (e) => {
        if (e.target === this.loginModal || e.target.closest('.sg-modal__close')) this.closeLogin();
      });

      const localForm = this.loginModal.querySelector('#localLoginForm');
      const ghForm = this.loginModal.querySelector('#githubLoginForm');
      this.loginModal.querySelectorAll('.admin-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          this.loginModal.querySelectorAll('.admin-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
          const isGh = tab.dataset.mode === 'github';
          localForm.style.display = isGh ? 'none' : 'flex';
          ghForm.style.display = isGh ? 'flex' : 'none';
        });
      });

      // Local passcode sign-in
      localForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const pass = localForm.querySelector('#adminLocalPass').value.trim();
        if (pass.length < 4) return;
        const hash = await sha256Hex(pass);
        const savedHash = localStorage.getItem(CONFIG.passHashKey);
        if (!savedHash) {
          localStorage.setItem(CONFIG.passHashKey, hash);
          Toast.show('Passcode created! Welcome to Site Studio.');
        } else if (savedHash !== hash) {
          Toast.show('Incorrect passcode. Please try again.', 'fa-circle-exclamation');
          return;
        }
        sessionStorage.setItem(CONFIG.sessionAuthKey, '1');
        sessionStorage.removeItem(CONFIG.ghTokenKey);
        this.updateLoginButton();
        this.closeLogin();
        this.openDrawer();
      });

      // GitHub token sign-in (verifies repo push access)
      ghForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const token = ghForm.querySelector('#adminGhToken').value.trim();
        if (!token) return;
        try {
          const res = await fetch(`https://api.github.com/repos/${CONFIG.repoOwner}/${CONFIG.repoName}`, {
            headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' }
          });
          if (!res.ok) throw new Error('Invalid token or missing repository access');
          const repoInfo = await res.json();
          if (!repoInfo.permissions?.push) throw new Error('Token needs Contents write permission');
          sessionStorage.setItem(CONFIG.sessionAuthKey, '1');
          sessionStorage.setItem(CONFIG.ghTokenKey, token);
          this.updateLoginButton();
          this.closeLogin();
          this.openDrawer();
          Toast.show('Connected to GitHub! Live publishing enabled.');
        } catch (err) {
          Toast.show(err.message || 'GitHub sign-in failed.', 'fa-circle-exclamation', 4000);
        }
      });
    },

    openLogin() {
      this.loginModal.classList.add('is-open');
      document.body.style.overflow = 'hidden';
      setTimeout(() => this.loginModal.querySelector('#adminLocalPass')?.focus(), 50);
    },

    closeLogin() {
      this.loginModal.classList.remove('is-open');
      document.body.style.overflow = '';
    },

    buildStudioDrawer() {
      const presets = ['#2563eb', '#0891b2', '#059669', '#4f46e5', '#d97706', '#dc2626'];
      this.drawer = document.createElement('aside');
      this.drawer.className = 'studio-drawer';
      this.drawer.setAttribute('aria-label', 'Site Customizer Studio');
      this.drawer.innerHTML = `
        <div class="studio-header">
          <div>
            <h3><i class="fa-solid fa-sliders" aria-hidden="true"></i> Site Studio</h3>
            <span class="studio-status" id="studioStatus">Local Preview Mode</span>
          </div>
          <button type="button" class="sg-modal__close" style="position:static;" id="studioCloseBtn" aria-label="Close Studio">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
        </div>

        <div class="studio-body">
          <div class="admin-tabs" role="tablist">
            <button type="button" class="admin-tab is-active" data-pane="brand">Customize</button>
            <button type="button" class="admin-tab" data-pane="images">Add Images</button>
            <button type="button" class="admin-tab" data-pane="publish">Export / Live</button>
          </div>

          <!-- Pane 1: Customize -->
          <div class="studio-pane is-active" data-pane="brand">
            <div class="form-field">
              <label>Brand Accent Color</label>
              <div class="swatch-row">
                ${presets.map((c) => `<button type="button" class="swatch-btn" data-color="${c}" style="background:${c};" aria-label="Color ${c}"></button>`).join('')}
                <input type="color" id="studioColorPicker" value="#2563eb" aria-label="Custom color picker" style="width:36px;height:34px;border:none;background:none;cursor:pointer;" />
              </div>
            </div>

            <div class="studio-toggle-row">
              <span>Show Top Announcement Banner</span>
              <input type="checkbox" id="studioBannerEnabled" />
            </div>

            <div class="form-field">
              <label for="studioBannerText">Announcement Message</label>
              <input id="studioBannerText" type="text" placeholder="Special offer or branch update..." />
            </div>

            <div class="form-field">
              <label for="studioHeroEyebrow">Hero Badge Text</label>
              <input id="studioHeroEyebrow" type="text" />
            </div>

            <div class="form-field">
              <label for="studioHeroSubtitle">Hero Subtitle</label>
              <textarea id="studioHeroSubtitle"></textarea>
            </div>

            <div class="form-row">
              <div class="form-field">
                <label for="studioWa">WhatsApp Number</label>
                <input id="studioWa" type="tel" placeholder="919842263303" />
              </div>
              <div class="form-field">
                <label for="studioEmail">Contact Email</label>
                <input id="studioEmail" type="email" />
              </div>
            </div>

            <button type="button" class="btn btn-primary" id="studioApplyBrand">
              <i class="fa-solid fa-check" aria-hidden="true"></i> Save &amp; Preview Changes
            </button>
          </div>

          <!-- Pane 2: Add Images -->
          <div class="studio-pane" data-pane="images">
            <div class="upload-zone" id="studioUploadZone">
              <i class="fa-solid fa-cloud-arrow-up" aria-hidden="true"></i>
              <p><strong>Click to choose</strong> or drag &amp; drop an image (JPG, PNG, WebP)</p>
              <input type="file" id="studioFileInput" accept="image/*" hidden />
              <img id="studioUploadPreview" class="upload-preview" alt="Preview" style="display:none;" />
            </div>

            <div class="form-field">
              <label for="studioImgCaption">Image Caption</label>
              <input id="studioImgCaption" type="text" placeholder="e.g., KSB 10HP Installation in Pollachi" />
            </div>

            <div class="form-field">
              <label for="studioImgCategory">Gallery Category</label>
              <select id="studioImgCategory">
                <option value="installations">Installations</option>
                <option value="pumps">Pumps &amp; Valves</option>
                <option value="service">Service &amp; Repair</option>
                <option value="brands">Showroom &amp; Brands</option>
              </select>
            </div>

            <button type="button" class="btn btn-primary" id="studioAddImageBtn">
              <i class="fa-solid fa-plus" aria-hidden="true"></i> Add Image to Gallery
            </button>

            <div class="form-field">
              <label>Added Custom Images</label>
              <div class="custom-img-list" id="studioImgList"></div>
            </div>
          </div>

          <!-- Pane 3: Export / Live Publish -->
          <div class="studio-pane" data-pane="publish">
            <p class="admin-note" style="margin-top:0;">
              Your website reads <code>site-config.json</code> automatically — making future upgrades easy (either right here, directly on GitHub, or by connecting a backend later).
            </p>
            <button type="button" class="btn btn-primary" id="studioPublishGhBtn" style="display:none;">
              <i class="fa-brands fa-github" aria-hidden="true"></i> Publish Live to GitHub
            </button>
            <button type="button" class="btn btn-secondary" id="studioExportBtn">
              <i class="fa-solid fa-download" aria-hidden="true"></i> Download site-config.json
            </button>
            <button type="button" class="btn btn-danger" id="studioResetBtn">
              <i class="fa-solid fa-rotate-left" aria-hidden="true"></i> Reset Local Overrides
            </button>
          </div>
        </div>

        <div class="studio-footer">
          <button type="button" class="btn btn-secondary btn-sm" id="studioLogoutBtn">
            <i class="fa-solid fa-right-from-bracket" aria-hidden="true"></i> Sign Out
          </button>
        </div>
      `;
      document.body.appendChild(this.drawer);

      // Drawer close & tabs
      this.drawer.querySelector('#studioCloseBtn').addEventListener('click', () => this.closeDrawer());
      this.drawer.querySelectorAll('.admin-tab').forEach((tab) => {
        tab.addEventListener('click', () => {
          const target = tab.dataset.pane;
          this.drawer.querySelectorAll('.admin-tab').forEach((t) => t.classList.toggle('is-active', t === tab));
          this.drawer.querySelectorAll('.studio-pane').forEach((p) => p.classList.toggle('is-active', p.dataset.pane === target));
        });
      });

      // Swatches
      const picker = this.drawer.querySelector('#studioColorPicker');
      this.drawer.querySelectorAll('.swatch-btn').forEach((sw) => {
        sw.addEventListener('click', () => {
          picker.value = sw.dataset.color;
          this.drawer.querySelectorAll('.swatch-btn').forEach((b) => b.classList.toggle('is-active', b === sw));
        });
      });

      // Save brand customization
      this.drawer.querySelector('#studioApplyBrand').addEventListener('click', () => {
        const next = deepMerge(SiteConfigEngine.data, {
          brandColor: picker.value,
          announcement: {
            enabled: this.drawer.querySelector('#studioBannerEnabled').checked,
            text: this.drawer.querySelector('#studioBannerText').value.trim()
          },
          hero: {
            eyebrow: this.drawer.querySelector('#studioHeroEyebrow').value.trim(),
            subtitle: this.drawer.querySelector('#studioHeroSubtitle').value.trim()
          },
          contact: {
            whatsapp: this.drawer.querySelector('#studioWa').value.trim(),
            email: this.drawer.querySelector('#studioEmail').value.trim()
          }
        });
        sessionStorage.removeItem('sg-banner-dismissed');
        SiteConfigEngine.saveLocal(next);
        Toast.show('Customization saved & applied live!');
      });

      // Upload zone
      const zone = this.drawer.querySelector('#studioUploadZone');
      const fileInput = this.drawer.querySelector('#studioFileInput');
      const preview = this.drawer.querySelector('#studioUploadPreview');
      const handleFile = (file) => {
        if (!file || !file.type.startsWith('image/')) {
          Toast.show('Please select a valid image file.', 'fa-circle-exclamation');
          return;
        }
        const reader = new FileReader();
        reader.onload = (ev) => {
          // Client-side resize to keep image fast & lightweight (max 1200px wide, JPEG 82%)
          const img = new Image();
          img.onload = () => {
            const maxW = 1200;
            const scale = img.width > maxW ? maxW / img.width : 1;
            const canvas = document.createElement('canvas');
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
            this.pendingImageData = canvas.toDataURL('image/jpeg', 0.82);
            preview.src = this.pendingImageData;
            preview.style.display = 'block';
          };
          img.src = ev.target.result;
        };
        reader.readAsDataURL(file);
      };

      zone.addEventListener('click', () => fileInput.click());
      fileInput.addEventListener('change', (e) => handleFile(e.target.files?.[0]));
      zone.addEventListener('dragover', (e) => { e.preventDefault(); zone.classList.add('is-dragover'); });
      zone.addEventListener('dragleave', () => zone.classList.remove('is-dragover'));
      zone.addEventListener('drop', (e) => {
        e.preventDefault();
        zone.classList.remove('is-dragover');
        handleFile(e.dataTransfer.files?.[0]);
      });

      // Add Image (uploads straight to GitHub if PAT connected, otherwise localStorage)
      this.drawer.querySelector('#studioAddImageBtn').addEventListener('click', async () => {
        if (!this.pendingImageData) {
          Toast.show('Choose an image first.', 'fa-circle-exclamation');
          return;
        }
        const caption = this.drawer.querySelector('#studioImgCaption').value.trim() || 'Selvanayaki Groups Photo';
        const category = this.drawer.querySelector('#studioImgCategory').value;
        let imgSrc = this.pendingImageData;

        const token = this.getGhToken();
        if (token) {
          const filename = `gallery-uploads/img-${Date.now()}.jpg`;
          const b64 = this.pendingImageData.split(',')[1];
          try {
            const res = await fetch(`https://api.github.com/repos/${CONFIG.repoOwner}/${CONFIG.repoName}/contents/${filename}`, {
              method: 'PUT',
              headers: {
                Authorization: `Bearer ${token}`,
                Accept: 'application/vnd.github+json',
                'Content-Type': 'application/json'
              },
              body: JSON.stringify({
                message: `Add gallery image: ${caption}`,
                content: b64,
                branch: CONFIG.repoBranch
              })
            });
            if (!res.ok) throw new Error('GitHub image upload failed');
            imgSrc = filename;
            Toast.show('Image uploaded to GitHub!');
          } catch (err) {
            Toast.show(err.message, 'fa-circle-exclamation', 4000);
            return;
          }
        }

        const nextList = [{ src: imgSrc, caption, category, addedAt: new Date().toISOString() }, ...(SiteConfigEngine.data.customGallery || [])];
        SiteConfigEngine.saveLocal({ ...SiteConfigEngine.data, customGallery: nextList });
        this.pendingImageData = null;
        preview.style.display = 'none';
        fileInput.value = '';
        this.drawer.querySelector('#studioImgCaption').value = '';
        this.renderCustomList();
        if (!token) Toast.show('Image added to Gallery (Local Preview)!');
      });

      // Publish site-config.json directly to GitHub
      this.drawer.querySelector('#studioPublishGhBtn').addEventListener('click', async () => {
        const token = this.getGhToken();
        if (!token) return;
        try {
          const getRes = await fetch(`https://api.github.com/repos/${CONFIG.repoOwner}/${CONFIG.repoName}/contents/site-config.json?ref=${CONFIG.repoBranch}`, {
            headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json' }
          });
          const existingSha = getRes.ok ? (await getRes.json()).sha : undefined;
          const payload = {
            message: 'Update site-config.json via Site Studio',
            content: utf8ToBase64(JSON.stringify(SiteConfigEngine.data, null, 2)),
            branch: CONFIG.repoBranch
          };
          if (existingSha) payload.sha = existingSha;

          const putRes = await fetch(`https://api.github.com/repos/${CONFIG.repoOwner}/${CONFIG.repoName}/contents/site-config.json`, {
            method: 'PUT',
            headers: { Authorization: `Bearer ${token}`, Accept: 'application/vnd.github+json', 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!putRes.ok) throw new Error('Publish failed — check token permissions.');
          Toast.show('Published live to GitHub Pages! Refresh in ~1 minute.');
        } catch (err) {
          Toast.show(err.message, 'fa-circle-exclamation', 4000);
        }
      });

      // Export JSON
      this.drawer.querySelector('#studioExportBtn').addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(SiteConfigEngine.data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'site-config.json';
        a.click();
        URL.revokeObjectURL(url);
        Toast.show('Exported site-config.json!');
      });

      // Reset local overrides
      this.drawer.querySelector('#studioResetBtn').addEventListener('click', () => {
        SiteConfigEngine.resetLocal();
        this.hydrateDrawer();
        Toast.show('Reset to default site settings.');
      });

      // Sign out
      this.drawer.querySelector('#studioLogoutBtn').addEventListener('click', () => {
        sessionStorage.removeItem(CONFIG.sessionAuthKey);
        sessionStorage.removeItem(CONFIG.ghTokenKey);
        this.updateLoginButton();
        this.closeDrawer();
        Toast.show('Signed out of Site Studio.', 'fa-right-from-bracket');
      });
    },

    hydrateDrawer() {
      const cfg = SiteConfigEngine.data;
      const isGh = Boolean(this.getGhToken());
      const status = this.drawer.querySelector('#studioStatus');
      status.textContent = isGh ? '● Connected to GitHub (Live Publish)' : 'Local Preview Mode';
      status.classList.toggle('is-gh', isGh);
      this.drawer.querySelector('#studioPublishGhBtn').style.display = isGh ? 'inline-flex' : 'none';

      this.drawer.querySelector('#studioColorPicker').value = cfg.brandColor || '#2563eb';
      this.drawer.querySelector('#studioBannerEnabled').checked = Boolean(cfg.announcement?.enabled);
      this.drawer.querySelector('#studioBannerText').value = cfg.announcement?.text || '';
      this.drawer.querySelector('#studioHeroEyebrow').value = cfg.hero?.eyebrow || '';
      this.drawer.querySelector('#studioHeroSubtitle').value = cfg.hero?.subtitle || '';
      this.drawer.querySelector('#studioWa').value = cfg.contact?.whatsapp || CONFIG.whatsappDefault;
      this.drawer.querySelector('#studioEmail').value = cfg.contact?.email || 'selvanayakiksb@gmail.com';
      this.renderCustomList();
    },

    renderCustomList() {
      const wrap = this.drawer.querySelector('#studioImgList');
      const list = SiteConfigEngine.data.customGallery || [];
      if (!list.length) {
        wrap.innerHTML = `<p style="font-size:0.78rem;color:var(--text-muted);">No custom images uploaded yet.</p>`;
        return;
      }
      wrap.innerHTML = list.map((item, idx) => `
        <div class="custom-img-item">
          <img src="${escapeHtml(item.src)}" alt="${escapeHtml(item.caption)}" />
          <div class="custom-img-item__info">
            <strong>${escapeHtml(item.caption)}</strong>
            <span>${escapeHtml(item.category)}</span>
          </div>
          <button type="button" class="icon-btn" data-remove-idx="${idx}" aria-label="Remove image" style="width:30px;height:30px;min-width:30px;color:#ef4444;">
            <i class="fa-solid fa-trash" aria-hidden="true"></i>
          </button>
        </div>
      `).join('');

      wrap.querySelectorAll('[data-remove-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const i = Number(btn.dataset.removeIdx);
          const updated = (SiteConfigEngine.data.customGallery || []).filter((_, idx) => idx !== i);
          SiteConfigEngine.saveLocal({ ...SiteConfigEngine.data, customGallery: updated });
          this.renderCustomList();
          Toast.show('Removed image from gallery.');
        });
      });
    },

    openDrawer() {
      this.hydrateDrawer();
      this.drawer.classList.add('is-open');
    },

    closeDrawer() {
      this.drawer.classList.remove('is-open');
    }
  };

  /* ------------------------------------------------------------------------
     13. Copy Helper & Dynamic Year
     ------------------------------------------------------------------------ */
  const Helpers = {
    init() {
      document.querySelectorAll('[data-copy]').forEach((el) => {
        el.addEventListener('click', async () => {
          const val = el.dataset.copy;
          try {
            await navigator.clipboard.writeText(val);
            Toast.show(`Copied: ${val}`, 'fa-copy');
          } catch {
            Toast.show(val, 'fa-circle-info');
          }
        });
      });
      const year = String(new Date().getFullYear());
      document.querySelectorAll('.js-year').forEach((el) => { el.textContent = year; });
    }
  };

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', async () => {
    ThemeManager.init();
    NavbarController.init();
    ScrollWidgets.init();
    ScrollReveal.init();
    CounterAnimator.init();
    SectorSlider.init();
    CatalogController.init();
    GalleryLightbox.init();
    InquiryForm.init();
    CommandPalette.init();
    AdminStudio.init();
    Helpers.init();
    await SiteConfigEngine.init();
  });
})();
