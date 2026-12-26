document.addEventListener('DOMContentLoaded', () => {
  /* =========================================================
     1. SHARED SCROLL LOCK & MODAL HELPERS
     ========================================================= */
  const inquiryModal = document.getElementById('inquiryModal');
  const termsModal = document.getElementById('termsModal');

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
      (inquiryModal && inquiryModal.classList.contains('is-open')) ||
      (termsModal && termsModal.classList.contains('is-open'))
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

  /* =========================================================
     2. ONE-TIME LANDING TERMS & AGREEMENT (COOKIE)
     ========================================================= */
  const TERMS_COOKIE_NAME = 'aureon_terms_agreed';
  const acceptTermsBtn = document.getElementById('acceptTermsBtn');

  function setTermsCookie(days = 365) {
    const expires = new Date(Date.now() + days * 864e5).toUTCString();
    document.cookie = `${TERMS_COOKIE_NAME}=1; expires=${expires}; path=/; SameSite=Lax`;
  }

  function hasAgreedToTermsCookie() {
    return document.cookie
      .split('; ')
      .some((row) => row.startsWith(`${TERMS_COOKIE_NAME}=1`));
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

  if (acceptTermsBtn) {
    acceptTermsBtn.addEventListener('click', () => {
      setTermsCookie(365);
      closeTermsModal();
    });
  }

  if (!hasAgreedToTermsCookie()) {
    openTermsModal();
  }

  /* =========================================================
     3. IPHONE REPAIRS — USER-FRIENDLY LABELS, DESCRIPTIONS & FIXED LABOR
     ========================================================= */
  const repairCatalog = {
    'iPhone 11': [
      {
        category: 'screen',
        label: 'Screen & Touch Assembly Replacement',
        turnaround: '60 Mins',
        description: 'Fixes cracked glass, dead pixels, green lines, or unresponsive touch. Includes True Tone calibration and fresh water-resistant frame adhesive.',
        partsCost: 900,
        laborCost: 500
      },
      {
        category: 'battery',
        label: 'High-Capacity Battery Replacement',
        turnaround: '60 Mins',
        description: 'Restores 100% peak battery health for phones draining fast or shutting down unexpectedly. Includes new adhesive seal and charging cycle test.',
        partsCost: 600,
        laborCost: 500
      },
      {
        category: 'camera',
        label: 'Rear Camera',
        turnaround: '60 Mins',
        description: 'Replacement rear camera assembly to fix blurry focus, black camera screen, shaking/OIS jitter, or cracked lens sensors.',
        partsCost: 360,
        laborCost: 500
      },
      {
        category: 'housing',
        label: 'Rear Back Glass Replacement',
        turnaround: '2–3 Hours',
        description: 'Factory-grade rear glass installation without disturbing wireless charging coils.',
        partsCost: 220,
        laborCost: 500
      }
    ],
    'iPhone 12': [
      {
        category: 'screen',
        label: 'Screen & Touch Assembly Replacement',
        turnaround: '60 Mins',
        description: 'Fixes cracked glass, dead pixels, green lines, or unresponsive touch. Includes True Tone calibration and fresh water-resistant frame adhesive.',
        partsCost: 1150,
        laborCost: 800
      },
      {
        category: 'battery',
        label: 'High-Capacity Battery Replacement',
        turnaround: '60 Mins',
        description: 'Restores 100% peak battery health for phones draining fast or shutting down unexpectedly. Includes new adhesive seal and charging cycle test.',
        partsCost: 650,
        laborCost: 800
      },
      {
        category: 'camera',
        label: 'Rear Camera',
        turnaround: '60 Mins',
        description: 'Replacement rear camera assembly to fix blurry focus, black camera screen, shaking/OIS jitter, or cracked lens sensors.',
        partsCost: 1250,
        laborCost: 800
      },
      {
        category: 'housing',
        label: 'Rear Back Glass Replacement',
        turnaround: '2–3 Hours',
        description: 'Factory-grade rear glass installation without disturbing wireless charging coils.',
        partsCost: 250,
        laborCost: 800
      }
    ],
    'iPhone 13': [
      {
        category: 'screen',
        label: 'Screen & Touch Assembly Replacement',
        turnaround: '60 Mins',
        description: 'Fixes cracked glass, dead pixels, green lines, or unresponsive touch. Includes True Tone calibration and fresh water-resistant frame adhesive.',
        partsCost: 1300,
        laborCost: 800
      },
      {
        category: 'battery',
        label: 'High-Capacity Battery Replacement',
        turnaround: '60 Mins',
        description: 'Restores 100% peak battery health for phones draining fast or shutting down unexpectedly. Includes new adhesive seal and charging cycle test.',
        partsCost: 750,
        laborCost: 800
      },
      {
        category: 'camera',
        label: 'Rear Camera',
        turnaround: '60 Mins',
        description: 'Replacement rear camera assembly to fix blurry focus, black camera screen, shaking/OIS jitter, or cracked lens sensors.',
        partsCost: 1600,
        laborCost: 800
      },
      {
        category: 'housing',
        label: 'Rear Back Glass Replacement',
        turnaround: '2–3 Hours',
        description: 'Factory-grade rear glass installation without disturbing wireless charging coils.',
        partsCost: 250,
        laborCost: 800
      }
    ],
    'iPhone 14': [
      {
        category: 'screen',
        label: 'Screen & Touch Assembly Replacement',
        turnaround: '60 Mins',
        description: 'Fixes cracked glass, dead pixels, green lines, or unresponsive touch. Includes True Tone calibration and fresh water-resistant frame adhesive.',
        partsCost: 1500,
        laborCost: 800
      },
      {
        category: 'battery',
        label: 'High-Capacity Battery Replacement',
        turnaround: '60 Mins',
        description: 'Restores 100% peak battery health for phones draining fast or shutting down unexpectedly. Includes new adhesive seal and charging cycle test.',
        partsCost: 850,
        laborCost: 800
      },
      {
        category: 'camera',
        label: 'Rear Camera',
        turnaround: '60 Mins',
        description: 'Replacement rear camera assembly to fix blurry focus, black camera screen, shaking/OIS jitter, or cracked lens sensors.',
        partsCost: 0,
        laborCost: 0
      },
      {
        category: 'housing',
        label: 'Rear Back Glass Replacement',
        turnaround: '2–3 Hours',
        description: 'Factory-grade rear glass installation without disturbing wireless charging coils.',
        partsCost: 320,
        laborCost: 800
      }
    ],
    'iPhone 15': [
      {
        category: 'screen',
        label: 'Screen & Touch Assembly Replacement',
        turnaround: '60 Mins',
        description: 'Fixes cracked glass, dead pixels, green lines, or unresponsive touch. Includes True Tone calibration and fresh water-resistant frame adhesive.',
        partsCost: 1700,
        laborCost: 800
      },
      {
        category: 'battery',
        label: 'High-Capacity Battery Replacement',
        turnaround: '60 Mins',
        description: 'Restores 100% peak battery health for phones draining fast or shutting down unexpectedly. Includes new adhesive seal and charging cycle test.',
        partsCost: 900,
        laborCost: 800
      },
      {
        category: 'camera',
        label: 'Rear Camera',
        turnaround: '60 Mins',
        description: 'Replacement rear camera assembly to fix blurry focus, black camera screen, shaking/OIS jitter, or cracked lens sensors.',
        partsCost: 2600,
        laborCost: 800
      },
      {
        category: 'housing',
        label: 'Rear Back Glass Replacement',
        turnaround: '2–3 Hours',
        description: 'Factory-grade rear glass installation without disturbing wireless charging coils.',
        partsCost: 0,
        laborCost: 0
      }
    ]
  };

  let activeModel = 'iPhone 11';
  let activeCategory = 'all';

  const modelPills = document.querySelectorAll('.model-pill');
  const repairCategoryFilter = document.getElementById('repairCategoryFilter');
  const repairListContainer = document.getElementById('repairListContainer');

  function formatPHP(amount) {
    return '₱' + Number(amount).toLocaleString('en-PH');
  }

  function renderRepairs() {
    if (!repairListContainer) return;
    const items = repairCatalog[activeModel] || [];
    const filtered = activeCategory === 'all'
      ? items
      : items.filter((item) => item.category === activeCategory);

    repairListContainer.innerHTML = '';

    filtered.forEach((item) => {
      const fixedTotal = item.partsCost + item.laborCost;
      const isAvailable = item.partsCost > 0 && item.laborCost > 0 && fixedTotal > 0;
      const card = document.createElement('article');
      card.className = isAvailable ? 'repair-card' : 'repair-card is-unavailable';

      const partDisplay = item.partsCost > 0 ? formatPHP(item.partsCost) : 'Not Available';
      const laborDisplay = item.laborCost > 0 ? `${formatPHP(item.laborCost)} (Fixed)` : 'Not Available';
      const totalDisplay = isAvailable ? formatPHP(fixedTotal) : 'Not Available';

      card.innerHTML = `
        <div>
          <div class="repair-card-top">
            <span class="repair-service-tag">
              <i class="fa-solid fa-wrench"></i> ${activeModel}
            </span>
            <span class="repair-turnaround${isAvailable ? '' : ' is-unavailable'}">
              <i class="fa-regular fa-clock"></i> ${isAvailable ? item.turnaround : 'Not Available'}
            </span>
          </div>
          <h3>${item.label}</h3>
          <p class="repair-desc">${item.description}</p>
        </div>

        <div class="repair-card-bottom">
          <div class="price-breakdown-box">
            <div class="breakdown-row">
              <span>Replacement Part Cost:</span>
              <span>${partDisplay}</span>
            </div>
            <div class="breakdown-row labor-row">
              <span>Fixed Technician Labor:</span>
              <span>${laborDisplay}</span>
            </div>
            <div class="breakdown-total">
              <span class="breakdown-total-label">TOTAL FIXED PRICE</span>
              <span class="breakdown-total-price${isAvailable ? '' : ' is-unavailable'}">${totalDisplay}</span>
            </div>
          </div>

          ${
            isAvailable
              ? `
                <button
                  type="button"
                  class="btn-gold full-width book-repair-btn open-inquiry"
                  data-badge="IPHONE REPAIR BOOKING (FIXED RATE)"
                  data-title="${activeModel} — ${item.label}"
                  data-specs="Fixed Total: ${formatPHP(fixedTotal)} (Part: ${formatPHP(item.partsCost)} + Fixed Labor: ${formatPHP(item.laborCost)})"
                >
                  BOOK THIS REPAIR &bull; ${formatPHP(fixedTotal)} <i class="fa-solid fa-arrow-right"></i>
                </button>
              `
              : `
                <button type="button" class="btn-gold full-width btn-disabled" disabled aria-disabled="true">
                  NOT AVAILABLE
                </button>
              `
          }
        </div>
      `;
      repairListContainer.appendChild(card);
    });
  }

  modelPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      modelPills.forEach((btn) => btn.classList.remove('active'));
      pill.classList.add('active');
      activeModel = pill.getAttribute('data-model');
      renderRepairs();
    });
  });

  if (repairCategoryFilter) {
    repairCategoryFilter.addEventListener('change', (e) => {
      activeCategory = e.target.value;
      renderRepairs();
    });
  }

  renderRepairs();

  /* =========================================================
     4. EDGE-ANCHORED DRAGGABLE TRANSPARENT PNG AD
     ========================================================= */
  const edgeAdWidget = document.getElementById('edgeAdWidget');
  const edgeAdDragHandle = document.getElementById('edgeAdDragHandle');
  const edgeAdLink = document.getElementById('edgeAdLink');
  const closeEdgeAdBtn = document.getElementById('closeEdgeAdBtn');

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
    setAdPositionClamped(targetLeft, rect.top);
  }

  if (closeEdgeAdBtn && edgeAdWidget) {
    closeEdgeAdBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      edgeAdWidget.classList.remove('is-open');
      edgeAdWidget.setAttribute('aria-hidden', 'true');
    });
  }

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

  if (edgeAdLink) {
    edgeAdLink.addEventListener('click', (e) => {
      if (dragMovedDistance > 6) {
        e.preventDefault();
        dragMovedDistance = 0;
      }
    });
  }

  window.addEventListener('resize', () => {
    if (!edgeAdWidget || !edgeAdWidget.classList.contains('is-open')) return;
    const rect = edgeAdWidget.getBoundingClientRect();
    setAdPositionClamped(rect.left, rect.top);
  });
  
  /* =========================================================
   4. LOG OUT FUNCTION
   ========================================================= */

