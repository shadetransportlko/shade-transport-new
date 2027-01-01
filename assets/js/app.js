// Shade Transport Private Limited — Clean Interactive & Mobile Carousel Engine
// - Zero wheel-hijacking: pure natural sticky split-column scroll on desktop (> 768px)
// - Mobile-only (<= 768px) horizontal auto-sliding carousels (infinite loop, touch pause, dots)
// - Easily adjust auto-slide interval below between 3000 (3s) and 5000 (5s)

const MOBILE_SLIDE_INTERVAL_MS = 3000;

(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const WA_BASE = `https://wa.me/${window.COMPANY.whatsapp}?text=`;
  const isMobileView = () => window.matchMedia('(max-width: 768px)').matches;

  function showToast(msg) {
    const t = $('#toast');
    if (!t) return;
    t.textContent = msg;
    t.classList.add('is-show');
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => t.classList.remove('is-show'), 3600);
  }

  function iconSvg(name) {
    const attrs = 'width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';
    switch (name) {
      case 'globe':
        return `<svg ${attrs}><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`;
      case 'satellite':
        return `<svg ${attrs}><path d="M13 7 9 3 5 7l4 4"/><path d="m17 11 4 4-4 4-4-4"/><path d="m8 12 4 4 6-6-4-4Z"/><path d="m16 8 3-3"/><path d="M9 21a6 6 0 0 0-6-6"/></svg>`;
      case 'wrench':
        return `<svg ${attrs}><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`;
      case 'shield':
        return `<svg ${attrs}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`;
      default:
        return `<svg ${attrs}><circle cx="12" cy="12" r="9"/></svg>`;
    }
  }

  /* -------------------------------------------------------------------
     0. HERO VIDEO AUTOPLAY GUARANTEE
     ------------------------------------------------------------------- */
  function initHeroVideo() {
    const vid = $('.hero-bg-video');
    if (!vid) return;
    vid.muted = true;
    const tryPlay = () => {
      const p = vid.play();
      if (p && typeof p.catch === 'function') p.catch(() => {});
    };
    if (vid.readyState >= 2) tryPlay();
    else vid.addEventListener('canplay', tryPlay, { once: true });
    tryPlay();
  }

  /* -------------------------------------------------------------------
     1. RENDER CORE DATA SECTIONS
     ------------------------------------------------------------------- */
  function renderKPIs() {
    const grid = $('#kpiGrid');
    if (!grid) return;
    grid.innerHTML = window.KPI_STATS.map(s => `
      <div class="kpi-cell">
        <div class="kpi-number">
          <span class="kpi-val" data-target="${s.value}" data-decimals="${s.decimals}" data-comma="${s.comma ? '1' : '0'}">0</span><span class="kpi-suffix">${s.suffix}</span>
        </div>
        <div class="kpi-label">${s.label}</div>
      </div>
    `).join('');
  }

  function getClientLogoSvg(short) {
    switch (short) {
      case 'AMAZON':
        return `<svg viewBox="0 0 132 42" width="118" height="38" aria-hidden="true">
          <text x="66" y="24" text-anchor="middle" font-family="Plus Jakarta Sans, Arial, sans-serif" font-size="23" font-weight="800" fill="#111827" letter-spacing="-0.8">amazon</text>
          <path d="M24 30 C48 42, 84 42, 108 29" fill="none" stroke="#FF9900" stroke-width="3.2" stroke-linecap="round"/>
          <path d="M101 27.5 L110 28.5 L106.5 36.5" fill="none" stroke="#FF9900" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>`;
      case 'RAILWAYS':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <circle cx="23" cy="23" r="20" fill="#0B3B8C"/>
          <circle cx="23" cy="23" r="15.5" fill="none" stroke="#FACC15" stroke-width="1.6"/>
          <circle cx="23" cy="23" r="11" fill="#FFFFFF"/>
          <circle cx="23" cy="23" r="3" fill="#C8102E"/>
          <g stroke="#0B3B8C" stroke-width="1.4">
            <line x1="23" y1="12" x2="23" y2="34"/>
            <line x1="12" y1="23" x2="34" y2="23"/>
            <line x1="15.2" y1="15.2" x2="30.8" y2="30.8"/>
            <line x1="30.8" y1="15.2" x2="15.2" y2="30.8"/>
          </g>
        </svg>`;
      case 'CWC':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#0B5E34"/>
          <path d="M9 21 L23 11 L37 21 V35 H9 Z" fill="none" stroke="#FACC15" stroke-width="2.4" stroke-linejoin="round"/>
          <rect x="17" y="24" width="12" height="11" fill="#FACC15" rx="1"/>
          <line x1="17" y1="28" x2="29" y2="28" stroke="#0B5E34" stroke-width="1.4"/>
          <line x1="17" y1="31.5" x2="29" y2="31.5" stroke="#0B5E34" stroke-width="1.4"/>
        </svg>`;
      case 'DUROPLY':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#B91C1C"/>
          <polygon points="10,18 23,11 36,18 23,25" fill="#FFFFFF"/>
          <polygon points="10,24 23,31 36,24" fill="none" stroke="#FEE2E2" stroke-width="2.5" stroke-linejoin="round"/>
          <polygon points="10,30 23,37 36,30" fill="none" stroke="#FCA5A5" stroke-width="2.5" stroke-linejoin="round"/>
        </svg>`;
      case 'FAIRMATE':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <polygon points="23,3 41,13 41,33 23,43 5,33 5,13" fill="#0066B3"/>
          <path d="M16 14 H32 V19 H21 V22 H29 V27 H21 V34 H16 Z" fill="#FFFFFF"/>
        </svg>`;
      case 'SALDAR':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#F2541B"/>
          <path d="M11 28 L20 15 H27 L18 28 Z" fill="#FFFFFF"/>
          <path d="M21 31 L30 18 H37 L28 31 Z" fill="rgba(255,255,255,0.78)"/>
        </svg>`;
      case 'HEMKO':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#0F172A"/>
          <path d="M13 12 H19 V20.5 H27 V12 H33 V34 H27 V25.5 H19 V34 H13 Z" fill="#38BDF8"/>
          <rect x="19" y="20.5" width="8" height="5" fill="#F2541B"/>
        </svg>`;
      case 'TICOM':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#7C2D12"/>
          <polygon points="23,9 36,23 23,37 10,23" fill="none" stroke="#F59E0B" stroke-width="2.6"/>
          <path d="M16 19 H30 M23 19 V30" stroke="#FFFFFF" stroke-width="3" stroke-linecap="round"/>
        </svg>`;
      case 'D.R AUTO':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#111827"/>
          <path d="M10 30 A13 13 0 1 1 36 30" fill="none" stroke="#EF4444" stroke-width="3.2" stroke-linecap="round"/>
          <line x1="23" y1="27" x2="31" y2="17" stroke="#FFFFFF" stroke-width="2.8" stroke-linecap="round"/>
          <circle cx="23" cy="27" r="3" fill="#F2541B"/>
        </svg>`;
      case 'DELHIVERY':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#111827"/>
          <path d="M12 13 H22 C29 13 33 17.5 33 23 C33 28.5 29 33 22 33 H12 Z" fill="none" stroke="#FFFFFF" stroke-width="3" stroke-linejoin="round"/>
          <path d="M18 19 H22 C25 19 27 20.8 27 23 C27 25.2 25 27 22 27 H18 Z" fill="#EF4444"/>
          <circle cx="34" cy="13" r="3" fill="#EF4444"/>
        </svg>`;
      case 'HAAD':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#1E3A5F"/>
          <path d="M12 12 H18 V20 H28 V12 H34 V34 H28 V25 H18 V34 H12 Z" fill="#FFFFFF"/>
          <path d="M8 35 H38" stroke="#F59E0B" stroke-width="2.6" stroke-linecap="round"/>
        </svg>`;
      case 'SHALIMAR':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#C8102E"/>
          <path d="M23 9 C18 15 13 21 13 26.5 C13 32 17.5 36.5 23 36.5 C28.5 36.5 33 32 33 26.5 C33 21 28 15 23 9 Z" fill="#FACC15"/>
          <path d="M23 15 C20 19.5 17 23.2 17 26.8 C17 30.2 19.7 32.8 23 32.8 C26.3 32.8 29 30.2 29 26.8" fill="none" stroke="#C8102E" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;
      case 'SVTN':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#D97706"/>
          <polygon points="23,9 36,22 33,22 33,35 13,35 13,22 10,22" fill="#1F2937"/>
          <rect x="19" y="25" width="8" height="10" fill="#FBBF24"/>
          <line x1="15" y1="21" x2="31" y2="21" stroke="#FBBF24" stroke-width="2"/>
        </svg>`;
      case 'GAJANAN EV':
        return `<svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
          <rect x="3" y="3" width="40" height="40" rx="10" fill="#059669"/>
          <polygon points="26,8 12,25 22,25 19,38 34,20 24,20" fill="#ECFDF5"/>
        </svg>`;
      default:
        return '';
    }
  }

  function renderMarquee() {
    const track = $('#clientsMarquee');
    if (!track) return;
    const list = [...window.CLIENTS_DATA, ...window.CLIENTS_DATA];
    track.innerHTML = list.map(c => {
      const isFullMark = c.short === 'AMAZON';
      return `
        <div class="partner-logo-card partner-brand-${c.short.toLowerCase().replace(/[^a-z0-9]/g, '')}">
          ${isFullMark
            ? `<div class="partner-full-svg">${getClientLogoSvg(c.short)}</div>`
            : `<div class="partner-emblem">${getClientLogoSvg(c.short)}</div>
               <div class="partner-text">
                 <span class="client-wm ${c.cls}">${c.short}</span>
                 <span class="client-sub">${c.name}</span>
               </div>`
          }
          ${isFullMark ? `<span class="client-sub">${c.name}</span>` : ''}
        </div>
      `;
    }).join('');
  }

  function renderServicesCards() {
    const stack = $('#servicesStack');
    const jumps = $('#serviceJumpList');
    if (!stack || !jumps) return;

    jumps.innerHTML = window.SERVICES_SLIDES.map((s, i) => `
      <button type="button" class="sticky-jump-item${i === 0 ? ' is-active' : ''}" data-jump="service-card-${i}">
        <span class="jump-idx">${s.index}</span>
        <span>${s.title}</span>
      </button>
    `).join('');

    stack.innerHTML = window.SERVICES_SLIDES.map((s, i) => {
      const href = s.href ? s.href : `${WA_BASE}${encodeURIComponent(s.msg)}`;
      const ext = s.href ? '' : 'target="_blank" rel="noopener noreferrer"';
      return `
        <article class="editorial-slide-card" id="service-card-${i}" data-spy="service" data-idx="${i}">
          <div class="slide-media-frame">
            <img src="${s.image}" alt="${s.alt || s.title}" loading="lazy" decoding="async" />
          </div>
          <div class="slide-body-below">
            <div class="slide-meta-row">
              <span class="slide-index">${s.index}</span>
              <span class="slide-eyebrow-tag">${s.eyebrow}</span>
            </div>
            <div class="slide-title-row">
              <h3 class="slide-title">${s.title}</h3>
              <a href="${href}" ${ext} class="slide-action-link">
                ${s.cta}
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
            </div>
            <p class="slide-desc">${s.desc}</p>
            <div class="slide-tags">
              ${s.tags.map(t => `<span class="tag-pill">${t}</span>`).join('')}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderIndustriesCards() {
    const stack = $('#industriesStack');
    const jumps = $('#industryJumpList');
    if (!stack || !jumps) return;

    jumps.innerHTML = window.INDUSTRIES_SLIDES.map((s, i) => `
      <button type="button" class="sticky-jump-item${i === 0 ? ' is-active' : ''}" data-jump="industry-card-${i}">
        <span class="jump-idx">${s.index}</span>
        <span>${s.title}</span>
      </button>
    `).join('');

    const cards = window.INDUSTRIES_SLIDES.map((s, i) => `
      <article class="industry-slide-card" id="industry-card-${i}" data-spy="industry" data-idx="${i}" data-jump-filter="${s.fleetFilter}">
        <div class="slide-media-frame">
          <img src="${s.image}" alt="${s.alt || s.title}" loading="lazy" decoding="async" />
        </div>
        <div class="slide-body-below">
          <div class="slide-meta-row">
            <span class="slide-index">${s.index}</span>
            <span class="slide-eyebrow-tag">TAILORED LOGISTICS</span>
          </div>
          <div class="slide-title-row">
            <h3 class="slide-title">${s.title}</h3>
            <span class="slide-action-link">Explore Fleet →</span>
          </div>
          <p class="slide-desc">${s.desc}</p>
        </div>
      </article>
    `).join('');

    const orangeCard = `
      <div class="orange-spotlight-wrap">
        <div class="orange-spotlight-card">
          <div>
            <div style="font-family:var(--font-mono); font-size:0.74rem; letter-spacing:0.1em; opacity:0.9; margin-bottom:10px;">24/7 CUSTOM DISPATCH</div>
            <h3>Need urgent fleet placement across India?</h3>
            <p style="margin-top:10px;">Speak directly with our Lucknow HQ dispatch control desk for immediate FTL, 32ft container, reefer, or ODC trailer quotes.</p>
          </div>
          <div style="display:flex; flex-wrap:wrap; gap:12px;">
            <a href="${WA_BASE}${encodeURIComponent('Hi Shade Transport, I would like to request an urgent freight quote.')}" target="_blank" rel="noopener noreferrer" class="btn-white-solid">
              Request a Freight Quote →
            </a>
            <a href="tel:+919956750380" class="btn-ghost-light" style="border-color:rgba(255,255,255,0.52);">
              Call +91 99567 50380
            </a>
          </div>
        </div>
      </div>
    `;

    stack.innerHTML = cards + orangeCard;
  }

  function renderWhyFeatures() {
    const grid = $('#whyFeaturesGrid');
    if (!grid) return;
    grid.innerHTML = window.WHY_FEATURES.map((f, i) => `
      <article class="feature-card reveal reveal-delay-${(i % 2) + 1}">
        <div class="feature-icon-wrap">${iconSvg(f.icon)}</div>
        <div>
          <h3>${f.title}</h3>
          <p>${f.desc}</p>
        </div>
      </article>
    `).join('');
  }

  /* -------------------------------------------------------------------
     2. MOBILE-ONLY HORIZONTAL AUTO-SLIDING CAROUSELS (<= 768px)
        - Infinite loop, smooth horizontal slide every 3s (adjustable)
        - Pauses on touch/swipe/hold, resumes cleanly after release
        - Navigation dots below slider show & select active slide
        - Automatically disabled on desktop (> 768px)
     ------------------------------------------------------------------- */
  function createMobileAutoSlider(wrapSel, trackSel, dotsSel, intervalMs) {
    const wrap = $(wrapSel);
    const track = $(trackSel);
    const dotsEl = $(dotsSel);
    if (!wrap || !track || !dotsEl) return;

    const slides = Array.from(track.children);
    const total = slides.length;
    if (total <= 1) return;

    dotsEl.innerHTML = slides.map((_, i) => `
      <button type="button" class="mobile-dot${i === 0 ? ' is-active' : ''}" data-mdot="${i}" aria-label="Show slide ${i + 1} of ${total}"></button>
    `).join('');

    let index = 0;
    let timer = null;
    let paused = false;
    let resumeTimeout = null;
    let touchStartX = 0;
    let touchStartY = 0;

    function updateDots() {
      $$('.mobile-dot', dotsEl).forEach((d, i) => d.classList.toggle('is-active', i === index));
    }

    function applyTransform() {
      if (isMobileView()) {
        track.style.transform = `translate3d(-${index * 100}%, 0, 0)`;
      } else {
        track.style.transform = '';
      }
      updateDots();
    }

    function goTo(nextIdx) {
      index = ((nextIdx % total) + total) % total;
      applyTransform();
    }

    function stopAuto() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }

    function startAuto() {
      stopAuto();
      if (!isMobileView() || paused) return;
      timer = setInterval(() => {
        if (!paused && isMobileView()) {
          goTo(index + 1);
        }
      }, intervalMs);
    }

    function pauseNow() {
      paused = true;
      stopAuto();
      clearTimeout(resumeTimeout);
    }

    function resumeLater(delay = 1400) {
      clearTimeout(resumeTimeout);
      resumeTimeout = setTimeout(() => {
        paused = false;
        startAuto();
      }, delay);
    }

    // Touch & swipe interactions
    wrap.addEventListener('touchstart', e => {
      if (!isMobileView()) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      pauseNow();
    }, { passive: true });

    wrap.addEventListener('touchend', e => {
      if (!isMobileView()) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
        goTo(index + (dx < 0 ? 1 : -1));
      }
      resumeLater(1500);
    }, { passive: true });

    wrap.addEventListener('touchcancel', () => resumeLater(1500), { passive: true });
    wrap.addEventListener('pointerdown', () => { if (isMobileView()) pauseNow(); });
    wrap.addEventListener('pointerup', () => { if (isMobileView()) resumeLater(1500); });
    wrap.addEventListener('mouseenter', () => { if (isMobileView()) pauseNow(); });
    wrap.addEventListener('mouseleave', () => { if (isMobileView()) resumeLater(800); });

    // Dot clicks
    dotsEl.addEventListener('click', e => {
      const btn = e.target.closest('[data-mdot]');
      if (!btn) return;
      pauseNow();
      goTo(Number(btn.dataset.mdot));
      resumeLater(1800);
    });

    // React cleanly to viewport resize (desktop <-> mobile)
    const mq = window.matchMedia('(max-width: 768px)');
    const onResize = () => {
      if (mq.matches) {
        applyTransform();
        startAuto();
      } else {
        stopAuto();
        track.style.transform = '';
      }
    };
    if (mq.addEventListener) mq.addEventListener('change', onResize);
    else mq.addListener(onResize);

    onResize();
  }

  /* -------------------------------------------------------------------
     3. FLEET HORIZONTAL SLIDING CAROUSEL (with Modal)
     ------------------------------------------------------------------- */
  let currentSlide = 0;
  let carouselTimer = null;

  function renderFleetCarousel() {
    const rail = $('#fleetSlidesRail');
    const dots = $('#fleetCarouselDots');
    if (!rail || !dots) return;

    rail.innerHTML = window.FLEET_SLIDES.map((s, i) => `
      <div class="fleet-slide-item${i === 0 ? ' is-active' : ''}" data-open-vehicle="${s.id}">
        <img src="${s.src}" alt="Shade Transport ${s.title} operating from Lucknow HQ" loading="lazy" />
        <div class="fleet-slide-scrim">
          <span class="fleet-slide-tag">${s.tag}</span>
          <h3 class="fleet-slide-title">${s.title}</h3>
          <p class="fleet-slide-sub">${s.sub}</p>
        </div>
      </div>
    `).join('');

    dots.innerHTML = window.FLEET_SLIDES.map((_, i) => `
      <button type="button" class="carousel-dot${i === 0 ? ' is-active' : ''}" data-slide-to="${i}" aria-label="Go to fleet slide ${i + 1}"></button>
    `).join('');

    const total = window.FLEET_SLIDES.length;
    function goToSlide(idx) {
      currentSlide = (idx + total) % total;
      rail.style.transform = `translateX(-${currentSlide * 100}%)`;
      $$('.fleet-slide-item', rail).forEach((el, i) => el.classList.toggle('is-active', i === currentSlide));
      $$('.carousel-dot', dots).forEach((el, i) => el.classList.toggle('is-active', i === currentSlide));
    }

    $('#fleetPrevBtn')?.addEventListener('click', () => goToSlide(currentSlide - 1));
    $('#fleetNextBtn')?.addEventListener('click', () => goToSlide(currentSlide + 1));
    dots.addEventListener('click', e => {
      const btn = e.target.closest('[data-slide-to]');
      if (btn) goToSlide(Number(btn.dataset.slideTo));
    });

    rail.addEventListener('click', e => {
      const slide = e.target.closest('[data-open-vehicle]');
      if (slide) openVehicleModal(Number(slide.dataset.openVehicle));
    });

    const startAuto = () => {
      clearInterval(carouselTimer);
      carouselTimer = setInterval(() => goToSlide(currentSlide + 1), 4200);
    };
    const wrap = $('#fleetCarousel');
    wrap?.addEventListener('mouseenter', () => clearInterval(carouselTimer));
    wrap?.addEventListener('mouseleave', startAuto);

    let startX = 0;
    wrap?.addEventListener('touchstart', e => {
      startX = e.touches[0].clientX;
      clearInterval(carouselTimer);
    }, { passive: true });
    wrap?.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 48) goToSlide(currentSlide + (dx < 0 ? 1 : -1));
      startAuto();
    }, { passive: true });

    startAuto();
  }

  function openVehicleModal(id) {
    const v = window.FLEET_DATA.find(x => x.id === id);
    if (!v) return;
    $('#modalBadge').textContent = `CLASS ${v.index} • ${v.badge}`;
    $('#modalTitle').textContent = v.title;
    $('#modalBody').innerHTML = `
      <img src="${v.image}" alt="Shade Transport ${v.model} commercial truck" class="modal-hero-img" />
      <p style="font-family:var(--font-mono); font-size:0.82rem; color:var(--accent); font-weight:600; margin-bottom:6px;">${v.model}</p>
      <p style="font-size:0.92rem; color:var(--ink-muted); line-height:1.6;">${v.desc}</p>
      <div class="modal-specs">
        <div class="spec-box"><strong>Payload Capacity</strong><span>${v.capacity}</span></div>
        <div class="spec-box"><strong>Body Dimensions</strong><span>${v.dimensions}</span></div>
        <div class="spec-box"><strong>Best Suited For</strong><span>${v.bestFor}</span></div>
        <div class="spec-box"><strong>Key Corridors</strong><span>${v.routes}</span></div>
      </div>
      <div class="modal-actions">
        <a href="${WA_BASE}${encodeURIComponent(`Hi Shade Transport, I want to request a quote for ${v.title} (${v.capacity}).`)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp" style="flex:1;">
          Request Quote via WhatsApp
        </a>
        <a href="tel:+919956750380" class="btn-orange">Call +91 99567 50380</a>
      </div>
    `;
    $('#vehicleModal').classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }

  function closeVehicleModal() {
    $('#vehicleModal').classList.remove('is-open');
    document.body.style.overflow = '';
  }

  /* -------------------------------------------------------------------
     4. INTERACTIVE LUCKNOW HQ NETWORK MAP (500px desktop / 300px mobile)
     ------------------------------------------------------------------- */
  let selectedNodeId = 'delhi';
  let activeMapFilter = 'all';

  function getFilteredNodes() {
    const all = window.NETWORK_NODES;
    if (activeMapFilter === 'ports') return all.filter(n => n.type === 'port' || n.type === 'hub');
    if (activeMapFilter === 'metros') return all.filter(n => ['mumbai', 'delhi', 'kolkata', 'bengaluru', 'chennai', 'hyderabad', 'ahmedabad', 'lucknow'].includes(n.id));
    if (activeMapFilter === 'regional') return all.filter(n => ['kanpur', 'agra', 'varanasi', 'gorakhpur', 'patna', 'jaipur', 'chandigarh', 'lucknow'].includes(n.id));
    return all;
  }

  function renderMap() {
    const nodes = getFilteredNodes();
    if (!nodes.some(n => n.id === selectedNodeId)) {
      selectedNodeId = nodes.find(n => n.id !== 'lucknow')?.id || 'lucknow';
    }
    renderNodeDetail(nodes);
  }

  function renderNodeDetail(nodes) {
    const card = $('#nodeDetailCard');
    if (!card) return;
    const node = window.NETWORK_NODES.find(n => n.id === selectedNodeId) || window.NETWORK_NODES[0];
    const quickList = nodes.filter(n => n.id !== 'lucknow').slice(0, 10);

    card.innerHTML = `
      <div>
        <span class="node-detail-tag">${node.tag}</span>
        <h3 style="margin-top:6px;">${node.fullName}</h3>
        <p style="margin-top:8px; font-size:0.9rem; color:rgba(255,255,255,0.78); line-height:1.55;">
          ${node.corridor}
        </p>
      </div>
      <div class="node-metrics">
        <div class="node-metric">
          <strong>${node.distance === 0 ? 'HQ' : node.distance + ' km'}</strong>
          <span>From Lucknow HQ</span>
        </div>
        <div class="node-metric">
          <strong>${node.time}</strong>
          <span>Est. transit window</span>
        </div>
      </div>
      <div>
        <div style="font-family:var(--font-mono); font-size:0.7rem; color:rgba(255,255,255,0.58); letter-spacing:0.08em; margin-bottom:10px;">QUICK CORRIDOR SELECT</div>
        <div class="node-quick-pills">
          ${quickList.map(n => `
            <button type="button" class="node-quick-pill${n.id === selectedNodeId ? ' is-active' : ''}" data-pick-node="${n.id}">${n.name}</button>
          `).join('')}
        </div>
      </div>
      <a href="${WA_BASE}${encodeURIComponent(`Hi Shade Transport, I would like to request a freight quote from Lucknow to ${node.fullName}.`)}" target="_blank" rel="noopener noreferrer" class="btn-orange" style="width:fit-content;">
        <span>Request a Freight Quote</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </a>
    `;
  }

  function initMapEvents() {
    $('#mapFilterBar')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-mapfilter]');
      if (!btn) return;
      $$('.map-filter-btn').forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      activeMapFilter = btn.dataset.mapfilter;
      renderMap();
    });
    $('#mapNodes')?.addEventListener('click', e => {
      const g = e.target.closest('[data-node-id]');
      if (g) {
        selectedNodeId = g.dataset.nodeId;
        renderMap();
      }
    });
    $('#nodeDetailCard')?.addEventListener('click', e => {
      const btn = e.target.closest('[data-pick-node]');
      if (btn) {
        selectedNodeId = btn.dataset.pickNode;
        renderMap();
      }
    });
  }

  /* -------------------------------------------------------------------
     5. REVIEWS, DIRECTORS & FAQ
     ------------------------------------------------------------------- */
  function renderReviews() {
    const grid = $('#reviewsGrid');
    if (!grid) return;
    grid.innerHTML = window.REVIEWS_DATA.map((r, i) => `
      <article class="review-card${r.highlight ? ' is-highlight' : ''} reveal reveal-delay-${(i % 2) + 1}">
        <div>
          <div class="review-stars" aria-label="5 out of 5 stars">${'★'.repeat(r.rating)}</div>
          <blockquote style="margin-top:14px;">&ldquo;${r.quote}&rdquo;</blockquote>
        </div>
        <div>
          <div class="review-author">${r.author}</div>
          <div class="review-source">${r.source}</div>
        </div>
      </article>
    `).join('');
  }

  function renderDirectors() {
    const grid = $('#directorsGrid');
    if (!grid) return;
    grid.innerHTML = window.DIRECTORS_DATA.map((d, i) => `
      <article class="director-card reveal reveal-delay-${i + 1}">
        <div class="director-head">
          <div class="director-avatar">${d.initials}</div>
          <div>
            <h3>${d.name}</h3>
            <div class="director-role">${d.role}</div>
          </div>
        </div>
        <p class="director-bio">${d.bio}</p>
        <ul class="director-duties">
          ${d.duties.map(duty => `<li>${duty}</li>`).join('')}
        </ul>
        <div class="director-contacts">
          ${d.phones.map(p => `<a href="tel:${p.replace(/\s+/g, '')}" class="contact-chip">${p}</a>`).join('')}
          <a href="mailto:${d.email}" class="contact-chip">${d.email}</a>
        </div>
      </article>
    `).join('');
  }

  function renderFAQ() {
    const list = $('#faqList');
    if (!list) return;
    list.innerHTML = window.FAQ_DATA.map((f, i) => `
      <div class="faq-item${i === 0 ? ' is-open' : ''}">
        <button type="button" class="faq-trigger" aria-expanded="${i === 0}">
          <span>${f.q}</span>
          <svg class="faq-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>
        </button>
        <div class="faq-body">
          <div class="faq-body-inner"><p>${f.a}</p></div>
        </div>
      </div>
    `).join('');

    list.addEventListener('click', e => {
      const btn = e.target.closest('.faq-trigger');
      if (!btn) return;
      const item = btn.closest('.faq-item');
      const wasOpen = item.classList.contains('is-open');
      $$('.faq-item', list).forEach(el => {
        el.classList.remove('is-open');
        $('.faq-trigger', el)?.setAttribute('aria-expanded', 'false');
      });
      if (!wasOpen) {
        item.classList.add('is-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  }

  /* -------------------------------------------------------------------
     6. NATURAL SCROLL EFFECTS (Zero Wheel Hijacking!)
     ------------------------------------------------------------------- */
  function initScrollEffects() {
    const header = $('#siteHeader');
    const progress = $('#scrollProgress');

    let ticking = false;
    function updateScroll() {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docH > 0 ? Math.min(1, y / docH) : 0;

      if (progress) progress.style.transform = `scaleX(${ratio})`;
      // Adaptive dark frosted header after scrolling past 80px
      if (header) header.classList.toggle('is-scrolled', y > 80);
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    }, { passive: true });
    updateScroll();

    // Gentle reveal observer for lower section cards
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });

    $$('.reveal').forEach(el => revealObs.observe(el));

    // Natural Scroll-Spy for Desktop sticky column indicator
    const spyObs = new IntersectionObserver(entries => {
      if (isMobileView()) return;
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const type = entry.target.dataset.spy;
        const idx = Number(entry.target.dataset.idx);
        if (type === 'service') {
          const total = window.SERVICES_SLIDES.length;
          $('#serviceActiveIdx').textContent = String(idx + 1).padStart(2, '0');
          $('#serviceProgressBar').style.width = `${((idx + 1) / total) * 100}%`;
          $$('#serviceJumpList .sticky-jump-item').forEach((b, i) => b.classList.toggle('is-active', i === idx));
        } else if (type === 'industry') {
          const total = window.INDUSTRIES_SLIDES.length;
          $('#industryActiveIdx').textContent = String(idx + 1).padStart(2, '0');
          $('#industryProgressBar').style.width = `${((idx + 1) / total) * 100}%`;
          $$('#industryJumpList .sticky-jump-item').forEach((b, i) => b.classList.toggle('is-active', i === idx));
        }
      });
    }, { rootMargin: '-32% 0px -48% 0px', threshold: 0.01 });

    $$('[data-spy]').forEach(el => spyObs.observe(el));

    // Smooth jump links & industry-to-fleet link
    document.addEventListener('click', e => {
      const jump = e.target.closest('[data-jump]');
      if (jump) {
        const target = document.getElementById(jump.dataset.jump);
        if (target) {
          const y = target.getBoundingClientRect().top + window.scrollY - 120;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }
      }
      const filterCard = e.target.closest('[data-jump-filter]');
      if (filterCard && !isMobileView()) {
        const f = filterCard.dataset.jumpFilter;
        const slideMap = { container: 1, specialized: 2, heavy: 0, light: 3, mini: 4 };
        const dot = $(`#fleetCarouselDots [data-slide-to="${slideMap[f] ?? 0}"]`);
        dot?.click();
        $('#fleet')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });

    // KPI Count-Up Animation
    const kpiObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        $$('.kpi-val', entry.target).forEach(el => {
          const target = parseFloat(el.dataset.target);
          const dec = Number(el.dataset.decimals || 0);
          const comma = el.dataset.comma === '1';
          const dur = 1400;
          const start = performance.now();
          function step(now) {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = target * eased;
            let txt = dec > 0 ? val.toFixed(dec) : Math.round(val).toString();
            if (comma && dec === 0) txt = Math.round(val).toLocaleString('en-IN');
            el.textContent = txt;
            if (p < 1) requestAnimationFrame(step);
          }
          requestAnimationFrame(step);
        });
        kpiObs.unobserve(entry.target);
      });
    }, { threshold: 0.3 });
    const kpiGrid = $('#kpiGrid');
    if (kpiGrid) kpiObs.observe(kpiGrid);
  }

  /* -------------------------------------------------------------------
     7. GLOBAL UI: Hamburger Menu, Modal, Callback Form, Esc Key
     ------------------------------------------------------------------- */
  function initUI() {
    const drawer = $('#mobileDrawer');
    $('#mobileMenuBtn')?.addEventListener('click', () => {
      drawer.classList.add('is-open');
      drawer.setAttribute('aria-hidden', 'false');
    });
    const closeDrawer = () => {
      drawer.classList.remove('is-open');
      drawer.setAttribute('aria-hidden', 'true');
    };
    $('#mobileCloseBtn')?.addEventListener('click', closeDrawer);
    $$('.mobile-link', drawer).forEach(a => a.addEventListener('click', closeDrawer));

    $('#modalCloseBtn')?.addEventListener('click', closeVehicleModal);
    $('#vehicleModal')?.addEventListener('click', e => {
      if (e.target.id === 'vehicleModal') closeVehicleModal();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        closeVehicleModal();
        closeDrawer();
      }
    });

    $('#callbackForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const input = $('#callbackInput');
      const val = input.value.trim();
      if (!val) return;
      input.value = '';
      showToast(`Thank you! Opening WhatsApp callback for ${val}…`);
      setTimeout(() => {
        window.open(`${WA_BASE}${encodeURIComponent(`Hi Shade Transport, please call me back regarding freight rates. Contact: ${val}`)}`, '_blank', 'noopener');
      }, 650);
    });
  }

  /* -------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------- */
  initHeroVideo();
  renderKPIs();
  renderMarquee();
  renderServicesCards();
  renderIndustriesCards();
  renderWhyFeatures();
  renderFleetCarousel();
  renderMap();
  initMapEvents();
  renderReviews();
  renderDirectors();
  renderFAQ();
  initScrollEffects();
  initUI();

  // Initialize mobile-only horizontal auto-sliding carousels (<= 768px)
  createMobileAutoSlider('#servicesCarouselWrap', '#servicesStack', '#servicesMobileDots', MOBILE_SLIDE_INTERVAL_MS);
  createMobileAutoSlider('#industriesCarouselWrap', '#industriesStack', '#industriesMobileDots', MOBILE_SLIDE_INTERVAL_MS);
})();
