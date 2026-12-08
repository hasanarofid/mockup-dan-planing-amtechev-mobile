const state = {
  currentScreen: 'login',
  selectedJob: {
    id: '#EV-0248',
    name: 'Nur Aisyah',
    location: 'Seksyen 7, Shah Alam',
    date: '18 Jun 2026',
  },
  basicInstall: 250,
  transport: 40,
  material: 60,
  addons: {
    cable: { label: 'Extra cable', unit: 'm', rate: 20, qty: 3 },
    hole: { label: 'Extra hole', unit: '', rate: 30, qty: 1 },
    hacking: { label: 'Hacking & conceal', unit: 'm', rate: 50, qty: 0 },
    grounding: { label: 'Grounding (3 rods)', unit: 'set', rate: 250, qty: 0 },
    rod: { label: 'Additional grounding rod', unit: 'rod', rate: 30, qty: 0 },
    enclosure: { label: 'Enclosure box installation', unit: 'unit', rate: 50, qty: 0 },
  },
  photosCount: 2,
  receiptsCount: 1,
};

function formatRM(val) {
  return `RM${Number(val).toFixed(2)}`;
}

function goTo(screenId) {
  state.currentScreen = screenId;

  document.querySelectorAll('.screen').forEach((el) => {
    el.classList.toggle('active', el.dataset.screen === screenId);
  });

  document.querySelectorAll('.screen-nav-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.target === screenId);
  });

  if (screenId === 'claim-details') {
    syncClaimDetailsUI();
  } else if (screenId === 'review-claim') {
    syncReviewClaimUI();
  } else if (screenId === 'photos-receipts') {
    const reqText = document.getElementById('receipt-req-text');
    if (reqText) {
      reqText.textContent = `Required for the ${formatRM(state.material)} material purchase.`;
    }
  }

  const stage = document.querySelector('.stage');
  if (stage) stage.scrollTo({ top: 0, behavior: 'smooth' });
}

function selectJob(id, name, location, date, el) {
  state.selectedJob = { id, name, location, date };
  document.querySelectorAll('.job-card').forEach((card) => {
    card.classList.remove('selected');
    const radio = card.querySelector('.job-radio');
    if (radio) radio.textContent = '○';
  });
  el.classList.add('selected');
  const radio = el.querySelector('.job-radio');
  if (radio) radio.textContent = '◉';
}

function calculateTotal() {
  let total = state.basicInstall + (Number(state.transport) || 0) + (Number(state.material) || 0);
  Object.values(state.addons).forEach((item) => {
    total += item.rate * item.qty;
  });
  return total;
}

function adjustAddon(key, delta) {
  const item = state.addons[key];
  if (!item) return;
  item.qty = Math.max(0, item.qty + delta);
  syncClaimDetailsUI();
}

function updateCost(field, value) {
  const parsed = parseFloat(value);
  state[field] = Number.isNaN(parsed) || parsed < 0 ? 0 : parsed;
  const totalEl = document.getElementById('details-total');
  if (totalEl) totalEl.textContent = formatRM(calculateTotal());
}

function applyLalamoveRate(rate) {
  state.transport = rate;
  const input = document.getElementById('cost-transport');
  if (input) input.value = Number(rate).toFixed(2);
  const totalEl = document.getElementById('details-total');
  if (totalEl) totalEl.textContent = formatRM(calculateTotal());
}

function syncClaimDetailsUI() {
  const jobTitle = document.getElementById('details-job-title');
  const jobMeta = document.getElementById('details-job-meta');
  if (jobTitle) jobTitle.textContent = `${state.selectedJob.id} · ${state.selectedJob.name}`;
  if (jobMeta) jobMeta.textContent = `${state.selectedJob.location} · ${state.selectedJob.date}`;

  Object.entries(state.addons).forEach(([key, item]) => {
    const qtyEl = document.getElementById(`qty-${key}`);
    const amtEl = document.getElementById(`amt-${key}`);
    if (qtyEl) qtyEl.textContent = String(item.qty);
    if (amtEl) amtEl.textContent = `RM${item.rate * item.qty}`;
  });

  const totalEl = document.getElementById('details-total');
  if (totalEl) totalEl.textContent = formatRM(calculateTotal());
}

