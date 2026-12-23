import { LOCATIONS, MENU_CATEGORIES, MENU_ITEMS, DRINK_MODIFIERS } from '../data/bon-bouquet-data.js';

// Register Offline-Safe Service Worker (when served over HTTP/HTTPS)
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  navigator.serviceWorker.register('./sw.js').catch(() => {});
}

// App State (100% Local Demo Sandbox — Zero Real Payments or POS Writes)
const state = {
  locationId: 'mid-beach',
  activeTab: 'home',
  menuCat: 'signatures',
  petals: 420,
  bag: [],
  giftTheme: 'terracotta',
  giftAmount: 50
};

const REWARDS = [
  { id: 'r-print', title: 'Free Photo Latte Print or Oat Milk', desc: 'Fast 2nd-visit reward · $2 value', cost: 150, progressName: 'a Photo Latte print or oat milk' },
  { id: 'r-espresso', title: 'Any Specialty Coffee or Matcha', desc: 'Rose Latte, Matcha, or Flat White', cost: 300, progressName: 'a specialty coffee or matcha' },
  { id: 'r-crepe', title: 'Signature Sweet Crepe or French Toast', desc: 'Strawberry & Nutella Crepe or Classic Brioche', cost: 650, progressName: 'a signature crepe or French toast' },
  { id: 'r-deluxe', title: 'Crepe Deluxe for Two', desc: 'Our famous pistachio & Belgian chocolate crepe', cost: 1200, progressName: 'a Crepe Deluxe for two' }
];

// Helpers
const $ = (id) => document.getElementById(id);
const currentLoc = () => LOCATIONS.find((l) => l.id === state.locationId) || LOCATIONS[0];

let toastTimer = null;
function showToast(msg) {
  const el = $('appToast');
  el.textContent = msg;
  el.classList.add('is-show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('is-show'), 2600);
}

// 1. Premium Splash Screen
const splash = $('appSplash');
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function dismissSplash() {
  splash.classList.add('is-hidden');
}
if (prefersReduced) {
  dismissSplash();
} else {
  setTimeout(dismissSplash, 1150);
}
splash.addEventListener('click', dismissSplash);
$('replaySplashBtn')?.addEventListener('click', () => {
  splash.classList.remove('is-hidden');
  setTimeout(dismissSplash, 1250);
});

// 2. Navigation Tabs
function switchTab(tabId) {
  state.activeTab = tabId;
  document.querySelectorAll('.view').forEach((v) => v.classList.toggle('is-active', v.id === `view-${tabId}`));
  document.querySelectorAll('.tab-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === tabId));
  $('appScroll').scrollTop = 0;
  if (tabId === 'latte') renderAppLatte();
}

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});
document.querySelectorAll('[data-go]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.go));
});

// Support deep-link hashes (#menu, #latte, #rewards)
if (location.hash) {
  const target = location.hash.replace('#', '');
  if (['home', 'menu', 'latte', 'rewards', 'profile'].includes(target)) {
    switchTab(target);
  }
}

// 3. Bottom Sheet Utility
const backdrop = $('sheetBackdrop');
const sheetContent = $('sheetContent');

function openSheet(html) {
  sheetContent.innerHTML = `<div class="sheet-handle"></div>${html}`;
  backdrop.classList.add('is-open');
  backdrop.setAttribute('aria-hidden', 'false');
}
function closeSheet() {
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
}
backdrop.addEventListener('click', (e) => {
  if (e.target === backdrop) closeSheet();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeSheet();
});

// 4. Multi-Location Switcher
function syncLocationUI() {
  const loc = currentLoc();
  $('topLocLabel').textContent = `${loc.shortName} · ${loc.pickupEstimate}`;
  $('menuLocSub').textContent = `Pickup at ${loc.shortName} (${loc.street}) · Est. ${loc.pickupEstimate} · Demo checkout`;
  $('profileLocText').textContent = `${loc.shortName} · ${loc.street}`;
}

