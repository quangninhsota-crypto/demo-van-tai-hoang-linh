/* ==========================================================================
   XE KHÁCH HOÀNG LINH — TRANSPORT INTERACTION CONTROLLER
   Reads sample data cleanly from window.HOANG_LINH_DATA (data.sample.js)
   ========================================================================== */

(() => {
  'use strict';

  const DATA = window.HOANG_LINH_DATA;
  if (!DATA) return;

  /* ---------- Utilities ---------- */
  const formatISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const formatVN = (iso) => (iso ? iso.split('-').reverse().join('/') : '');
  const norm = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd').trim();

  /* ---------- Elements ---------- */
  const originInput = document.getElementById('originInput');
  const destinationInput = document.getElementById('destinationInput');
  const dateInput = document.getElementById('dateInput');
  const guestsBtn = document.getElementById('guestsBtn');
  const guestsInput = document.getElementById('guestsInput');
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (dateInput) {
    dateInput.min = formatISO(today);
    dateInput.value = formatISO(today);
  }

  /* ---------- Quick 2-Way Stop Chips (Quận 7 · Nhà Bè · Cần Giờ · Nhơn Trạch – Long Thành · Đà Lạt) ---------- */
  const quickHubChips = document.getElementById('quickHubChips');
  if (quickHubChips) {
    const allQuick = [
      ...DATA.STOPS.map((d) => ({ label: d.short, value: d.name, isMid: d.zone === 'mid' })),
      { label: 'Đà Lạt', value: DATA.DESTINATIONS[0].name, isReturn: true }
    ];
    quickHubChips.innerHTML = allQuick
      .map(
        (d) => `<button type="button" class="hub-chip" data-origin="${d.value}" data-return="${d.isReturn ? '1' : '0'}">${d.label}</button>`
      )
      .join('');
    quickHubChips.addEventListener('click', (e) => {
      const btn = e.target.closest('.hub-chip');
      if (!btn) return;
      if (btn.dataset.return === '1') {
        originInput.value = DATA.DESTINATIONS[0].name;
        destinationInput.value = DATA.STOPS[0].name;
      } else {
        originInput.value = btn.dataset.origin;
        destinationInput.value = DATA.DESTINATIONS[0].name;
      }
      clearErr('originGroup', 'originError');
      clearErr('destinationGroup', 'destinationError');
    });
  }

  /* ---------- Render 4 Two-Way Stops Rail (Quận 7 · Nhà Bè · Cần Giờ · Nhơn Trạch – Long Thành) ---------- */
  const depotsRail = document.getElementById('bai-xe');
  if (depotsRail) {
    depotsRail.innerHTML = DATA.STOPS.map(
      (d, idx) => `
      <div class="depot-stop">
        <span class="depot-num">0${idx + 1}</span>
        <div>
          <h3>${d.zone === 'mid' ? d.short : `Điểm đón/trả ${d.short}`}</h3>
          <p>${d.gateway}</p>
        </div>
      </div>`
    ).join('');
  }

  /* ---------- Guest Stepper ---------- */
  let guestCount = 1;
  const updateGuests = () => {
    guestsInput.value = String(guestCount);
    guestsBtn.textContent = `${guestCount} khách`;
  };
  document.getElementById('guestDec')?.addEventListener('click', () => {
    if (guestCount > 1) { guestCount -= 1; updateGuests(); }
  });
  document.getElementById('guestInc')?.addEventListener('click', () => {
    if (guestCount < 45) { guestCount += 1; updateGuests(); }
  });

  /* ---------- Inline Validation ---------- */
  function setErr(groupId, errId, msg) {
    const g = document.getElementById(groupId);
    const e = document.getElementById(errId);
    if (!g || !e) return;
    g.classList.add('has-error');
    g.querySelector('input')?.setAttribute('aria-invalid', 'true');
    e.textContent = msg;
  }

  function clearErr(groupId, errId) {
    const g = document.getElementById(groupId);
    const e = document.getElementById(errId);
    if (!g || !e) return;
    g.classList.remove('has-error');
    g.querySelector('input')?.removeAttribute('aria-invalid');
    e.textContent = '';
  }

  /* ---------- Autocomplete ---------- */
  function bindAutocomplete(inputEl, panelEl, items, groupId, errId) {
    if (!inputEl || !panelEl) return;
    const render = (q) => {
      const nq = norm(q);
      const list = nq ? items.filter((it) => norm(it.name + ' ' + (it.sub || '')).includes(nq)) : items;
      const shown = list.length ? list : items;
      panelEl.innerHTML = shown
        .map(
          (it) => `<button type="button" class="suggestion-option" role="option" data-val="${it.name}">
            <span class="suggestion-title">${it.name}</span>
            <span class="suggestion-sub">${it.sub}</span>
          </button>`
        )
        .join('');
      panelEl.hidden = false;
      inputEl.setAttribute('aria-expanded', 'true');
    };
    const close = () => {
      panelEl.hidden = true;
      inputEl.setAttribute('aria-expanded', 'false');
    };
    inputEl.addEventListener('focus', () => render(''));
    inputEl.addEventListener('input', () => { clearErr(groupId, errId); render(inputEl.value); });
    panelEl.addEventListener('mousedown', (e) => {
      const opt = e.target.closest('.suggestion-option');
      if (!opt) return;
      e.preventDefault();
      inputEl.value = opt.dataset.val;
      clearErr(groupId, errId);
      close();
    });
    document.addEventListener('click', (e) => {
      if (!panelEl.contains(e.target) && e.target !== inputEl) close();
    });
  }

  const allTwoWayPlaces = [
    ...DATA.STOPS.map((d) => ({ name: d.name, sub: d.gateway })),
    ...DATA.DESTINATIONS.map((d) => ({ name: d.name, sub: `${d.highway} · ${d.duration}` }))
  ];

  bindAutocomplete(originInput, document.getElementById('originSuggestions'), allTwoWayPlaces, 'originGroup', 'originError');
  bindAutocomplete(destinationInput, document.getElementById('destinationSuggestions'), allTwoWayPlaces, 'destinationGroup', 'destinationError');

  /* ---------- Swap Origin & Destination ---------- */
  document.getElementById('swapBtn')?.addEventListener('click', () => {
    const tmp = originInput.value;
    originInput.value = destinationInput.value;
    destinationInput.value = tmp;
    clearErr('originGroup', 'originError');
    clearErr('destinationGroup', 'destinationError');
  });

  /* ---------- Animated Route Map Path Switcher (Q7 · Nhà Bè · Cần Giờ ⇄ Nhơn Trạch – Long Thành ⇄ Đà Lạt) ---------- */
  const HUB_Y = { 'quan-7': 114, 'nha-be': 210, 'can-gio': 306 };
  const DEST_Y = { dalat: 126, ductrong: 210, baoloc: 294 };
  let activeMapHub = 'quan-7';
  let activeMapDest = 'dalat';
  const activeMotionPath = document.getElementById('activeMotionPath');

  function updateAnimatedRoute() {
    if (!activeMotionPath) return;
    const hy = HUB_Y[activeMapHub] || 114;
    const dy = DEST_Y[activeMapDest] || 126;
    const d = `M264 ${hy} C350 ${hy}, 382 210, 456 210 L760 210 C826 210, 845 ${dy}, 892 ${dy}`;
    activeMotionPath.setAttribute('d', d);

    document.querySelectorAll('[data-map-hub]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.mapHub === activeMapHub);
    });
    document.querySelectorAll('[data-map-dest]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.mapDest === activeMapDest);
    });
  }

  document.querySelectorAll('[data-map-hub]').forEach((node) => {
    const select = () => {
      activeMapHub = node.dataset.mapHub;
      updateAnimatedRoute();
      const stopObj = DATA.STOPS.find((x) => x.id === activeMapHub);
      if (stopObj) originInput.value = stopObj.name;
    };
    node.addEventListener('click', select);
    node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); } });
  });

  document.querySelectorAll('[data-map-mid]').forEach((node) => {
    const selectMid = () => {
      const midObj = DATA.STOPS.find((x) => x.zone === 'mid');
      if (midObj) originInput.value = midObj.name;
      renderTicketBoard('mid');
      document.getElementById('chuyen-xe')?.scrollIntoView({ behavior: 'smooth' });
    };
    node.addEventListener('click', selectMid);
    node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); selectMid(); } });
  });

  document.querySelectorAll('[data-mobile-stop]').forEach((btn) => {
    btn.addEventListener('click', () => {
      originInput.value = btn.dataset.mobileStop;
      document.querySelectorAll('[data-mobile-stop]').forEach((b) => b.classList.toggle('is-active', b === btn));
      document.getElementById('tim-chuyen')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  document.querySelectorAll('[data-map-dest]').forEach((node) => {
    const select = () => {
      activeMapDest = node.dataset.mapDest;
      updateAnimatedRoute();
      const destObj = DATA.DESTINATIONS.find((x) => x.id === activeMapDest);
      if (destObj) destinationInput.value = destObj.name;
    };
    node.addEventListener('click', select);
    node.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(); } });
  });

  /* ---------- Departure Ticket Board (2-Way + Middle Hub Filter) ---------- */
  const ticketBoard = document.getElementById('ticketBoard');
  const filterPills = document.querySelectorAll('.filter-pill');

  function renderTicketBoard(dirFilter = 'all') {
    if (!ticketBoard) return;
    filterPills.forEach((p) => {
      const act = p.dataset.filter === dirFilter;
      p.classList.toggle('is-active', act);
      p.setAttribute('aria-selected', String(act));
    });

    const filtered = dirFilter === 'all' ? DATA.TRIPS : DATA.TRIPS.filter((t) => (t.tags || [t.direction]).includes(dirFilter));

    ticketBoard.innerHTML = filtered
      .map(
        (t) => `
      <article class="trip-ticket">
        <div class="tt-route">
          <div class="tt-point">
            <span class="tt-time">${t.departTime}</span>
            <span class="tt-station">${t.originShort}</span>
          </div>
          <div class="tt-line">
            <span class="tt-duration"><svg class="ic" width="14" height="14" aria-hidden="true"><use href="#ic-clock"/></svg>${t.duration}</span>
            <span class="tt-track" aria-hidden="true"></span>
            <span class="tt-highway">${t.via}</span>
          </div>
          <div class="tt-point">
            <span class="tt-time">${t.arriveTime}</span>
            <span class="tt-station">${t.destShort}</span>
          </div>
        </div>

        <div class="tt-specs">
          <span class="tt-spec-item"><svg class="ic" width="16" height="16" aria-hidden="true"><use href="#ic-bus"/></svg>${t.vehicleLabel}</span>
          <span class="tt-spec-item"><svg class="ic" width="16" height="16" aria-hidden="true"><use href="#ic-luggage"/></svg>${t.luggage}</span>
          <span class="tt-spec-item"><svg class="ic" width="16" height="16" aria-hidden="true"><use href="#ic-pin"/></svg>Đón &amp; trả 2 chiều</span>
        </div>

        <div class="tt-stub">
          <div class="tt-price">
            <small>Giá mẫu</small>
            <strong>${t.price}</strong>
          </div>
          <button type="button" class="btn btn-outline-dark tt-action-btn" data-pick-trip="${t.id}">Chọn vé</button>
        </div>
      </article>`
      )
      .join('');

    ticketBoard.querySelectorAll('[data-pick-trip]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const trip = DATA.TRIPS.find((x) => x.id === btn.dataset.pickTrip);
        if (!trip) return;
        originInput.value = trip.origin;
        destinationInput.value = trip.destination;
        openBookingModal({
          origin: trip.origin,
          destination: trip.destination,
          date: dateInput.value,
          guests: guestCount,
          time: trip.departTime,
          vehicle: trip.vehicleLabel,
          price: trip.price
        });
      });
    });
  }

  filterPills.forEach((pill) => {
    pill.addEventListener('click', () => renderTicketBoard(pill.dataset.filter));
  });
  renderTicketBoard('all');

  /* ---------- Interactive Fleet Photo Switcher & Visual Seat / Berth Deck Map ---------- */
  let currentFleetKey = 'sleeper34';
  let currentDeck = 'lower';
  let pickedSeatCode = null;

  const fleetImg = document.getElementById('fleetHeroImg');
  const fleetTitle = document.getElementById('fleetTitle');
  const fleetSubtitle = document.getElementById('fleetSubtitle');
  const fleetSpecs = document.getElementById('fleetSpecs');
  const seatMapNote = document.getElementById('seatMapNote');
  const deckSwitch = document.getElementById('deckSwitch');
  const seatGrid = document.getElementById('seatGrid');
  const pickedSeatLabel = document.getElementById('pickedSeatLabel');

  function renderSeatGrid(fleet) {
    if (!seatGrid) return;
    seatGrid.className = `seat-grid layout-${fleet.layoutType}`;

    if (fleet.layoutType === 'sleeper') {
      deckSwitch.hidden = false;
      const list = fleet.decks[currentDeck];
      seatGrid.innerHTML = list
        .map(
          (s) => `<button type="button" class="seat-btn ${pickedSeatCode === s.code ? 'is-picked' : ''}" data-seat="${s.code}" ${s.status === 'booked' ? 'disabled' : ''}>${s.code}</button>`
        )
        .join('');
    } else if (fleet.layoutType === 'limo') {
      deckSwitch.hidden = true;
      // Render 5 rows x 4 columns placing aisle cleanly
      const cells = [];
      for (let r = 1; r <= 5; r++) {
        for (let c = 1; c <= 4; c++) {
          const seat = fleet.seats.find((s) => s.row === r && s.col === c);
          if (seat) {
            cells.push(`<button type="button" class="seat-btn ${pickedSeatCode === seat.code ? 'is-picked' : ''}" data-seat="${seat.code}" ${seat.status === 'booked' ? 'disabled' : ''}>${seat.code}</button>`);
          } else {
            cells.push(`<span class="seat-aisle" aria-hidden="true"></span>`);
          }
        }
      }
      seatGrid.innerHTML = cells.join('');
    } else {
      deckSwitch.hidden = true;
      seatGrid.innerHTML = fleet.seats
        .map(
          (s) => `<button type="button" class="seat-btn ${pickedSeatCode === s.code ? 'is-picked' : ''}" data-seat="${s.code}" ${s.status === 'booked' ? 'disabled' : ''}>${s.code}</button>`
        )
        .join('');
    }

    seatGrid.querySelectorAll('.seat-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        pickedSeatCode = btn.dataset.seat;
        const deckTxt = fleet.layoutType === 'sleeper' ? (currentDeck === 'lower' ? ' · Tầng dưới' : ' · Tầng trên') : '';
        pickedSeatLabel.textContent = `${pickedSeatCode}${deckTxt} (${fleet.tabLabel})`;
        renderSeatGrid(fleet);
      });
    });
  }

  function selectFleet(key) {
    const fleet = DATA.FLEET[key];
    if (!fleet) return;
    currentFleetKey = key;
    pickedSeatCode = null;
    pickedSeatLabel.textContent = 'Chưa chọn vị trí';

    document.querySelectorAll('.cap-tab').forEach((tab) => {
      const act = tab.dataset.fleet === key;
      tab.classList.toggle('is-active', act);
      tab.setAttribute('aria-selected', String(act));
    });

    fleetImg.src = fleet.image;
    fleetImg.alt = fleet.title;
    fleetImg.classList.toggle('is-cover', fleet.imageFit === 'cover');
    fleetTitle.textContent = fleet.title;
    fleetSubtitle.textContent = fleet.subtitle;
    seatMapNote.textContent = fleet.deckNote;

    fleetSpecs.innerHTML = `
      <div class="fleet-spec-item"><svg class="ic" width="18" height="18"><use href="#ic-bus"/></svg><span>${fleet.specs.vehicle}</span></div>
      <div class="fleet-spec-item"><svg class="ic" width="18" height="18"><use href="#ic-clock"/></svg><span>${fleet.specs.schedule}</span></div>
      <div class="fleet-spec-item"><svg class="ic" width="18" height="18"><use href="#ic-luggage"/></svg><span>${fleet.specs.luggage}</span></div>
      <div class="fleet-spec-item"><svg class="ic" width="18" height="18"><use href="#ic-pin"/></svg><span>${fleet.specs.pickup}</span></div>
    `;

    renderSeatGrid(fleet);
  }

  document.querySelectorAll('.cap-tab').forEach((tab) => {
    tab.addEventListener('click', () => selectFleet(tab.dataset.fleet));
  });

  document.querySelectorAll('.deck-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentDeck = btn.dataset.deck;
      document.querySelectorAll('.deck-btn').forEach((b) => b.classList.toggle('is-active', b === btn));
      renderSeatGrid(DATA.FLEET[currentFleetKey]);
    });
  });

  document.getElementById('bookWithSeatBtn')?.addEventListener('click', () => {
    const fleet = DATA.FLEET[currentFleetKey];
    openBookingModal({
      origin: originInput.value.trim() || DATA.STOPS[0].name,
      destination: destinationInput.value.trim() || DATA.DESTINATIONS[0].name,
      date: dateInput.value,
      guests: guestCount,
      vehicle: fleet.title,
      seat: pickedSeatCode || 'Để nhà xe sắp xếp'
    });
  });

  selectFleet('sleeper34');

  /* ---------- Search Ticket Form Submit ---------- */
  document.getElementById('tripSearchForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    let ok = true;
    const orig = originInput.value.trim();
    const dest = destinationInput.value.trim();
    const dt = dateInput.value;

    clearErr('originGroup', 'originError');
    clearErr('destinationGroup', 'destinationError');
    clearErr('dateGroup', 'dateError');

    if (!orig) { setErr('originGroup', 'originError', 'Vui lòng chọn điểm xuất phát.'); ok = false; }
    if (!dest) { setErr('destinationGroup', 'destinationError', 'Vui lòng chọn điểm trả khách.'); ok = false; }
    if (orig && dest && norm(orig) === norm(dest)) {
      setErr('destinationGroup', 'destinationError', 'Điểm đến không được trùng điểm đi.');
      ok = false;
    }
    if (!dt || dt < formatISO(today)) {
      setErr('dateGroup', 'dateError', 'Vui lòng chọn ngày từ hôm nay trở đi.');
      ok = false;
    }

    if (!ok) {
      document.querySelector('.has-error input')?.focus();
      return;
    }

    openBookingModal({ origin: orig, destination: dest, date: dt, guests: guestCount });
  });

  /* ---------- Booking Modal (Front-end Demo) ---------- */
  const modalBackdrop = document.getElementById('bookingModal');
  const modalSummary = document.getElementById('modalSummary');
  const modalBody = document.getElementById('modalBody');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function openBookingModal(info) {
    modalSummary.innerHTML = `
      <strong>${info.origin}</strong> → <strong>${info.destination}</strong><br>
      Ngày đi: <strong>${formatVN(info.date)}</strong> · Số khách: <strong>${info.guests} khách</strong>
      ${info.vehicle ? `<br>Dòng xe: <strong>${info.vehicle}</strong>` : ''}
      ${info.time ? ` · Giờ mẫu: <strong>${info.time}</strong>` : ''}
      ${info.seat ? ` · Vị trí: <strong>${info.seat}</strong>` : ''}
    `;

    modalBody.innerHTML = `
      <form id="confirmForm" class="booking-confirm-form" novalidate>
        <div class="field-group" id="mNameG">
          <label for="mName" class="field-label">Họ và tên</label>
          <input type="text" id="mName" class="field-input" style="padding-left:14px;" placeholder="Nhập họ tên">
          <p class="field-error" id="mNameE" role="alert"></p>
        </div>
        <div class="field-group" id="mPhoneG">
          <label for="mPhone" class="field-label">Số điện thoại / Zalo</label>
          <input type="tel" id="mPhone" class="field-input" style="padding-left:14px;" placeholder="09xx xxx xxx">
          <p class="field-error" id="mPhoneE" role="alert"></p>
        </div>
        <div class="full-span">
          <button type="submit" class="btn btn-cta" style="width:100%;">Gửi yêu cầu giữ chỗ (Bản mẫu front-end)</button>
        </div>
      </form>
    `;

    document.getElementById('confirmForm').addEventListener('submit', (ev) => {
      ev.preventDefault();
      const nameEl = document.getElementById('mName');
      const phoneEl = document.getElementById('mPhone');
      clearErr('mNameG', 'mNameE');
      clearErr('mPhoneG', 'mPhoneE');
      let valid = true;
      if (!nameEl.value.trim()) { setErr('mNameG', 'mNameE', 'Vui lòng nhập họ tên.'); valid = false; }
      if (!/^0\d{9,10}$/.test(phoneEl.value.replace(/\s+/g, ''))) {
        setErr('mPhoneG', 'mPhoneE', 'Số điện thoại cần 10–11 chữ số.');
        valid = false;
      }
      if (!valid) return;
      modalBody.innerHTML = `
        <div class="booking-success-box" role="status">
          <h3>Đã ghi nhận yêu cầu giữ chỗ (Demo front-end)</h3>
          <p style="margin:0;">Thông tin của <strong>${nameEl.value.trim()}</strong> (${phoneEl.value.trim()}) đã sẵn sàng kết nối hệ thống điều phối. Liên hệ nhanh qua Hotline <strong>0982 92 60 79</strong>.</p>
        </div>
      `;
    });

    modalBackdrop.hidden = false;
    document.body.style.overflow = 'hidden';
    modalCloseBtn.focus();
  }

  const closeModal = () => { modalBackdrop.hidden = true; document.body.style.overflow = ''; };
  modalCloseBtn?.addEventListener('click', closeModal);
  modalBackdrop?.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modalBackdrop.hidden) closeModal(); });

  /* ---------- Render Collapsed FAQ from Data ---------- */
  const faqList = document.getElementById('faqList');
  if (faqList) {
    faqList.innerHTML = DATA.FAQS.map(
      (item, idx) => `
      <div class="faq-item">
        <h3>
          <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-p-${idx}">
            <span>${item.q}</span>
            <span class="faq-plus" aria-hidden="true"></span>
          </button>
        </h3>
        <div class="faq-panel" id="faq-p-${idx}" hidden><p>${item.a}</p></div>
      </div>`
    ).join('');

    faqList.querySelectorAll('.faq-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.closest('.faq-item');
        const panel = document.getElementById(btn.getAttribute('aria-controls'));
        const open = btn.getAttribute('aria-expanded') !== 'true';
        faqList.querySelectorAll('.faq-item').forEach((o) => {
          const ob = o.querySelector('.faq-trigger');
          o.classList.remove('is-open');
          ob.setAttribute('aria-expanded', 'false');
          document.getElementById(ob.getAttribute('aria-controls')).hidden = true;
        });
        if (open) {
          item.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          panel.hidden = false;
        }
      });
    });
  }

  /* ---------- Mobile Drawer ---------- */
  const menuToggle = document.getElementById('mobileMenuToggle');
  const menuClose = document.getElementById('mobileMenuClose');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const closeDrawer = () => {
    if (!mobileDrawer) return;
    mobileDrawer.hidden = true;
    menuToggle?.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  };
  menuToggle?.addEventListener('click', () => {
    mobileDrawer.hidden = false;
    menuToggle.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  });
  menuClose?.addEventListener('click', closeDrawer);
  mobileDrawer?.addEventListener('click', (e) => { if (e.target === mobileDrawer) closeDrawer(); });
  mobileDrawer?.querySelectorAll('a').forEach((a) => a.addEventListener('click', closeDrawer));

  /* ---------- Scroll-linked Route Rail ---------- */
  const railStops = Array.from(document.querySelectorAll('.rail-stop'));
  const railFill = document.getElementById('routeRailFill');
  const stopSections = railStops.map((s) => document.getElementById(s.dataset.stop)).filter(Boolean);

  function updateScrollRail() {
    if (!railFill || !stopSections.length) return;
    const scrollMid = window.scrollY + window.innerHeight * 0.35;
    let activeIdx = 0;
    stopSections.forEach((sec, i) => {
      if (sec.offsetTop <= scrollMid) activeIdx = i;
    });
    railStops.forEach((stop, i) => {
      stop.classList.toggle('is-active', i === activeIdx);
      stop.classList.toggle('is-passed', i < activeIdx);
    });
    const pct = (activeIdx / Math.max(1, railStops.length - 1)) * 100;
    railFill.style.height = `${pct}%`;
  }
  window.addEventListener('scroll', updateScrollRail, { passive: true });
  updateScrollRail();

  /* ---------- Auto-playing Full-screen Hero Slider ---------- */
  const heroSlides = Array.from(document.querySelectorAll('.hero-slide'));
  const sliderDots = Array.from(document.querySelectorAll('.slider-dot'));
  const heroBanner = document.getElementById('banner');
  let slideIdx = 0;
  let slideTimer = null;
  const reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function showSlide(nextIdx) {
    if (!heroSlides.length) return;
    slideIdx = (nextIdx + heroSlides.length) % heroSlides.length;
    heroSlides.forEach((el, i) => {
      const act = i === slideIdx;
      el.classList.toggle('is-active', act);
      el.setAttribute('aria-hidden', String(!act));
    });
    sliderDots.forEach((dot, i) => {
      const act = i === slideIdx;
      dot.classList.toggle('is-active', act);
      dot.setAttribute('aria-selected', String(act));
    });
  }

  function startAutoSlide() {
    if (reduceMotion || heroSlides.length < 2) return;
    stopAutoSlide();
    slideTimer = window.setInterval(() => showSlide(slideIdx + 1), 5200);
  }

  function stopAutoSlide() {
    if (slideTimer) {
      window.clearInterval(slideTimer);
      slideTimer = null;
    }
  }

  if (heroSlides.length) {
    sliderDots.forEach((dot) => {
      dot.addEventListener('click', () => {
        showSlide(Number(dot.dataset.goSlide));
        startAutoSlide();
      });
    });
    document.getElementById('heroPrev')?.addEventListener('click', () => {
      showSlide(slideIdx - 1);
      startAutoSlide();
    });
    document.getElementById('heroNext')?.addEventListener('click', () => {
      showSlide(slideIdx + 1);
      startAutoSlide();
    });
    heroBanner?.addEventListener('mouseenter', stopAutoSlide);
    heroBanner?.addEventListener('mouseleave', startAutoSlide);
    startAutoSlide();
  }

  /* ---------- Gentle Scroll Reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries, o) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add('is-visible');
            o.unobserve(en.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '0px' }
    );
    revealEls.forEach((el) => obs.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