async function logoutUser() {

  const logoutBtn = document.getElementById('logoutBtn');

  if (!supabaseClient) {
    alert('Unable to connect to authentication service.');
    return;
  }

  // PREVENT DOUBLE CLICK
  if (logoutBtn) {

    logoutBtn.disabled = true;

    logoutBtn.innerHTML = `
      <i class="fa-solid fa-spinner fa-spin"></i>
      <span>LOGGING OUT...</span>
    `;

  }

  try {

    // SIGN OUT CURRENT DEVICE SESSION
    const { error } =
      await supabaseClient.auth.signOut({
        scope: 'local'
      });

    if (error) {
      throw error;
    }

    console.log('AUREON logout successful.');

    // RETURN TO SIGN-IN PAGE
    // replace() prevents returning using browser Back
    window.location.replace(SIGNIN_PAGE);

  } catch (error) {

    console.error('Logout error:', error.message);

    alert('Logout failed. Please try again.');

    // RESTORE BUTTON
    if (logoutBtn) {

      logoutBtn.disabled = false;

      logoutBtn.innerHTML = `
        <i class="fa-solid fa-right-from-bracket"></i>
        <span>LOG OUT</span>
      `;

    }

  }

}

  /* =========================================================
     5. POP-UP IPHONE REPAIR BOOKING MODAL (WEB3FORMS)
     ========================================================= */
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

    const badge = trigger.getAttribute('data-badge') || 'IPHONE REPAIR BOOKING (FIXED RATE)';
    const title = trigger.getAttribute('data-title') || 'iPhone Repair Booking';
    const specs = trigger.getAttribute('data-specs') || 'Transparent Fixed Labor & Parts';

    openInquiryModal(badge, title, specs);
  });

  if (closeInquiryModalBtn) closeInquiryModalBtn.addEventListener('click', closeInquiryModal);
  if (inquiryModal) {
    inquiryModal.addEventListener('click', (e) => {
      if (e.target === inquiryModal) closeInquiryModal();
    });
  }

  if (aureonInquiryForm) {
    aureonInquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const prevBtnHtml = submitFormBtn.innerHTML;
      submitFormBtn.disabled = true;
      submitFormBtn.textContent = 'SENDING...';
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
          inquiryFeedback.textContent = 'Booking confirmed! Our AUREON technician will contact you shortly.';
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
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeInquiryModal();
      if (edgeAdWidget) {
        edgeAdWidget.classList.remove('is-open');
        edgeAdWidget.setAttribute('aria-hidden', 'true');
      }
    }
  });
});