function openLocationSheet() {
  openSheet(`
    <h3 style="font-family:var(--font-serif);font-size:26px;margin:0 0 6px;">Select Your Café</h3>
    <p style="font-size:13px;color:var(--ink-muted);margin:0 0 14px;">Both Miami Beach locations open daily 7 AM – 5 PM.</p>
    ${LOCATIONS.map((loc) => `
      <div class="app-menu-item" style="margin-bottom:10px;border-color:${loc.id === state.locationId ? 'var(--terracotta)' : 'var(--border)'};">
        <div>
          <h3>${loc.shortName}</h3>
          <p>${loc.address}<br/>Est. pickup ${loc.pickupEstimate} · ★ ${loc.googleRating} (${loc.googleReviews.toLocaleString()})</p>
        </div>
        <button type="button" class="p-btn ${loc.id === state.locationId ? 'p-btn-primary' : 'p-btn-soft'} p-btn-sm select-loc-btn" data-id="${loc.id}">
          ${loc.id === state.locationId ? 'Active' : 'Select'}
        </button>
      </div>
    `).join('')}
  `);
  sheetContent.querySelectorAll('.select-loc-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.locationId = btn.dataset.id;
      syncLocationUI();
      closeSheet();
      showToast(`Switched to Bon Bouquet ${currentLoc().shortName}`);
    });
  });
}

$('locPickerBtn').addEventListener('click', openLocationSheet);
$('profileSwitchLoc').addEventListener('click', openLocationSheet);

// 5. Loyalty Card & Rewards
function nextRewardProgress(petals) {
  const next = REWARDS.find((reward) => reward.cost > petals);
  if (!next) return { percent: 100, message: 'All rewards available — redeem in Rewards!' };
  const remaining = next.cost - petals;
  return {
    percent: Math.min(99, Math.round((petals / next.cost) * 100)),
    message: `${remaining} ${remaining === 1 ? 'Petal' : 'Petals'} to ${next.progressName}`
  };
}

function syncPetalsUI() {
  $('petalCount').textContent = state.petals;
  $('rewardsBalanceText').textContent = `${state.petals} Petals`;
  const progress = nextRewardProgress(state.petals);
  $('petalFill').style.width = `${progress.percent}%`;
  $('petalNextText').textContent = progress.message;
  renderRewards();
}

function renderRewards() {
  $('rewardsList').innerHTML = REWARDS.map((r) => {
    const canRedeem = state.petals >= r.cost;
    return `
      <div class="reward-card">
        <div>
          <span class="reward-pts">${r.cost} Petals</span>
          <div style="font-family:var(--font-serif);font-size:20px;font-weight:600;">${r.title}</div>
          <div style="font-size:12px;color:var(--ink-soft);">${r.desc}</div>
        </div>
        <button type="button" class="p-btn ${canRedeem ? 'p-btn-primary' : 'p-btn-soft'} p-btn-sm redeem-btn" data-id="${r.id}" ${canRedeem ? '' : 'disabled style="opacity:.55;cursor:not-allowed;"'}>
          ${canRedeem ? 'Redeem' : 'Locked'}
        </button>
      </div>
    `;
  }).join('');

  $('rewardsList').querySelectorAll('.redeem-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const reward = REWARDS.find((r) => r.id === btn.dataset.id);
      if (!reward || state.petals < reward.cost) return;
      state.petals -= reward.cost;
      syncPetalsUI();
      showToast(`Demo Reward Redeemed: ${reward.title}`);
    });
  });
}

