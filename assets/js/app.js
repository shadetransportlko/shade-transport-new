// Shade Transport Private Limited — Slide Animation & Interaction Engine
// Mirrors LogiNord reference choreography:
//   - Curtain hero parallax
//   - Count-up KPIs & infinite client logo marquee
//   - Dual Sticky-Split Scroll-Spy Slide Stacks (Services Light + Industries Deep Espresso)
//   - Horizontal spring-eased Fleet Carousel + Filterable 12-Vehicle Catalog + Modal
//   - Interactive Pan-India Network Arcs & Seaports Map
//   - FAQ Accordion & Instant Callback Toast

(function () {
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));

  const WA_BASE = `https://wa.me/${window.COMPANY.whatsapp}?text=`;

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
     1. RENDER DATA SECTIONS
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

  function renderMarquee() {
    const track = $('#clientsMarquee');
    if (!track) return;
    const list = [...window.CLIENTS_DATA, ...window.CLIENTS_DATA];
    track.innerHTML = list.map(c => `
      <div class="client-chip">
        <span class="client-wm ${c.cls}">${c.short}</span>
        <span class="client-sub">${c.name}</span>
      </div>
    `).join('');
  }

  function renderServicesSlides() {
    const stack = $('#servicesStack');
    const jumps = $('#serviceJumpList');
    if (!stack || !jumps) return;

    jumps.innerHTML = window.SERVICES_SLIDES.map((s, i) => `
      <button type="button" class="sticky-jump-item${i === 0 ? ' is-active' : ''}" data-jump="service-slide-${i}">
        <span class="jump-idx">${s.index}</span>
        <span>${s.title}</span>
      </button>
    `).join('');

    stack.innerHTML = window.SERVICES_SLIDES.map((s, i) => {
      const href = s.href ? s.href : `${WA_BASE}${encodeURIComponent(s.msg)}`;
      const ext = s.href ? '' : 'target="_blank" rel="noopener noreferrer"';
      return `
        <article class="editorial-slide-card" id="service-slide-${i}" data-spy="service" data-idx="${i}">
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
          <div class="slide-media-frame">
            <img src="${s.image}" alt="${s.title} — Shade Transport" decoding="async" />
          </div>
          <div class="slide-caption-bar">
            <p class="slide-desc">${s.desc}</p>
            <div class="slide-tags">
              ${s.tags.map(t => `<span class="tag-pill">${t}</span>`).join('')}
            </div>
          </div>
        </article>
      `;
    }).join('');
  }

  function renderIndustriesSlides() {
    const stack = $('#industriesStack');
    const jumps = $('#industryJumpList');
    if (!stack || !jumps) return;

    jumps.innerHTML = window.INDUSTRIES_SLIDES.map((s, i) => `
      <button type="button" class="sticky-jump-item${i === 0 ? ' is-active' : ''}" data-jump="industry-slide-${i}">
        <span class="jump-idx">${s.index}</span>
        <span>${s.title}</span>
      </button>
    `).join('');

    const cards = window.INDUSTRIES_SLIDES.map((s, i) => `
      <article class="industry-slide-card" id="industry-slide-${i}" data-spy="industry" data-idx="${i}" data-jump-filter="${s.fleetFilter}">
        <div class="slide-meta-row">
          <span class="slide-index">${s.index}</span>
          <span class="slide-eyebrow-tag" style="color:rgba(255,255,255,0.48);">TAILORED LOGISTICS</span>
        </div>
        <div class="slide-title-row">
          <h3 class="slide-title">${s.title}</h3>
          <span class="slide-action-link">View Fleet →</span>
        </div>
        <div class="slide-media-frame">
          <img src="${s.image}" alt="${s.title}" decoding="async" />
        </div>
        <div class="slide-caption-bar">
          <p class="slide-desc">${s.desc}</p>
        </div>
      </article>
    `).join('');

    // Signature vibrant solid orange block at bottom of dark stack (LogiNord 00:19)
    const orangeCard = `
      <div class="orange-spotlight-card reveal">
        <div>
          <div style="font-family:var(--font-mono); font-size:0.74rem; letter-spacing:0.1em; opacity:0.86; margin-bottom:10px;">24/7 CUSTOM DISPATCH</div>
          <h3>Need urgent fleet placement across India?</h3>
          <p style="margin-top:10px;">Speak directly with our Lucknow dispatch control desk for immediate FTL, 32ft container, reefer, or ODC trailer quotes.</p>
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:12px;">
          <a href="${WA_BASE}${encodeURIComponent('Hi Shade Transport, I need urgent fleet placement. Please share rates.')}" target="_blank" rel="noopener noreferrer" class="btn-white-solid">
            Get Instant Quote →
          </a>
          <a href="tel:+919956750380" class="btn-ghost-light" style="border-color:rgba(255,255,255,0.48);">
            Call +91 9956750380
          </a>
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
     2. FLEET HORIZONTAL SLIDING CAROUSEL & 12-VEHICLE CATALOG
     ------------------------------------------------------------------- */
  let currentSlide = 0;
  let carouselTimer = null;

  function renderFleetCarousel() {
    const rail = $('#fleetSlidesRail');
    const dots = $('#fleetCarouselDots');
    if (!rail || !dots) return;

    rail.innerHTML = window.FLEET_SLIDES.map((s, i) => `
      <div class="fleet-slide-item${i === 0 ? ' is-active' : ''}" data-open-vehicle="${s.id}">
        <img src="${s.src}" alt="${s.title}" />
        <div class="fleet-slide-scrim">
          <span class="fleet-slide-tag">${s.tag}</span>
          <h3 class="fleet-slide-title">${s.title}</h3>
          <p class="fleet-slide-sub">${s.sub}</p>
        </div>
      </div>
    `).join('');

    dots.innerHTML = window.FLEET_SLIDES.map((_, i) => `
      <button type="button" class="carousel-dot${i === 0 ? ' is-active' : ''}" data-slide-to="${i}" aria-label="Go to slide ${i + 1}"></button>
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

    // Click slide to inspect vehicle modal
    rail.addEventListener('click', e => {
      const slide = e.target.closest('[data-open-vehicle]');
      if (slide) openVehicleModal(Number(slide.dataset.openVehicle));
    });

    // Auto-slide every 4.2s, pause on hover
    const startAuto = () => {
      clearInterval(carouselTimer);
      carouselTimer = setInterval(() => goToSlide(currentSlide + 1), 4200);
    };
    const wrap = $('#fleetCarousel');
    wrap?.addEventListener('mouseenter', () => clearInterval(carouselTimer));
    wrap?.addEventListener('mouseleave', startAuto);

    // Touch swipe support
    let startX = 0;
    wrap?.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
    wrap?.addEventListener('touchend', e => {
      const dx = e.changedTouches[0].clientX - startX;
      if (Math.abs(dx) > 48) goToSlide(currentSlide + (dx < 0 ? 1 : -1));
    }, { passive: true });

    startAuto();
  }

  function renderFleetCatalog(filter = 'all') {
    const grid = $('#fleetCatalogGrid');
    if (!grid) return;
    const list = filter === 'all'
      ? window.FLEET_DATA
      : window.FLEET_DATA.filter(v => v.category === filter);

    grid.innerHTML = list.map(v => `
      <article class="vehicle-card" data-vehicle-id="${v.id}">
        <div class="vehicle-card-img">
          <img src="${v.image}" alt="${v.title}" loading="lazy" />
          <span class="vehicle-badge">${v.badge}</span>
        </div>
        <div class="vehicle-card-body">
          <div class="vehicle-card-meta">
            <span>${v.index}</span>
            <span>View Specs →</span>
          </div>
          <h3>${v.title}</h3>
          <p class="vehicle-card-model">${v.model}</p>
          <div class="vehicle-card-specs">
            <span>${v.capacity}</span>
            <span style="color:var(--ink-muted); font-weight:500;">${v.dimensions}</span>
          </div>
        </div>
      </article>
    `).join('');
  }

  function initFleetFilters() {
    const bar = $('#fleetFilters');
    const grid = $('#fleetCatalogGrid');
    bar?.addEventListener('click', e => {
      const btn = e.target.closest('[data-filter]');
      if (!btn) return;
      $$('.filter-pill', bar).forEach(b => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      renderFleetCatalog(btn.dataset.filter);
    });
    grid?.addEventListener('click', e => {
      const card = e.target.closest('[data-vehicle-id]');
      if (card) openVehicleModal(Number(card.dataset.vehicleId));
    });
  }

  function openVehicleModal(id) {
    const v = window.FLEET_DATA.find(x => x.id === id);
    if (!v) return;
    $('#modalBadge').textContent = `CLASS ${v.index} · ${v.badge}`;
    $('#modalTitle').textContent = v.title;
    $('#modalBody').innerHTML = `
      <img src="${v.image}" alt="${v.model}" class="modal-hero-img" />
      <p style="font-family:var(--font-mono); font-size:0.82rem; color:var(--accent); font-weight:600; margin-bottom:6px;">${v.model}</p>
      <p style="font-size:0.92rem; color:var(--ink-muted); line-height:1.6;">${v.desc}</p>
      <div class="modal-specs">
        <div class="spec-box"><strong>Payload Capacity</strong><span>${v.capacity}</span></div>
        <div class="spec-box"><strong>Body Dimensions</strong><span>${v.dimensions}</span></div>
        <div class="spec-box"><strong>Best Suited For</strong><span>${v.bestFor}</span></div>
        <div class="spec-box"><strong>Key Corridors</strong><span>${v.routes}</span></div>
      </div>
      <div class="modal-actions">
        <a href="${WA_BASE}${encodeURIComponent(`Hi Shade Transport, I want to book the ${v.title} (${v.capacity}). Please share rates and availability.`)}" target="_blank" rel="noopener noreferrer" class="btn-whatsapp" style="flex:1;">
          Book via WhatsApp (24/7)
        </a>
        <a href="tel:+919956750380" class="btn-orange">Call Hotline</a>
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
     3. INTERACTIVE PAN-INDIA NETWORK MAP & JOURNEY TIMELINE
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
    const arcsG = $('#mapArcs');
    const nodesG = $('#mapNodes');
    if (!arcsG || !nodesG) return;

    const hub = window.NETWORK_NODES.find(n => n.id === 'lucknow');
    const nodes = getFilteredNodes();

    if (!nodes.some(n => n.id === selectedNodeId)) {
      selectedNodeId = nodes.find(n => n.id !== 'lucknow')?.id || 'lucknow';
    }

    arcsG.innerHTML = nodes.filter(n => n.id !== 'lucknow').map(n => {
      const mx = (hub.x + n.x) / 2;
      const my = (hub.y + n.y) / 2 - 22;
      const isAct = n.id === selectedNodeId;
      return `<path class="route-arc${isAct ? ' is-active' : ''}" d="M${hub.x},${hub.y} Q${mx},${my} ${n.x},${n.y}" />`;
    }).join('');

    nodesG.innerHTML = nodes.map(n => {
      const isHub = n.type === 'hub';
      const isPort = n.type === 'port';
      const isAct = n.id === selectedNodeId;
      const r = isHub ? 8.5 : (isAct ? 7 : 5);
      const fill = isHub ? '#FFFFFF' : (isPort ? '#FFB020' : '#F2541B');
      const showLabel = isHub || isAct || ['delhi', 'mumbai', 'kolkata', 'bengaluru', 'chennai', 'mundra', 'guwahati'].includes(n.id);
      return `
        <g data-node-id="${n.id}">
          ${isAct || isHub ? `<circle cx="${n.x}" cy="${n.y}" r="${r + 6}" fill="rgba(242,84,27,0.22)" />` : ''}
          <circle class="node-dot" cx="${n.x}" cy="${n.y}" r="${r}" fill="${fill}" stroke="#1B0B05" stroke-width="1.5" />
          ${showLabel ? `<text class="node-label" x="${n.x + 11}" y="${n.y + 3}" ${isAct || isHub ? 'style="fill:#FFFFFF;font-weight:700;"' : ''}>${n.name}</text>` : ''}
        </g>
      `;
    }).join('');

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
        <p style="margin-top:8px; font-size:0.9rem; color:var(--ink-light-muted); line-height:1.55;">
          ${node.corridor}
        </p>
      </div>
      <div class="node-metrics">
        <div class="node-metric">
          <strong>${node.distance === 0 ? 'HQ' : node.distance + ' km'}</strong>
          <span>From Lucknow Hub</span>
        </div>
        <div class="node-metric">
          <strong>${node.time}</strong>
          <span>Est. Transit Window</span>
        </div>
      </div>
      <div>
        <div style="font-family:var(--font-mono); font-size:0.7rem; color:var(--ink-light-subtle); letter-spacing:0.08em; margin-bottom:10px;">QUICK CORRIDOR SELECT</div>
        <div class="node-quick-pills">
          ${quickList.map(n => `
            <button type="button" class="node-quick-pill${n.id === selectedNodeId ? ' is-active' : ''}" data-pick-node="${n.id}">${n.name}</button>
          `).join('')}
        </div>
      </div>
      <a href="${WA_BASE}${encodeURIComponent(`Hi Shade Transport, please share freight rates from Lucknow to ${node.fullName}.`)}" target="_blank" rel="noopener noreferrer" class="btn-orange" style="width:fit-content;">
        <span>Quote Lucknow → ${node.name}</span>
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

  function renderTimeline() {
    const el = $('#journeyTimeline');
    if (!el) return;
    el.innerHTML = window.JOURNEY_MILESTONES.map((m, i) => `
      <div class="timeline-item reveal reveal-delay-${(i % 4) + 1}">
        <div class="timeline-year">${m.year}</div>
        <h4>${m.title}</h4>
        <p>${m.desc}</p>
      </div>
    `).join('');
  }

  /* -------------------------------------------------------------------
     4. REVIEWS, DIRECTORS & FAQ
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
     5. SCROLL CHOREOGRAPHY: Parallax, Progress, Reveals, Sticky Spy
     ------------------------------------------------------------------- */
  function initScrollEffects() {
    const header = $('#siteHeader');
    const progress = $('#scrollProgress');
    const heroBg = $('#heroParallax');

    let ticking = false;
    function updateScroll() {
      const y = window.scrollY;
      const docH = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docH > 0 ? Math.min(1, y / docH) : 0;

      if (progress) progress.style.transform = `scaleX(${ratio})`;
      if (header) header.classList.toggle('is-scrolled', y > 48);
      if (heroBg && y < window.innerHeight * 1.2) {
        heroBg.style.transform = `translate3d(0, ${y * 0.28}px, 0)`;
      }
      ticking = false;
    }

    window.addEventListener('scroll', () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    }, { passive: true });
    updateScroll();

    // Reveal Observer for cards & headings
    const revealObs = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    $$('.reveal, .editorial-slide-card, .industry-slide-card').forEach(el => revealObs.observe(el));

    // Sticky Slide-Stack Scroll-Spy (updates counter + progress bar!)
    const spyObs = new IntersectionObserver(entries => {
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
    }, { rootMargin: '-38% 0px -42% 0px', threshold: 0.01 });

    $$('[data-spy]').forEach(el => spyObs.observe(el));

    // Jump buttons
    document.addEventListener('click', e => {
      const jump = e.target.closest('[data-jump]');
      if (jump) {
        const target = document.getElementById(jump.dataset.jump);
        target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      const filterCard = e.target.closest('[data-jump-filter]');
      if (filterCard) {
        const f = filterCard.dataset.jumpFilter;
        const slideMap = { container: 1, specialized: 2, heavy: 0, light: 3, mini: 4 };
        const targetIdx = slideMap[f] ?? 0;
        const dot = $(`#fleetCarouselDots [data-slide-to="${targetIdx}"]`);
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
     6. GLOBAL UI: Mobile Menu, Modal Close, Callback Form, Esc Key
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
      showToast(`Thank you! Redirecting dispatch callback for ${val}…`);
      setTimeout(() => {
        window.open(`${WA_BASE}${encodeURIComponent(`Hi Shade Transport, please call me back regarding freight rates. Contact: ${val}`)}`, '_blank', 'noopener');
      }, 650);
    });
  }

  /* -------------------------------------------------------------------
     BOOT
     ------------------------------------------------------------------- */
  renderKPIs();
  renderMarquee();
  renderServicesSlides();
  renderIndustriesSlides();
  renderWhyFeatures();
  renderFleetCarousel();
  renderMap();
  initMapEvents();
  renderTimeline();
  renderReviews();
  renderDirectors();
  renderFAQ();
  initScrollEffects();
  initUI();
})();