function syncReviewClaimUI() {
  const nameEl = document.getElementById('review-job-name');
  const line1El = document.getElementById('review-job-line1');
  const line2El = document.getElementById('review-job-line2');
  if (nameEl) nameEl.textContent = state.selectedJob.name;
  if (line1El) line1El.textContent = `${state.selectedJob.id} · ${state.selectedJob.date}`;
  if (line2El) line2El.textContent = state.selectedJob.location;

  const listEl = document.getElementById('review-breakdown');
  if (listEl) {
    const rows = [
      ['Basic installation', formatRM(state.basicInstall)],
      ['Transport', formatRM(state.transport)],
      ['Material purchase', formatRM(state.material)],
    ];

    Object.values(state.addons).forEach((item) => {
      if (item.qty > 0) {
        const suffix = item.unit ? ` · ${item.qty} ${item.unit}` : ` · ${item.qty}`;
        rows.push([`${item.label}${suffix}`, formatRM(item.rate * item.qty)]);
      }
    });

    rows.push(['Admin deduction', 'RM0.00']);

    listEl.innerHTML = rows
      .map(
        ([label, val]) =>
          `<div class="summary-row"><span class="summary-row-label">${label}</span><span class="summary-row-val">${val}</span></div>`
      )
      .join('');
  }

  const totalEl = document.getElementById('review-total');
  if (totalEl) totalEl.textContent = formatRM(calculateTotal());

  const attEl = document.getElementById('review-attachments');
  if (attEl) {
    attEl.textContent = `${state.photosCount} installation photos · ${state.receiptsCount} receipt`;
  }
}

function addMockAttachment(type) {
  if (type === 'photo') {
    state.photosCount += 1;
    const countEl = document.getElementById('photos-count');
    if (countEl) countEl.textContent = `${state.photosCount} photos`;
    const list = document.getElementById('photos-list');
    if (list) {
      const row = document.createElement('div');
      row.className = 'file-row';
      row.innerHTML = `
        <img src="assets/file.svg" alt="" width="24" height="24">
        <div class="file-info">
          <div class="file-name">Site-photo-${state.photosCount}.jpg</div>
          <div class="file-meta">Work photo · 0.9 MB</div>
        </div>
        <img src="assets/check-2.svg" alt="" width="20" height="20">
      `;
      list.appendChild(row);
    }
  } else {
    state.receiptsCount += 1;
    const list = document.getElementById('receipts-list');
    if (list) {
      const row = document.createElement('div');
      row.className = 'file-row';
      row.innerHTML = `
        <img src="assets/file.svg" alt="" width="24" height="24">
        <div class="file-info">
          <div class="file-name">Material-receipt-${state.receiptsCount}.jpg</div>
          <div class="file-meta">Receipt · 0.4 MB</div>
        </div>
        <img src="assets/check-2.svg" alt="" width="20" height="20">
      `;
      list.appendChild(row);
    }
  }
}

function openProofModal(ref, amount, job) {
  const modal = document.getElementById('proof-modal');
  if (!modal) return;
  document.getElementById('modal-ref').textContent = `Reference: ${ref}`;
  document.getElementById('modal-job').textContent = `${job} · ${amount}`;
  modal.classList.add('open');
}

function closeProofModal() {
  const modal = document.getElementById('proof-modal');
  if (modal) modal.classList.remove('open');
}

let fcmTimer = null;

function triggerPushPopup(title, body, targetScreen = 'notifications') {
  const popup = document.getElementById('fcm-popup');
  if (!popup) return;
  document.getElementById('fcm-popup-title').textContent = title;
  document.getElementById('fcm-popup-body').textContent = body;
  popup.dataset.target = targetScreen;
  popup.classList.add('show');

  if (fcmTimer) clearTimeout(fcmTimer);
  fcmTimer = setTimeout(() => {
    popup.classList.remove('show');
  }, 6000);
}

function handleFcmPopupTap() {
  const popup = document.getElementById('fcm-popup');
  if (!popup) return;
  popup.classList.remove('show');
  const target = popup.dataset.target || 'notifications';
  goTo(target);
}

function acceptJobFromNotif() {
  const badge = document.getElementById('job-ev0249-status');
  const btn = document.getElementById('btn-accept-ev0249');
  if (badge) {
    badge.textContent = 'Accepted · In Progress';
    badge.className = 'badge badge-green';
  }
  if (btn) {
    btn.textContent = '✓ Job Accepted';
    btn.disabled = true;
    btn.style.opacity = '0.7';
  }
}

document.addEventListener('DOMContentLoaded', () => {
  goTo('login');
});