$('openQrBtn').addEventListener('click', () => {
  openSheet(`
    <div style="text-align:center;">
      <span class="demo-chip">Demo Member Pass</span>
      <h3 style="font-family:var(--font-serif);font-size:28px;margin:10px 0 4px;">Bouquet Club · Gold</h3>
      <p style="font-size:13px;color:var(--ink-muted);margin:0 0 16px;">Scan at Mid Beach or South Beach register to earn Petals.</p>
      <div style="width:170px;height:170px;margin:0 auto 14px;background:#FFF;border:1px solid var(--border-strong);border-radius:18px;display:grid;place-items:center;padding:14px;">
        <svg viewBox="0 0 100 100" width="140" height="140" fill="#231A15" aria-label="Demo QR Code">
          <rect x="6" y="6" width="26" height="26" rx="4"/><rect x="11" y="11" width="16" height="16" fill="#FFF"/><rect x="15" y="15" width="8" height="8"/>
          <rect x="68" y="6" width="26" height="26" rx="4"/><rect x="73" y="11" width="16" height="16" fill="#FFF"/><rect x="77" y="15" width="8" height="8"/>
          <rect x="6" y="68" width="26" height="26" rx="4"/><rect x="11" y="73" width="16" height="16" fill="#FFF"/><rect x="15" y="77" width="8" height="8"/>
          <rect x="40" y="10" width="8" height="8"/><rect x="52" y="10" width="8" height="8"/><rect x="40" y="24" width="14" height="8"/>
          <rect x="10" y="42" width="16" height="8"/><rect x="34" y="42" width="24" height="14" rx="3" fill="#B95F45"/><rect x="66" y="42" width="24" height="8"/>
          <rect x="42" y="66" width="12" height="12"/><rect x="62" y="62" width="10" height="24"/><rect x="78" y="70" width="14" height="20"/>
        </svg>
      </div>
      <div style="font-weight:700;letter-spacing:.12em;font-size:13px;">BB-4821 · ${state.petals} PETALS</div>
      <button type="button" class="p-btn p-btn-dark p-btn-block" id="closeQrBtn" style="margin-top:16px;">Done</button>
    </div>
  `);
  $('closeQrBtn').addEventListener('click', closeSheet);
});

if ($('openWalletBtn')) {
  $('openWalletBtn').addEventListener('click', () => {
    const progress = nextRewardProgress(state.petals);
    const alertLine = `Bon Bouquet is nearby — ${progress.message}`;
    openSheet(`
      <div style="text-align:left;">
        <span class="demo-chip">Apple &amp; Google Wallet · Planned</span>
        <h3 style="font-family:var(--font-serif);font-size:26px;margin:10px 0 6px;">Lives right next to your credit cards.</h3>
        <p style="font-size:13px;color:var(--ink-muted);margin:0 0 14px;">
          A future Wallet pass may appear when you are near either café, depending on your device and settings. This is a simulation; pass signing, updates and integration are not live.
        </p>

        <div style="background:linear-gradient(145deg,#241712,#160E0B);color:#FAF6F0;border-radius:18px;padding:16px;margin-bottom:14px;border:1px solid rgba(207,168,102,0.25);">
          <div style="text-align:center;font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:rgba(250,246,240,0.55);margin-bottom:10px;">iPhone Lock Screen Preview · 9:41 AM</div>
          <div style="background:rgba(250,246,240,0.12);backdrop-filter:blur(10px);border:1px solid rgba(250,246,240,0.16);border-radius:14px;padding:12px 13px;display:flex;align-items:flex-start;gap:11px;">
            <img src="../assets/real/crest_terracotta.webp" alt="" style="width:28px;height:36px;object-fit:contain;background:#F6F1E9;border-radius:7px;padding:3px;flex-shrink:0;" />
            <div>
              <div style="display:flex;justify-content:space-between;gap:8px;font-size:11px;color:#F2AE80;font-weight:600;">
                <span>BON BOUQUET · NEARBY</span>
                <span style="opacity:0.7;">now</span>
              </div>
              <div style="font-size:12.5px;line-height:1.4;margin-top:3px;color:#FAF6F0;">${alertLine}</div>
            </div>
          </div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:10px;border-top:1px solid rgba(250,246,240,0.10);font-size:11px;color:#CFA866;">
            <span>BOUQUET CLUB · GOLD</span>
            <span>${state.petals} PETALS</span>
          </div>
        </div>

        <button type="button" class="p-btn p-btn-dark p-btn-block" id="walletAddConfirmBtn">Save Pass to Wallet (Demo)</button>
      </div>
    `);
    $('walletAddConfirmBtn').addEventListener('click', () => {
      closeSheet();
      showToast('Wallet preview only — no pass has been installed');
    });
  });
}

// Exclusive Offer Claim Buttons
document.querySelectorAll('.claim-offer-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    btn.textContent = 'Activated ✓';
    btn.classList.remove('p-btn-soft');
    btn.classList.add('p-btn-dark');
    showToast(`${btn.dataset.offer} saved to your demo pass`);
  });
});

