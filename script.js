/* ==========================================================================
   SELVANAYAKI GROUPS — ADVANCED INTERACTIVE ENGINE (script.js)
   Zero-dependency ES6+ modular architecture
   Modules: ThemeManager, NavbarController, ScrollProgress & ScrollTop,
            ScrollReveal, CounterAnimator, SectorSlider, CatalogController,
            GalleryLightbox, InquiryForm, CommandPalette, Copy & Toast
   ========================================================================== */

(() => {
  'use strict';

  const CONFIG = {
    whatsappDefault: '919842263303',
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
     1. Theme Manager (Light / Dark persisted in localStorage)
     ------------------------------------------------------------------------ */
  const ThemeManager = {
    storageKey: 'sg-theme',
    init() {
      const saved = localStorage.getItem(this.storageKey);
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      const initial = saved || (prefersDark ? 'dark' : 'light');
      this.apply(initial);

      const navRight = document.querySelector('.nav-actions') || document.querySelector('.nav-container');
      if (navRight && !document.getElementById('themeToggle')) {
        const btn = document.createElement('button');
        btn.id = 'themeToggle';
        btn.type = 'button';
        btn.className = 'icon-btn';
        btn.setAttribute('aria-label', 'Toggle dark mode');
        btn.innerHTML = `<i class="fa-solid ${initial === 'dark' ? 'fa-sun' : 'fa-moon'}" aria-hidden="true"></i>`;
        btn.addEventListener('click', () => this.toggle());
        const menuToggle = navRight.querySelector('.menu-toggle');
        if (menuToggle) {
          navRight.insertBefore(btn, menuToggle);
        } else {
          navRight.appendChild(btn);
        }
      }
    },
    apply(theme) {
      document.documentElement.setAttribute('data-theme', theme);
      const icon = document.querySelector('#themeToggle i');
      if (icon) {
        icon.className = `fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`;
      }
    },
    toggle() {
      const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      localStorage.setItem(this.storageKey, next);
      this.apply(next);
      Toast.show(`Switched to ${next} mode`, next === 'dark' ? 'fa-moon' : 'fa-sun', 1800);
    }
  };

  /* ------------------------------------------------------------------------
     2. Navbar Controller (Scroll State, Active Link, Drawer, Accessible Dropdown)
     ------------------------------------------------------------------------ */
  const NavbarController = {
    init() {
      this.navbar = document.querySelector('.navbar');
      this.menuToggle = document.getElementById('mobile-menu');
      this.navMenu = document.getElementById('nav-menu');
      if (!this.navbar) return;

      // Backdrop for mobile drawer
      this.backdrop = document.createElement('div');
      this.backdrop.className = 'nav-backdrop';
      document.body.appendChild(this.backdrop);

      // Ensure nav-actions wrapper exists for Search + Theme + Mobile Toggle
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

      // Inject Search / Command Palette Trigger
      if (actions && !document.getElementById('cmdOpenBtn')) {
        const searchBtn = document.createElement('button');
        searchBtn.id = 'cmdOpenBtn';
        searchBtn.type = 'button';
        searchBtn.className = 'icon-btn search-trigger-btn';
        searchBtn.setAttribute('aria-label', 'Quick search (Ctrl+K)');
        searchBtn.innerHTML = `<i class="fa-solid fa-magnifying-glass" aria-hidden="true"></i><span class="search-trigger-label">Search</span>`;
        actions.insertBefore(searchBtn, actions.firstChild);
      }

      // Upgrade mobile toggle to accessible button semantics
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

      // Accessible Dropdowns (click on mobile/keyboard, hover on desktop)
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

      // Close mobile drawer when clicking a link
      this.navMenu?.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', () => this.closeDrawer());
      });

      // Highlight active page link
      const path = window.location.pathname.split('/').pop().replace(/\.html$/i, '') || 'index';
      this.navMenu?.querySelectorAll('a').forEach((a) => {
        const href = (a.getAttribute('href') || '').split('#')[0].replace(/\.html$/i, '');
        if (href && href.toLowerCase() === path.toLowerCase()) {
          a.classList.add('is-active');
          a.setAttribute('aria-current', 'page');
        }
      });

      // Scroll-aware navbar style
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
      if (icon) {
        icon.className = open ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
      }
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
     3. Scroll Progress Bar & Floating Widgets (WhatsApp + Scroll-to-Top Ring)
     ------------------------------------------------------------------------ */
  const ScrollWidgets = {
    init() {
      // Progress bar
      const progress = document.createElement('div');
      progress.className = 'scroll-progress';
      progress.setAttribute('aria-hidden', 'true');
      const bar = document.createElement('div');
      bar.className = 'scroll-progress__bar';
      progress.appendChild(bar);
      document.body.appendChild(progress);

      // FAB stack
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
     4. Scroll Reveal Engine (IntersectionObserver with Stagger)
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
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      targets.forEach((el) => io.observe(el));
    }
  };

  /* ------------------------------------------------------------------------
     5. Smooth Ease-Out Counter Animator (requestAnimationFrame)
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
          el.textContent = Math.round(target * eased).toString();
          if (progress < 1) {
            requestAnimationFrame(tick);
          } else {
            el.textContent = target.toString();
          }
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
        { threshold: 0.3 }
      );

      wrappers.forEach((w) => io.observe(w));
    }
  };

  /* ------------------------------------------------------------------------
     6. Sector Tabs & Swipeable Carousel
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

      // Create dot indicators
      const dotsWrap = document.createElement('div');
      dotsWrap.className = 'slider-dots';
      dotsWrap.setAttribute('role', 'tablist');
      dotsWrap.setAttribute('aria-label', 'Sector slides');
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

      const go = (next) => {
        index = (next + slides.length) % slides.length;
        syncUI();
      };

      const stop = () => { if (timer) clearInterval(timer); timer = null; };
      const start = () => {
        stop();
        timer = setInterval(() => go(index + 1), 5500);
      };
      const restart = () => { stop(); start(); };

      prevBtn.addEventListener('click', () => { go(index - 1); restart(); });
      nextBtn.addEventListener('click', () => { go(index + 1); restart(); });

      tabs.forEach((tab, i) => {
        tab.addEventListener('click', () => { go(i); restart(); });
      });

      // Touch swipe support
      track.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].clientX;
        stop();
      }, { passive: true });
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
     7. Product Catalog Controller (Live Search + Quick View + WhatsApp CTA)
     ------------------------------------------------------------------------ */
  const CatalogController = {
    init() {
      const grid = document.querySelector('.catalog-grid');
      if (!grid) return;

      const cards = Array.from(grid.querySelectorAll('.catalog-card'));
      const searchInput = document.getElementById('catalogSearch');
      const countEl = document.getElementById('catalogCount');
      const pageBrand = document.querySelector('.page-header h1')?.textContent.trim() || 'Selvanayaki Groups';

      // Build Quick-View Modal
      const modal = document.createElement('div');
      modal.className = 'sg-modal';
      modal.id = 'quickViewModal';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-hidden', 'true');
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

      const closeModal = () => {
        modal.classList.remove('is-open');
        modal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
      };

      modal.addEventListener('click', (e) => {
        if (e.target === modal || e.target.closest('.sg-modal__close')) closeModal();
      });

      const openQuickView = (card) => {
        const img = card.querySelector('img');
        const title = card.querySelector('h3')?.textContent.trim() || 'Product';
        const use = card.querySelector('.primary-use')?.textContent.trim() || 'Authorized Genuine Supply';
        const desc = Array.from(card.querySelectorAll('.catalog-content p:not(.primary-use)'))
          .map((p) => p.textContent.trim())
          .join(' ');
        const msg = `Hi ${pageBrand}, I would like pricing and availability for: ${title}.`;

        modal.querySelector('.qv-img').src = img?.getAttribute('src') || '';
        modal.querySelector('.qv-img').alt = img?.alt || title;
        modal.querySelector('.primary-use').textContent = use;
        modal.querySelector('h3').textContent = title;
        modal.querySelector('.qv-desc').textContent = desc;
        modal.querySelector('.qv-wa').href = `https://wa.me/${CONFIG.whatsappDefault}?text=${encodeURIComponent(msg)}`;
        modal.classList.add('is-open');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      };

      // Enhance every catalog card with Quick View & WhatsApp buttons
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

      // Live search filtering
      const applyFilter = () => {
        const q = (searchInput?.value || '').trim().toLowerCase();
        let shown = 0;
        cards.forEach((card) => {
          const match = !q || card.textContent.toLowerCase().includes(q);
          card.classList.toggle('is-hidden', !match);
          if (match) shown++;
        });
        if (countEl) {
          countEl.textContent = `Showing ${shown} of ${cards.length} products`;
        }
      };

      if (searchInput) {
        searchInput.addEventListener('input', applyFilter);
      }
      applyFilter();

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) closeModal();
      });
    }
  };

  /* ------------------------------------------------------------------------
     8. Gallery Category Filter & Zero-Dependency Lightbox
     ------------------------------------------------------------------------ */
  const GalleryLightbox = {
    init() {
      const grid = document.querySelector('.gallery-grid');
      if (!grid) return;

      const items = Array.from(grid.querySelectorAll('.gallery-item'));
      const chips = Array.from(document.querySelectorAll('.filter-chip'));
      let visibleItems = [...items];
      let current = 0;

      // Filter chips
      chips.forEach((chip) => {
        chip.addEventListener('click', () => {
          const cat = chip.dataset.filter || 'all';
          chips.forEach((c) => {
            const active = c === chip;
            c.classList.toggle('is-active', active);
            c.setAttribute('aria-pressed', String(active));
          });
          visibleItems = [];
          items.forEach((item) => {
            const match = cat === 'all' || (item.dataset.category || '') === cat;
            item.classList.toggle('is-hidden', !match);
            if (match) visibleItems.push(item);
          });
        });
      });

      // Build Lightbox Modal
      const lb = document.createElement('div');
      lb.className = 'sg-modal';
      lb.id = 'galleryLightbox';
      lb.setAttribute('role', 'dialog');
      lb.setAttribute('aria-modal', 'true');
      lb.setAttribute('aria-label', 'Image viewer');
      lb.innerHTML = `
        <button type="button" class="sg-modal__close" style="position:fixed;top:18px;right:18px;" aria-label="Close viewer">
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
        <button type="button" class="lb-nav lb-prev" aria-label="Previous image">
          <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
        </button>
        <div class="lb-dialog">
          <div class="lb-stage"><img src="" alt=""></div>
          <div class="lb-caption">
            <span class="lb-title"></span>
            <span class="lb-counter"></span>
          </div>
        </div>
        <button type="button" class="lb-nav lb-next" aria-label="Next image">
          <i class="fa-solid fa-chevron-right" aria-hidden="true"></i>
        </button>
      `;
      document.body.appendChild(lb);

      const lbImg = lb.querySelector('.lb-stage img');
      const lbTitle = lb.querySelector('.lb-title');
      const lbCounter = lb.querySelector('.lb-counter');

      const render = () => {
        const item = visibleItems[current];
        if (!item) return;
        const img = item.querySelector('img');
        lbImg.classList.remove('is-zoomed');
        lbImg.src = item.dataset.full || img?.getAttribute('src') || '';
        lbImg.alt = img?.alt || 'Gallery image';
        lbTitle.textContent = item.dataset.caption || img?.alt || 'Selvanayaki Groups';
        lbCounter.textContent = `${current + 1} / ${visibleItems.length}`;
      };

      const open = (idx) => {
        current = idx;
        render();
        lb.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      };

      const close = () => {
        lb.classList.remove('is-open');
        document.body.style.overflow = '';
        lbImg.classList.remove('is-zoomed');
      };

      const step = (delta) => {
        if (!visibleItems.length) return;
        current = (current + delta + visibleItems.length) % visibleItems.length;
        render();
      };

      items.forEach((item) => {
        item.setAttribute('tabindex', '0');
        item.setAttribute('role', 'button');
        const activate = () => {
          const idx = visibleItems.indexOf(item);
          if (idx >= 0) open(idx);
        };
        item.addEventListener('click', (e) => { e.preventDefault(); activate(); });
        item.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(); }
        });
      });

      lbImg.addEventListener('click', () => lbImg.classList.toggle('is-zoomed'));
      lb.querySelector('.sg-modal__close').addEventListener('click', close);
      lb.querySelector('.lb-prev').addEventListener('click', () => step(-1));
      lb.querySelector('.lb-next').addEventListener('click', () => step(1));
      lb.addEventListener('click', (e) => { if (e.target === lb) close(); });

      // Touch swipe inside lightbox
      let startX = 0;
      lb.addEventListener('touchstart', (e) => { startX = e.changedTouches[0].clientX; }, { passive: true });
      lb.addEventListener('touchend', (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
      }, { passive: true });

      document.addEventListener('keydown', (e) => {
        if (!lb.classList.contains('is-open')) return;
        if (e.key === 'Escape') close();
        if (e.key === 'ArrowRight') step(1);
        if (e.key === 'ArrowLeft') step(-1);
      });
    }
  };

  /* ------------------------------------------------------------------------
     9. Interactive WhatsApp Inquiry Form (Validated)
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
            `Hello Selvanayaki Groups!`,
            `Name: ${name}`,
            phone ? `Phone: ${phone}` : '',
            `Requirement: ${category}`,
            message ? `Details: ${message}` : ''
          ].filter(Boolean);

          const url = `https://wa.me/${targetWa}?text=${encodeURIComponent(lines.join('\n'))}`;
          window.open(url, '_blank', 'noopener,noreferrer');
          Toast.show('Opening WhatsApp with your inquiry!', 'fa-circle-check');
          form.reset();
        });
      });
    }
  };

  /* ------------------------------------------------------------------------
     10. Global Command Palette / Quick Search (Ctrl+K or /)
     ------------------------------------------------------------------------ */
  const CommandPalette = {
    init() {
      const modal = document.createElement('div');
      modal.className = 'sg-modal';
      modal.id = 'cmdPalette';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-label', 'Quick site search');
      modal.innerHTML = `
        <div class="sg-modal__dialog">
          <button type="button" class="sg-modal__close" aria-label="Close search">
            <i class="fa-solid fa-xmark" aria-hidden="true"></i>
          </button>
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
        results.innerHTML = filtered
          .map(
            (item, i) => `
          <a href="${item.href}" class="cmd-item ${i === selected ? 'is-selected' : ''}" ${item.external ? 'target="_blank" rel="noopener noreferrer"' : ''}>
            <div class="cmd-item__left">
              <div class="cmd-item__icon"><i class="fa-solid ${item.icon}" aria-hidden="true"></i></div>
              <div>
                <div class="cmd-item__title">${item.title}</div>
                <div class="cmd-item__sub">${item.sub}</div>
              </div>
            </div>
            <span class="cmd-item__tag">${item.tag}</span>
          </a>`
          )
          .join('');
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

      const close = () => {
        modal.classList.remove('is-open');
        document.body.style.overflow = '';
      };

      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        filtered = CONFIG.searchIndex.filter(
          (i) => !q || `${i.title} ${i.sub} ${i.tag}`.toLowerCase().includes(q)
        );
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
          if (item.external) {
            window.open(item.href, '_blank', 'noopener,noreferrer');
          } else {
            window.location.href = item.href;
          }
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
     11. Click-to-Copy Contact Info & Dynamic Year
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
      document.querySelectorAll('.js-year').forEach((el) => {
        el.textContent = year;
      });
    }
  };

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener('DOMContentLoaded', () => {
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
    Helpers.init();
  });
})();
