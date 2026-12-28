document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. ASSEMBLED ESP32 DRONE CATALOG DATA
     ========================================================= */
  const droneCatalog = {
    'AUREON Nano X1': [
      {
        category: 'bnf',
        label: 'Nano X1 — App-Controlled Edition (BNF)',
        badge: 'IN STOCK • READY TO FLY',
        tag: 'ESP32-C3 • 68G MICRO',
        image: 'nano-x1-bnf.jpg',
        description:
          'Palm-sized 68g indoor/outdoor micro quad powered by ESP32-C3. Pre-assembled with 6-axis IMU, altitude hold, and smartphone Wi-Fi joystick control.',
        hardwareCost: 2490,
        calibrationCost: 400,
        inStock: true
      },
      {
        category: 'rtf',
        label: 'Nano X1 — Complete Starter Kit (RTF)',
        badge: 'IN STOCK • BEST FOR BEGINNERS',
        tag: 'RTF + ESP-NOW TX',
        image: 'nano-x1-rtf.jpg',
        description:
          'Includes assembled Nano X1 drone, ergonomic ESP-NOW physical dual-stick transmitter, 2x 650mAh LiPo batteries, USB-C dual charger, and spare props.',
        hardwareCost: 3690,
        calibrationCost: 500,
        inStock: true
      }
    ],
    'SkyHawk S3 FPV': [
      {
        category: 'bnf',
        label: 'SkyHawk S3 — Drone Unit Only (BNF)',
        badge: 'IN STOCK • READY TO FLY',
        tag: 'ESP32-S3 • 3" QUAD',
        image: 'skyhawk-s3-bnf.jpg',
        description:
          'High-agility 3-inch freestyle quad with dual-core ESP32-S3, brushless 1404 motors, and low-latency Wi-Fi/WebRTC live HD camera feed to your phone.',
        hardwareCost: 5490,
        calibrationCost: 700,
        inStock: true
      },
      {
        category: 'rtf',
        label: 'SkyHawk S3 — Complete FPV Flight Kit (RTF)',
        badge: 'IN STOCK • READY TO FLY',
        tag: 'RTF + FPV KIT',
        image: 'skyhawk-s3-rtf.jpg',
        description:
          'Fully assembled SkyHawk S3 paired with long-range ESP-NOW gamepad controller, smartphone FPV visor mount, 2x 3S 850mAh LiPo packs, and balance charger.',
        hardwareCost: 7490,
        calibrationCost: 800,
        inStock: true
      },
      {
        category: 'pro',
        label: 'SkyHawk S3 — Pro Telemetry & ELRS Edition',
        badge: 'IN STOCK • LIMITED BATCH',
        tag: 'ELRS + BLACKBOX',
        image: 'skyhawk-s3-pro.jpg',
        description:
          'Upgraded with ExpressLRS 2.4GHz receiver, blackbox flight logging SD module, and custom Acro/Angle PID flight profiles pre-flashed.',
        hardwareCost: 8690,
        calibrationCost: 900,
        inStock: true
      }
    ],
    'CineWhoop C2': [
      {
        category: 'rtf',
        label: 'CineWhoop C2 — Ducted 1080p Creator Kit (RTF)',
        badge: 'IN STOCK • READY TO FLY',
        tag: 'DUCTED • 1080P DVR',
        image: 'cinewhoop-c2-rtf.jpg',
        description:
          'Propeller-guarded indoor/outdoor cinema drone with ESP32-S3, optical flow hover lock, onboard 1080p DVR camera, and dedicated handheld controller.',
        hardwareCost: 6890,
        calibrationCost: 800,
        inStock: true
      },
      {
        category: 'pro',
        label: 'CineWhoop C2 — Studio Dual-Battery Bundle',
        badge: 'IN STOCK • READY TO FLY',
        tag: '3X 4S + ND CASE',
        image: 'cinewhoop-c2-pro.jpg',
        description:
          'Includes CineWhoop C2, 3x high-discharge 4S LiPo packs, ND filter set, hard-shell waterproof carrying case, and pre-tuned smooth cinematic rates.',
        hardwareCost: 8990,
        calibrationCost: 900,
        inStock: true
      }
    ],
    'Ranger LR-Pro': [
      {
        category: 'rtf',
        label: 'Ranger LR-Pro — GPS & Return-to-Home Kit (RTF)',
        badge: 'IN STOCK • READY TO FLY',
        tag: '5" • M10 GPS + RTH',
        image: 'ranger-lr-rtf.jpg',
        description:
          '5-inch long-range cruiser equipped with ESP32-S3, M10 GPS/GLONASS, digital compass, barometer, automated Return-to-Home (RTH), and 2.5km telemetry.',
        hardwareCost: 9800,
        calibrationCost: 1100,
        inStock: true
      },
      {
        category: 'pro',
        label: 'Ranger LR-Pro — Autonomous Waypoint Edition',
        badge: 'IN STOCK • READY TO FLY',
        tag: 'MAVLINK • 28M FLIGHT',
        image: 'ranger-lr-pro.jpg',
        description:
          'Pre-configured with MAVLink/Web-GCS mission planner support, Li-Ion endurance pack (28-min flight time), and ground-station telemetry transceiver.',
        hardwareCost: 12200,
        calibrationCost: 1200,
        inStock: true
      }
    ],
    'HeavyLift V4': [
      {
        category: 'pro',
        label: 'HeavyLift V4 — Payload & Research Platform (RTF)',
        badge: 'BUILT TO ORDER (2–3 DAYS)',
        tag: '7" • 1.2KG PAYLOAD',
        image: 'heavylift-v4.jpg',
        description:
          'Carbon-fiber 7-inch utility quad with ESP32-S3 Octo-PWM flight controller, 1.2kg payload capacity, servo drop trigger, and exposed UART/I2C expansion ports.',
        hardwareCost: 14900,
        calibrationCost: 1500,
        inStock: true
      }
    ]
  };

  /* =========================================================
     2. ESP32 FIRMWARE RELEASES DATA
     ========================================================= */
  const firmwareReleases = [
    {
      id: 'fw-nanox1',
      model: 'AUREON Nano X1',
      chipset: 'ESP32-C3',
      version: 'v2.4.1-stable',
      releaseDate: 'Dec 2026',
      fileName: 'aureon_nanox1_esp32c3_v2.4.1.bin',
      fileSize: '1.18 MB',
      sha256: '8f4e2a9c...71b0',
      notes: 'Improved indoor altitude-hold barometer filtering, smoother smartphone virtual stick response, and low-battery auto-land safeguard.'
    },
    {
      id: 'fw-skyhawk',
      model: 'SkyHawk S3 FPV',
      chipset: 'ESP32-S3',
      version: 'v2.4.1-stable',
      releaseDate: 'Dec 2026',
      fileName: 'aureon_skyhawk_s3_v2.4.1.bin',
      fileSize: '1.64 MB',
      sha256: '3c91d40e...a94f',
      notes: 'Sub-18ms ESP-NOW control loop, DShot600 motor protocol optimization, and dynamic notch gyro filtering for crisp freestyle flips.'
    },
    {
      id: 'fw-cinewhoop',
      model: 'CineWhoop C2',
      chipset: 'ESP32-S3',
      version: 'v2.4.0-stable',
      releaseDate: 'Nov 2026',
      fileName: 'aureon_cinewhoop_c2_v2.4.0.bin',
      fileSize: '1.72 MB',
      sha256: '5b12e88a...44d2',
      notes: 'Enhanced optical-flow position hold for zero-drift indoor filming and expo throttle curve presets.'
    },
    {
      id: 'fw-ranger',
      model: 'Ranger LR-Pro',
      chipset: 'ESP32-S3',
      version: 'v2.4.1-stable',
      releaseDate: 'Dec 2026',
      fileName: 'aureon_ranger_lrpro_v2.4.1.bin',
      fileSize: '1.89 MB',
      sha256: '9a07f31c...e205',
      notes: 'Upgraded M10 GPS 10Hz lock acquisition, precision Return-to-Home (RTH) descent, and MAVLink waypoint telemetry.'
    },
    {
      id: 'fw-heavylift',
      model: 'HeavyLift V4',
      chipset: 'ESP32-S3',
      version: 'v2.3.8-stable',
      releaseDate: 'Nov 2026',
      fileName: 'aureon_heavylift_v4_v2.3.8.bin',
      fileSize: '1.95 MB',
      sha256: '1d66c90b...99a1',
      notes: 'Adaptive PID gain scheduling for variable payload weights up to 1.2kg and AUX-channel payload servo control.'
    }
  ];

  /* =========================================================
     3. DOM REFERENCES & HELPERS
     ========================================================= */
  const inquiryModal = document.getElementById('inquiryModal');
  const termsModal = document.getElementById('termsModal');
  const acceptTermsBtn = document.getElementById('acceptTermsBtn');

  const modelPills = document.querySelectorAll('.model-pill');
  const bundleCategoryFilter = document.getElementById('bundleCategoryFilter');
  const droneListContainer = document.getElementById('droneListContainer');

  const firmwareModelSelect = document.getElementById('firmwareModelSelect');
  const firmwareListContainer = document.getElementById('firmwareListContainer');

  const edgeAdWidget = document.getElementById('edgeAdWidget');
  const edgeAdDragHandle = document.getElementById('edgeAdDragHandle');
  const edgeAdLink = document.getElementById('edgeAdLink');
  const closeEdgeAdBtn = document.getElementById('closeEdgeAdBtn');

  const helpSupportWidget = document.getElementById('helpSupportWidget');
  const toggleHelpSupportBtn = document.getElementById('toggleHelpSupportBtn');
  const closeHelpSupportBtn = document.getElementById('closeHelpSupportBtn');
  const helpSupportPanel = document.getElementById('helpSupportPanel');
  const helpFirmwareJump = document.getElementById('helpFirmwareJump');

  const closeInquiryModalBtn = document.getElementById('closeInquiryModal');
  const inquiryModalBadge = document.getElementById('inquiryModalBadge');
  const inquiryModalTitle = document.getElementById('inquiryModalTitle');
  const inquiryModalSpecs = document.getElementById('inquiryModalSpecs');
  const inquirySubject = document.getElementById('inquirySubject');
  const inquiryBuildInput = document.getElementById('inquiryBuildInput');
  const inquirySpecsInput = document.getElementById('inquirySpecsInput');
  const aureonInquiryForm = document.getElementById('aureonInquiryForm');
  const submitFormBtn = document.getElementById('submitFormBtn');
  const inquiryFeedback = document.getElementById('inquiryFeedback');

  function formatPHP(amount) {
    return '₱' + Number(amount).toLocaleString('en-PH');
  }

  /* =========================================================
     4. SCROLL LOCK & MODAL HELPERS
     ========================================================= */
  let lockedScrollY = 0;

  function lockBackgroundScroll() {
    if (document.body.classList.contains('no-scroll')) return;
    lockedScrollY = window.scrollY || window.pageYOffset || 0;
    document.documentElement.classList.add('no-scroll');
    document.body.classList.add('no-scroll');
    document.body.style.position = 'fixed';
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.style.left = '0';
    document.body.style.right = '0';
    document.body.style.width = '100%';
  }

  function hasBlockingModalOpen() {
    return (
      Boolean(inquiryModal?.classList.contains('is-open')) ||
      Boolean(termsModal?.classList.contains('is-open'))
    );
  }

  function unlockBackgroundScrollIfIdle() {
    if (hasBlockingModalOpen()) return;
    document.documentElement.classList.remove('no-scroll');
    document.body.classList.remove('no-scroll');
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.left = '';
    document.body.style.right = '';
    document.body.style.width = '';
    window.scrollTo({ top: lockedScrollY, behavior: 'instant' });
  }

  function setHelpSupportOpen(isOpen) {
    if (!helpSupportPanel || !toggleHelpSupportBtn) return;
    helpSupportPanel.classList.toggle('is-open', isOpen);
    helpSupportPanel.setAttribute('aria-hidden', String(!isOpen));
    toggleHelpSupportBtn.setAttribute('aria-expanded', String(isOpen));
  }

  /* =========================================================
     5. ONE-TIME LANDING TERMS & AGREEMENT (COOKIE)
     ========================================================= */
  const TERMS_COOKIE_NAME = 'aureon_drone_terms_agreed';

  function setTermsCookie(days = 365) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${TERMS_COOKIE_NAME}=1; expires=${expires}; path=/; SameSite=Lax`;
  }

  function hasAgreedToTermsCookie() {
    return document.cookie.split('; ').some((row) => row.startsWith(`${TERMS_COOKIE_NAME}=1`));
  }

  function openTermsModal() {
    if (!termsModal) return;
    lockBackgroundScroll();
    termsModal.classList.add('is-open');
    termsModal.setAttribute('aria-hidden', 'false');
  }

  function closeTermsModal() {
    if (!termsModal) return;
    termsModal.classList.remove('is-open');
    termsModal.setAttribute('aria-hidden', 'true');
    unlockBackgroundScrollIfIdle();
  }

  acceptTermsBtn?.addEventListener('click', () => {
    setTermsCookie(365);
    closeTermsModal();
  });

  if (!hasAgreedToTermsCookie()) {
    openTermsModal();
  }

  /* =========================================================
     6. RENDER ASSEMBLED DRONE CATALOG
     ========================================================= */
  let activeModel = 'AUREON Nano X1';
  let activeCategory = 'all';

  function renderDrones() {
    if (!droneListContainer) return;
    const items = droneCatalog[activeModel] || [];
    const filtered =
      activeCategory === 'all' ? items : items.filter((item) => item.category === activeCategory);

    droneListContainer.innerHTML = '';

    if (filtered.length === 0) {
      droneListContainer.innerHTML = `
        <div class="empty-filter-state">
          <p>No packages match this filter for <strong>${activeModel}</strong>. Switch filter to <em>All Available Packages</em>.</p>
        </div>
      `;
      return;
    }

    filtered.forEach((item) => {
      const totalPrice = item.hardwareCost + item.calibrationCost;
      const imgSrc = item.image || 'droneesp32.jpg';
      const card = document.createElement('article');
      card.className = 'repair-card';
      card.innerHTML = `
        <div>
          <div class="drone-card-media">
            <img
              src="${imgSrc}"
              alt="${activeModel} — ${item.label}"
              loading="lazy"
              onerror="this.onerror=null;this.src='droneesp32.jpg';"
            />
            <span class="drone-card-tag">${item.tag || activeModel}</span>
          </div>

          <div class="repair-card-top">
            <span class="repair-service-tag">
              <i class="fa-solid fa-helicopter"></i> ${activeModel}
            </span>
            <span class="repair-turnaround">
              <i class="fa-solid fa-circle-check"></i> ${item.badge}
            </span>
          </div>
          <h3>${item.label}</h3>
          <p class="repair-desc">${item.description}</p>
        </div>

        <div class="repair-card-bottom">
          <div class="price-breakdown-box">
            <div class="breakdown-row">
              <span>Assembled Hardware &amp; Kit:</span>
              <span>${formatPHP(item.hardwareCost)}</span>
            </div>
            <div class="breakdown-row labor-row">
              <span>PID Tuning &amp; Flight Testing:</span>
              <span>${formatPHP(item.calibrationCost)} (Included)</span>
            </div>
            <div class="breakdown-total">
              <span class="breakdown-total-label">READY-TO-FLY PRICE</span>
              <span class="breakdown-total-price">${formatPHP(totalPrice)}</span>
            </div>
          </div>

          <button
            type="button"
            class="btn-gold full-width book-repair-btn open-inquiry"
            data-badge="ASSEMBLED ESP32 DRONE ORDER"
            data-title="${activeModel} — ${item.label}"
            data-specs="Total: ${formatPHP(totalPrice)} (Hardware: ${formatPHP(item.hardwareCost)} + Calibration: ${formatPHP(item.calibrationCost)})"
          >
            ORDER READY-TO-FLY &bull; ${formatPHP(totalPrice)} <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
      `;
      droneListContainer.appendChild(card);
    });
  }

  modelPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      modelPills.forEach((btn) => {
        btn.classList.remove('active');
        btn.setAttribute('aria-pressed', 'false');
      });
      pill.classList.add('active');
      pill.setAttribute('aria-pressed', 'true');
      activeModel = pill.getAttribute('data-model');
      renderDrones();
    });
  });

  bundleCategoryFilter?.addEventListener('change', (e) => {
    activeCategory = e.target.value;
    renderDrones();
  });

  renderDrones();

  /* =========================================================
     7. RENDER FIRMWARE DOWNLOAD HUB
     ========================================================= */
  function triggerFirmwareDownload(fw) {
    const headerBanner = [
      'AUREON FLIGHTOS FIRMWARE IMAGE',
      `MODEL: ${fw.model}`,
      `CHIPSET: ${fw.chipset}`,
      `VERSION: ${fw.version}`,
      `BUILD_DATE: ${fw.releaseDate}`,
      `SHA256: ${fw.sha256}`,
      '----------------------------------------',
      'FLASH VIA: AUREON OTA (192.168.4.1/update) OR esptool.py write_flash 0x10000'
    ].join('\n');

    const blob = new Blob([headerBanner], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fw.fileName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }

  function renderFirmwareList(filterModel = 'all') {
    if (!firmwareListContainer) return;
    const list =
      filterModel === 'all'
        ? firmwareReleases
        : firmwareReleases.filter((fw) => fw.model === filterModel);

    firmwareListContainer.innerHTML = '';

    list.forEach((fw) => {
      const card = document.createElement('article');
      card.className = 'firmware-card';
      card.innerHTML = `
        <div class="firmware-card-head">
          <div>
            <span class="fw-chip-badge">${fw.chipset}</span>
            <span class="fw-version-badge">${fw.version}</span>
          </div>
          <span class="fw-date">${fw.releaseDate} &bull; ${fw.fileSize}</span>
        </div>

        <h3 class="fw-title">${fw.model} FlightOS</h3>
        <p class="fw-notes">${fw.notes}</p>

        <div class="fw-meta-row">
          <code class="fw-filename">${fw.fileName}</code>
          <span class="fw-sha" title="Checksum">SHA256: ${fw.sha256}</span>
        </div>

        <button type="button" class="btn-outline full-width fw-download-btn" data-fw-id="${fw.id}">
          <i class="fa-solid fa-download"></i>
          DOWNLOAD .BIN FIRMWARE (${fw.fileSize})
        </button>
      `;
      firmwareListContainer.appendChild(card);
    });
  }

  firmwareModelSelect?.addEventListener('change', (e) => {
    renderFirmwareList(e.target.value);
  });

  document.addEventListener('click', (e) => {
    const dlBtn = e.target.closest('.fw-download-btn');
    if (!dlBtn) return;
    const fwObj = firmwareReleases.find((item) => item.id === dlBtn.getAttribute('data-fw-id'));
    if (!fwObj) return;

    const originalHtml = dlBtn.innerHTML;
    dlBtn.innerHTML = `<i class="fa-solid fa-check"></i> DOWNLOADING ${fwObj.fileName}...`;
    triggerFirmwareDownload(fwObj);
    setTimeout(() => {
      dlBtn.innerHTML = originalHtml;
    }, 2000);
  });

  renderFirmwareList('all');

  /* =========================================================
     8. DRAGGABLE EDGE AD (RIGHT)
     ========================================================= */
  let isDraggingAd = false;
  let dragMovedDistance = 0;
  let dragStartClientX = 0;
  let dragStartClientY = 0;
  let adOffsetX = 0;
  let adOffsetY = 0;

  function clampAdToDeviceEdges(left, top) {
    if (!edgeAdWidget) return { left: 0, top: 0 };
    const rect = edgeAdWidget.getBoundingClientRect();
    const adWidth = rect.width || 180;
    const adHeight = rect.height || 180;
    return {
      left: Math.min(Math.max(0, left), Math.max(0, window.innerWidth - adWidth)),
      top: Math.min(Math.max(0, top), Math.max(0, window.innerHeight - adHeight))
    };
  }

  function setAdPositionClamped(left, top) {
    if (!edgeAdWidget) return;
    const clamped = clampAdToDeviceEdges(left, top);
    edgeAdWidget.style.left = `${clamped.left}px`;
    edgeAdWidget.style.top = `${clamped.top}px`;
    edgeAdWidget.style.right = 'auto';
    edgeAdWidget.style.bottom = 'auto';
  }

  function snapAdToNearestHorizontalEdge() {
    if (!edgeAdWidget) return;
    const rect = edgeAdWidget.getBoundingClientRect();
    const targetLeft =
      rect.left + rect.width / 2 < window.innerWidth / 2
        ? 0
        : Math.max(0, window.innerWidth - rect.width);

    const helpRect = helpSupportWidget?.getBoundingClientRect();
    let targetTop = rect.top;
    if (
      helpSupportWidget &&
      helpRect &&
      targetLeft + rect.width > helpRect.left - 8 &&
      rect.bottom > helpRect.top - 8
    ) {
      targetTop = Math.max(0, helpRect.top - rect.height - 12);
    }

    setAdPositionClamped(targetLeft, targetTop);
  }

  closeEdgeAdBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    edgeAdWidget?.classList.remove('is-open');
    edgeAdWidget?.setAttribute('aria-hidden', 'true');
  });

  if (edgeAdDragHandle && edgeAdWidget) {
    edgeAdDragHandle.addEventListener('pointerdown', (e) => {
      if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
      const rect = edgeAdWidget.getBoundingClientRect();
      isDraggingAd = true;
      dragMovedDistance = 0;
      dragStartClientX = e.clientX;
      dragStartClientY = e.clientY;
      adOffsetX = e.clientX - rect.left;
      adOffsetY = e.clientY - rect.top;
      edgeAdDragHandle.classList.add('is-dragging');
      edgeAdDragHandle.setPointerCapture(e.pointerId);
    });

    edgeAdDragHandle.addEventListener('pointermove', (e) => {
      if (!isDraggingAd) return;
      dragMovedDistance = Math.hypot(
        e.clientX - dragStartClientX,
        e.clientY - dragStartClientY
      );
      setAdPositionClamped(e.clientX - adOffsetX, e.clientY - adOffsetY);
    });

    const finishAdDrag = (e) => {
      if (!isDraggingAd) return;
      isDraggingAd = false;
      edgeAdDragHandle.classList.remove('is-dragging');
      if (edgeAdDragHandle.hasPointerCapture(e.pointerId)) {
        edgeAdDragHandle.releasePointerCapture(e.pointerId);
      }
      snapAdToNearestHorizontalEdge();
    };

    edgeAdDragHandle.addEventListener('pointerup', finishAdDrag);
    edgeAdDragHandle.addEventListener('pointercancel', finishAdDrag);
  }

  edgeAdLink?.addEventListener('click', (e) => {
    if (dragMovedDistance > 6) {
      e.preventDefault();
      dragMovedDistance = 0;
    }
  });

  window.addEventListener('resize', () => {
    if (!edgeAdWidget?.classList.contains('is-open')) return;
    const rect = edgeAdWidget.getBoundingClientRect();
    setAdPositionClamped(rect.left, rect.top);
  });

  /* =========================================================
     9. ORDER & SUPPORT MODAL (WEB3FORMS)
     ========================================================= */
  function openInquiryModal(badgeText, title, specsText) {
    if (!inquiryModal) return;
    if (inquiryModalBadge) inquiryModalBadge.textContent = badgeText;
    if (inquiryModalTitle) inquiryModalTitle.textContent = title;
    if (inquiryModalSpecs) inquiryModalSpecs.textContent = specsText;
    if (inquiryBuildInput) inquiryBuildInput.value = title;
    if (inquirySpecsInput) inquirySpecsInput.value = specsText;
    if (inquirySubject) inquirySubject.value = `AUREON — ${title}`;
    if (inquiryFeedback) {
      inquiryFeedback.textContent = '';
      inquiryFeedback.className = 'inquiry-feedback';
    }

    lockBackgroundScroll();
    inquiryModal.classList.add('is-open');
    inquiryModal.setAttribute('aria-hidden', 'false');
  }

  function closeInquiryModal() {
    if (!inquiryModal) return;
    inquiryModal.classList.remove('is-open');
    inquiryModal.setAttribute('aria-hidden', 'true');
    unlockBackgroundScrollIfIdle();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('.open-inquiry');
    if (!trigger) return;
    e.stopPropagation();

    setHelpSupportOpen(false);
    openInquiryModal(
      trigger.getAttribute('data-badge') || 'ASSEMBLED ESP32 DRONE ORDER',
      trigger.getAttribute('data-title') || 'AUREON ESP32 Drone',
      trigger.getAttribute('data-specs') || 'Factory Assembled & Flight Calibrated'
    );
  });

  closeInquiryModalBtn?.addEventListener('click', closeInquiryModal);
  inquiryModal?.addEventListener('click', (e) => {
    if (e.target === inquiryModal) closeInquiryModal();
  });

  aureonInquiryForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!submitFormBtn || !inquiryFeedback) return;

    const prevBtnHtml = submitFormBtn.innerHTML;
    submitFormBtn.disabled = true;
    submitFormBtn.textContent = 'SUBMITTING...';
    inquiryFeedback.textContent = '';

    const payload = JSON.stringify(Object.fromEntries(new FormData(aureonInquiryForm)));

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json'
        },
        body: payload
      });
      const data = await res.json();

      if (res.status === 200 && data.success) {
        inquiryFeedback.textContent =
          'Request received! Our AUREON team will reach out shortly.';
        inquiryFeedback.className = 'inquiry-feedback ok';
        aureonInquiryForm.reset();
        setTimeout(closeInquiryModal, 2000);
      } else {
        inquiryFeedback.textContent = data.message || 'Please verify your Web3Forms access key.';
        inquiryFeedback.className = 'inquiry-feedback err';
      }
    } catch {
      inquiryFeedback.textContent = 'Network error. Please try again.';
      inquiryFeedback.className = 'inquiry-feedback err';
    } finally {
      submitFormBtn.disabled = false;
      submitFormBtn.innerHTML = prevBtnHtml;
    }
  });

  /* =========================================================
     10. BOTTOM-RIGHT HELP SUPPORT WIDGET EVENTS
     ========================================================= */
  toggleHelpSupportBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setHelpSupportOpen(!helpSupportPanel?.classList.contains('is-open'));
  });

  closeHelpSupportBtn?.addEventListener('click', (e) => {
    e.stopPropagation();
    setHelpSupportOpen(false);
  });

  helpFirmwareJump?.addEventListener('click', () => {
    setHelpSupportOpen(false);
  });

  document.addEventListener('click', (e) => {
    if (!helpSupportWidget || !helpSupportPanel?.classList.contains('is-open')) return;
    if (!helpSupportWidget.contains(e.target)) {
      setHelpSupportOpen(false);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeInquiryModal();
      setHelpSupportOpen(false);
      if (edgeAdWidget) {
        edgeAdWidget.classList.remove('is-open');
        edgeAdWidget.setAttribute('aria-hidden', 'true');
      }
    }
  });
});