// 6. Interactive Menu & Order Ahead Bag
function addToBag(item, mods = []) {
  const modTotal = mods.reduce((s, m) => s + m.price, 0);
  state.bag.push({
    uid: Date.now() + Math.random(),
    name: item.name,
    mods: mods.map((m) => m.label),
    price: item.price + modTotal
  });
  syncBagBar();
  showToast(`Added ${item.name} to demo bag`);
}

function syncBagBar() {
  const bar = $('bagBar');
  if (!state.bag.length) {
    bar.classList.add('is-hidden');
    return;
  }
  const total = state.bag.reduce((s, i) => s + i.price, 0);
  $('bagBarCount').textContent = `${state.bag.length} ${state.bag.length === 1 ? 'item' : 'items'} · ${currentLoc().shortName}`;
  $('bagBarTotal').textContent = `$${total.toFixed(2)} →`;
  bar.classList.remove('is-hidden');
}

function openCustomizeSheet(item) {
  const selected = new Set();
  const isDrink = Boolean(item.isDrink);
  openSheet(`
    <h3 style="font-family:var(--font-serif);font-size:26px;margin:0 0 4px;">${item.name}</h3>
    <p style="font-size:13px;color:var(--ink-soft);margin:0 0 14px;">${item.description}</p>
    ${isDrink ? `
      <div style="font-size:11.5px;font-weight:700;text-transform:uppercase;letter-spacing:.1em;color:var(--ink-muted);margin-bottom:8px;">Customize (Optional)</div>
      ${DRINK_MODIFIERS.map((m) => `
        <label class="profile-row" style="cursor:pointer;">
          <span>${m.label} (+$${m.price.toFixed(2)})</span>
          <input type="checkbox" class="mod-chk" data-id="${m.id}" style="accent-color:var(--terracotta);width:18px;height:18px;" />
        </label>
      `).join('')}
    ` : ''}
    <button type="button" class="p-btn p-btn-primary p-btn-block" id="confirmAddBtn" style="margin-top:12px;">
      Add to Demo Bag · $${item.price.toFixed(2)}
    </button>
  `);

  sheetContent.querySelectorAll('.mod-chk').forEach((chk) => {
    chk.addEventListener('change', () => {
      if (chk.checked) selected.add(chk.dataset.id);
      else selected.delete(chk.dataset.id);
      const extra = DRINK_MODIFIERS.filter((m) => selected.has(m.id)).reduce((s, m) => s + m.price, 0);
      $('confirmAddBtn').textContent = `Add to Demo Bag · $${(item.price + extra).toFixed(2)}`;
    });
  });

  $('confirmAddBtn').addEventListener('click', () => {
    const mods = DRINK_MODIFIERS.filter((m) => selected.has(m.id));
    addToBag(item, mods);
    closeSheet();
  });
}

function renderAppMenu() {
  $('appMenuCats').innerHTML = MENU_CATEGORIES.map((c) => `
    <button type="button" class="cat-pill ${state.menuCat === c.id ? 'is-active' : ''}" data-cat="${c.id}">${c.label}</button>
  `).join('');
  $('appMenuCats').querySelectorAll('.cat-pill').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.menuCat = btn.dataset.cat;
      renderAppMenu();
    });
  });

  const items = state.menuCat === 'signatures'
    ? MENU_ITEMS.filter((i) => i.signature)
    : MENU_ITEMS.filter((i) => i.category === state.menuCat);

  $('appMenuList').innerHTML = items.map((item) => `
    <article class="app-menu-item">
      ${item.image ? `<img src="${item.image}" alt="${item.name}" class="reorder-thumb" loading="lazy" />` : ''}
      <div style="flex:1;min-width:0;">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <span class="item-price">$${item.price.toFixed(2)}</span>
      </div>
      <button type="button" class="p-btn p-btn-soft p-btn-sm add-item-btn" data-id="${item.id}">+ Add</button>
    </article>
  `).join('');

  $('appMenuList').querySelectorAll('.add-item-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = MENU_ITEMS.find((i) => i.id === btn.dataset.id);
      if (item) openCustomizeSheet(item);
    });
  });
}

$('quickReorderBtn').addEventListener('click', () => {
  addToBag({ name: 'Rose Latte (16oz Iced)', price: 7.50 }, [{ label: 'Oat Milk', price: 0.50 }]);
});

$('bagBar').addEventListener('click', () => {
  const total = state.bag.reduce((s, i) => s + i.price, 0);
  const earnPetals = Math.round(total * 5);
  openSheet(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
      <h3 style="font-family:var(--font-serif);font-size:26px;margin:0;">Order Ahead Bag</h3>
      <span class="demo-chip">No Real Charge</span>
    </div>
    <p style="font-size:12.5px;color:var(--ink-muted);margin:0 0 14px;">Pickup at <strong>${currentLoc().name}</strong> · Ready in ${currentLoc().pickupEstimate}</p>
    ${state.bag.map((b, idx) => `
      <div class="profile-row">
        <div>
          <strong>${b.name}</strong>
          ${b.mods.length ? `<div style="font-size:11.5px;color:var(--ink-muted);">${b.mods.join(', ')}</div>` : ''}
        </div>
        <div style="display:flex;align-items:center;gap:10px;">
          <strong>$${b.price.toFixed(2)}</strong>
          <button type="button" class="sec-link remove-bag-btn" data-idx="${idx}" aria-label="Remove item">✕</button>
        </div>
      </div>
    `).join('')}
    <div style="display:flex;justify-content:space-between;padding:12px 2px;font-weight:700;font-size:15px;">
      <span>Demo Subtotal (+${earnPetals} Petals at 5/$1)</span>
      <span>$${total.toFixed(2)}</span>
    </div>
    <button type="button" class="p-btn p-btn-primary p-btn-block" id="placeDemoOrderBtn">
      Simulate Order Ahead · $${total.toFixed(2)}
    </button>
  `);

  sheetContent.querySelectorAll('.remove-bag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.bag.splice(Number(btn.dataset.idx), 1);
      syncBagBar();
      if (state.bag.length) $('bagBar').click();
      else closeSheet();
    });
  });

  $('placeDemoOrderBtn').addEventListener('click', () => {
    state.petals += earnPetals;
    state.bag = [];
    syncBagBar();
    syncPetalsUI();
    openSheet(`
      <div style="text-align:center;padding:8px 0;">
        <span class="offer-badge">Demo Order Confirmed · #BB-${Math.floor(100 + Math.random() * 899)}</span>
        <h3 style="font-family:var(--font-serif);font-size:28px;margin:12px 0 6px;">Barista is crafting your order</h3>
        <p style="font-size:13px;color:var(--ink-soft);margin:0 0 16px;">Estimated pickup at <strong>${currentLoc().shortName}</strong> in ${currentLoc().pickupEstimate}. +${earnPetals} Demo Petals added.</p>
        <div style="background:var(--linen);border-radius:14px;padding:12px;font-size:12px;color:var(--ink-muted);margin-bottom:14px;">
          Simulation only — no order was transmitted to the café and no payment was processed.
        </div>
        <button type="button" class="p-btn p-btn-dark p-btn-block" id="doneOrderBtn">Back to App</button>
      </div>
    `);
    $('doneOrderBtn').addEventListener('click', closeSheet);
  });
});

// 7. In-App Photo Latte Studio (Local Photorealistic Canvas)
const appCanvas = $('appLatteCanvas');
const appCtx = appCanvas.getContext('2d');
const cupImg = new Image();
cupImg.src = '../assets/img/latte_cup_app.webp?v=5';
const appPresetImgs = {};
Object.entries({
  portrait: '../assets/img/latte_sample_portrait.webp',
  frenchie: '../assets/img/latte_sample_frenchie.webp',
  crest: '../assets/real/crest_espresso.webp'
}).forEach(([k, src]) => {
  const im = new Image();
  im.onload = () => { if (appLattePreset === k) renderAppLatte(); };
  im.src = src;
  appPresetImgs[k] = im;
});
let appLattePreset = 'portrait';
let appUserImg = null;
let appObjUrl = null;

function renderAppLatte() {
  const w = appCanvas.width;
  const h = appCanvas.height;
  appCtx.clearRect(0, 0, w, h);
  if (cupImg.complete && cupImg.naturalWidth > 0) {
    appCtx.drawImage(cupImg, 0, 0, w, h);
  }
  const cx = w * 0.50;
  const cy = h * 0.50;
  const r = w * 0.206;
  const img = appUserImg || appPresetImgs[appLattePreset];
  if (!img || !img.complete || img.naturalWidth === 0) return;

  appCtx.save();
  appCtx.beginPath();
  appCtx.arc(cx, cy, r, 0, Math.PI * 2);
  appCtx.clip();

  const aspect = img.width / img.height;
  let dw, dh;
  if (!appUserImg && appLattePreset === 'crest') {
    dh = r * 1.48; dw = dh * aspect;
    appCtx.filter = 'sepia(80%) brightness(112%) contrast(95%)';
    appCtx.globalAlpha = 0.78;
  } else {
    dw = r * 2.04; dh = dw / aspect;
    if (dh < r * 2.04) { dh = r * 2.04; dw = dh * aspect; }
    appCtx.filter = 'grayscale(100%) sepia(62%) contrast(116%) brightness(98%)';
    appCtx.globalAlpha = 0.76;
  }
  appCtx.globalCompositeOperation = 'multiply';
  appCtx.drawImage(img, cx - dw / 2, cy - dh / 2, dw, dh);
  appCtx.restore();
}
cupImg.onload = renderAppLatte;

$('shareInviteBtn')?.addEventListener('click', () => {
  showToast('Demo invite link copied — friend gets a free $2 Photo Print!');
});

document.querySelectorAll('.app-latte-preset').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.app-latte-preset').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    appUserImg = null;
    appLattePreset = btn.dataset.preset;
    renderAppLatte();
  });
});

$('appLatteFile').addEventListener('change', (e) => {
  const file = e.target.files?.[0];
  if (!file || file.size > 5 * 1024 * 1024) return;
  if (appObjUrl) URL.revokeObjectURL(appObjUrl);
  appObjUrl = URL.createObjectURL(file);
  const img = new Image();
  img.onload = () => { appUserImg = img; renderAppLatte(); showToast('Photo previewed locally on foam'); };
  img.src = appObjUrl;
});

$('addLatteToBagBtn').addEventListener('click', () => {
  addToBag({ name: 'Personalized Photo Latte', price: 6.50 }, [{ label: 'Foam Print Preview', price: 2.00 }]);
});

// 8. Reservations Handoff Sheet
function openReserveSheet() {
  const loc = currentLoc();
  openSheet(`
    <h3 style="font-family:var(--font-serif);font-size:26px;margin:0 0 6px;">Reserve a Table</h3>
    <p style="font-size:13px;color:var(--ink-soft);margin:0 0 14px;">Select your café and continue on the official booking partner.</p>
    <div class="profile-row">
      <div><strong>Mid Beach</strong><div style="font-size:12px;color:var(--ink-muted);">3865 Indian Creek Dr · Resy</div></div>
      <a href="${LOCATIONS[0].bookingUrl}" target="_blank" rel="noopener noreferrer" class="p-btn p-btn-primary p-btn-sm">Open Resy &rarr;</a>
    </div>
    <div class="profile-row">
      <div><strong>South Beach</strong><div style="font-size:12px;color:var(--ink-muted);">803 5th St (Upsun) · OpenTable</div></div>
      <a href="${LOCATIONS[1].bookingUrl}" target="_blank" rel="noopener noreferrer" class="p-btn p-btn-primary p-btn-sm">OpenTable &rarr;</a>
    </div>
    <p style="font-size:11.5px;color:var(--ink-muted);margin:10px 0 0;">Walk-ins welcome daily 7 AM – 5 PM. Concept preview does not create bookings automatically.</p>
  `);
}
$('openReserveQuick').addEventListener('click', openReserveSheet);
$('openReserveProfile').addEventListener('click', openReserveSheet);

// 9. Digital Gift Card Builder Sheet
const GIFT_THEMES = {
  terracotta: 'linear-gradient(135deg, #B95F45, #6D301E)',
  espresso: 'linear-gradient(135deg, #2A1F19, #543D30)',
  rose: 'linear-gradient(135deg, #9A6466, #5A353B)'
};

function openGiftSheet() {
  openSheet(`
    <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
      <h3 style="font-family:var(--font-serif);font-size:26px;margin:0;">Digital Gift Card</h3>
      <span class="demo-chip">Demo Only</span>
    </div>
    <div class="gift-preview" id="giftCardPreview" style="background:${GIFT_THEMES[state.giftTheme]};">
      <div style="display:flex;justify-content:space-between;font-size:11px;letter-spacing:.14em;text-transform:uppercase;opacity:.85;">
        <span>Bon Bouquet Café</span><span>Miami Beach</span>
      </div>
      <div>
        <div style="font-family:var(--font-serif);font-size:38px;line-height:1;" id="giftAmtLabel">$${state.giftAmount}</div>
        <div style="font-size:12px;opacity:.9;margin-top:4px;">Redeemable at Mid Beach &amp; South Beach</div>
      </div>
    </div>
    <div class="pill-row" style="margin-bottom:10px;">
      <button type="button" class="cat-pill ${state.giftAmount === 25 ? 'is-active' : ''} gift-amt" data-amt="25">$25</button>
      <button type="button" class="cat-pill ${state.giftAmount === 50 ? 'is-active' : ''} gift-amt" data-amt="50">$50</button>
      <button type="button" class="cat-pill ${state.giftAmount === 100 ? 'is-active' : ''} gift-amt" data-amt="100">$100</button>
      <button type="button" class="cat-pill gift-theme" data-theme="terracotta">Terracotta</button>
      <button type="button" class="cat-pill gift-theme" data-theme="espresso">Espresso</button>
      <button type="button" class="cat-pill gift-theme" data-theme="rose">Rose</button>
    </div>
    <button type="button" class="p-btn p-btn-primary p-btn-block" id="sendGiftDemoBtn">Preview Gift Send (No Charge)</button>
  `);

  sheetContent.querySelectorAll('.gift-amt').forEach((b) => {
    b.addEventListener('click', () => {
      state.giftAmount = Number(b.dataset.amt);
      $('giftAmtLabel').textContent = `$${state.giftAmount}`;
      sheetContent.querySelectorAll('.gift-amt').forEach((x) => x.classList.remove('is-active'));
      b.classList.add('is-active');
    });
  });
  sheetContent.querySelectorAll('.gift-theme').forEach((b) => {
    b.addEventListener('click', () => {
      state.giftTheme = b.dataset.theme;
      $('giftCardPreview').style.background = GIFT_THEMES[state.giftTheme];
    });
  });
  $('sendGiftDemoBtn').addEventListener('click', () => {
    closeSheet();
    showToast(`Demo $${state.giftAmount} Gift Card previewed!`);
  });
}

$('openGiftQuick').addEventListener('click', openGiftSheet);
$('openGiftFromRewards').addEventListener('click', openGiftSheet);

// 10. iOS & Android Native Roadmap Sheet
$('openNativeInfo').addEventListener('click', () => {
  openSheet(`
    <h3 style="font-family:var(--font-serif);font-size:26px;margin:0 0 8px;">iOS, Android &amp; TETT Loyalty Core</h3>
    <p style="font-size:13px;color:var(--ink-soft);line-height:1.55;margin:0 0 12px;">
      This mobile-first PWA is engineered with clean separation between UI shell, shared verified catalog, and future server-authoritative APIs.
    </p>
    <ul style="font-size:12.5px;color:var(--ink-soft);padding-left:18px;line-height:1.6;margin:0 0 14px;">
      <li><strong>Phase 1 (Now):</strong> Installable PWA with offline-safe shell &amp; interactive demo state.</li>
      <li><strong>Phase 2 (Production):</strong> POS integration (Square / Toast), server-authoritative rewards ledger, Apple Wallet / Google Wallet passes.</li>
      <li><strong>Phase 3 (Native):</strong> App Store &amp; Google Play release via Capacitor or native Swift/Kotlin shell with push notifications.</li>
    </ul>
    <button type="button" class="p-btn p-btn-dark p-btn-block" id="closeNativeBtn">Close</button>
  `);
  $('closeNativeBtn').addEventListener('click', closeSheet);
});

// Initialize
syncLocationUI();
syncPetalsUI();
renderAppMenu();
