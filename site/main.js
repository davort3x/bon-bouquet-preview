import { LOCATIONS, MENU_ITEMS } from '../data/bon-bouquet-data.js';

// 1. Floating Header Scroll State + Subtle Hero Cinema Parallax
const siteHeader = document.getElementById('siteHeader');
const heroCinemaCard = document.getElementById('heroCinemaCard');
const heroPourVideo = document.getElementById('heroPourVideo');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSaveData = Boolean(navigator.connection && navigator.connection.saveData);

if (siteHeader && siteHeader.classList.contains('is-over-hero')) {
  const onScroll = () => {
    const y = window.scrollY;
    siteHeader.classList.toggle('is-scrolled', y > 56);
    if (heroCinemaCard && !prefersReducedMotion && window.innerWidth > 1020 && y < 700) {
      heroCinemaCard.style.transform = `translate3d(0, ${Math.round(y * -0.06)}px, 0)`;
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Hydrate Hero Slow-Mo Coffee Pour Video after first paint (zero LCP impact)
if (heroPourVideo && !prefersReducedMotion && !isSaveData) {
  const hydrateHeroPour = () => {
    if (!heroPourVideo.src && heroPourVideo.dataset.src) {
      heroPourVideo.src = heroPourVideo.dataset.src;
      heroPourVideo.playbackRate = 0.72;
      heroPourVideo.play().catch(() => {});
    }
  };
  if ('requestIdleCallback' in window) {
    requestIdleCallback(hydrateHeroPour, { timeout: 900 });
  } else {
    window.addEventListener('load', () => setTimeout(hydrateHeroPour, 250), { once: true });
  }
}

// 2. Mobile Navigation Drawer
const menuToggle = document.getElementById('menuToggle');
const siteNav = document.getElementById('siteNav');
if (menuToggle && siteNav) {
  menuToggle.addEventListener('click', () => {
    const open = siteNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && siteNav.classList.contains('is-open')) {
      siteNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });
}

// 3. Reveal-on-Scroll (Respects reduced motion)
const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.reveal');
if (!prefersReduced && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-visible'));
}

// 4. TETT Motion — "Bonjour Miami" Sticky Scroll Choreography + Lazy Ambient Video
const storyChapters = document.querySelectorAll('.story-chapter');
const storyLayers = document.querySelectorAll('.story-layer');
const storyFrame = document.getElementById('storyFrame');
const storyCaption = document.getElementById('storyCaption');
const saveData = Boolean(navigator.connection && navigator.connection.saveData);
let storyInView = false;
let activeStoryIdx = 0;

const captions = [
  '01 · The Morning Pour — Espresso & Florals',
  '02 · Botanical Lounge — Neon Crest & Velvet',
  '03 · Sunlit Patio Energy — Mid Beach Brunch',
  '04 · South Beach — 803 5th St at Upsun Hotel'
];

function syncAmbientVideos() {
  storyLayers.forEach((layer, i) => {
    if (layer.tagName !== 'VIDEO') return;
    if (i === activeStoryIdx && storyInView && !prefersReduced && !saveData) {
      if (!layer.src && layer.dataset.src) {
        layer.src = layer.dataset.src;
      }
      layer.play().catch(() => {});
    } else {
      layer.pause();
    }
  });
}

function activateChapter(idx) {
  activeStoryIdx = idx;
  storyChapters.forEach((c, i) => c.classList.toggle('is-active', i === idx));
  storyLayers.forEach((l, i) => l.classList.toggle('is-active', i === idx));
  if (storyCaption) storyCaption.textContent = captions[idx] || captions[0];
  syncAmbientVideos();
}

storyChapters.forEach((chapter, idx) => {
  chapter.addEventListener('click', () => activateChapter(idx));
  chapter.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      activateChapter(idx);
    }
  });
});

if ('IntersectionObserver' in window && storyFrame) {
  const frameIO = new IntersectionObserver((entries) => {
    storyInView = Boolean(entries[0]?.isIntersecting);
    syncAmbientVideos();
  }, { threshold: 0.15 });
  frameIO.observe(storyFrame);
}

if (!prefersReduced && 'IntersectionObserver' in window && storyChapters.length) {
  const chapterIO = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        activateChapter(Number(entry.target.dataset.step));
      }
    });
  }, { rootMargin: '-34% 0px -44% 0px', threshold: 0.1 });
  storyChapters.forEach((c) => chapterIO.observe(c));
}

// 5. Interactive Photo Latte Studio (100% Local Canvas Processing)
const canvas = document.getElementById('photoLatteCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
const cupImg = new Image();
cupImg.src = '../assets/img/latte_cup_top.webp';

let userImg = null;
let userObjectUrl = null;
let currentPreset = 'bonjour';
let currentZoom = 1;

function drawPresetArtwork(targetCtx, cx, cy, r, preset) {
  targetCtx.save();
  targetCtx.fillStyle = '#6E462C';
  targetCtx.strokeStyle = '#6E462C';
  targetCtx.textAlign = 'center';
  targetCtx.textBaseline = 'middle';

  if (preset === 'bonjour') {
    targetCtx.font = `italic 500 ${Math.round(r * 0.34)}px "Cormorant Garamond", Georgia, serif`;
    targetCtx.fillText('Bonjour', cx, cy - r * 0.16);
    targetCtx.font = `600 ${Math.round(r * 0.16)}px "Plus Jakarta Sans", sans-serif`;
    targetCtx.fillText('MIAMI BEACH', cx, cy + r * 0.14);
    targetCtx.lineWidth = 2.5;
    targetCtx.beginPath();
    targetCtx.arc(cx, cy, r * 0.78, 0, Math.PI * 2);
    targetCtx.stroke();
    targetCtx.font = `500 ${Math.round(r * 0.11)}px "Plus Jakarta Sans", sans-serif`;
    targetCtx.fillText('✦ BON BOUQUET ✦', cx, cy + r * 0.42);
  } else if (preset === 'rose') {
    targetCtx.lineWidth = 3;
    for (let i = 0; i < 8; i++) {
      const a = (i * Math.PI) / 4;
      targetCtx.beginPath();
      targetCtx.ellipse(cx + Math.cos(a) * r * 0.28, cy + Math.sin(a) * r * 0.28, r * 0.22, r * 0.12, a, 0, Math.PI * 2);
      targetCtx.stroke();
    }
    targetCtx.beginPath();
    targetCtx.arc(cx, cy, r * 0.16, 0, Math.PI * 2);
    targetCtx.stroke();
    targetCtx.font = `italic 500 ${Math.round(r * 0.15)}px "Cormorant Garamond", Georgia, serif`;
    targetCtx.fillText('Bon Bouquet', cx, cy + r * 0.62);
  } else if (preset === 'palm') {
    targetCtx.lineWidth = 4;
    targetCtx.beginPath();
    targetCtx.moveTo(cx, cy + r * 0.52);
    targetCtx.quadraticCurveTo(cx - r * 0.08, cy, cx + r * 0.02, cy - r * 0.34);
    targetCtx.stroke();
    [-2.5, -1.9, -1.2, -0.5, 0.2, 0.7].forEach((ang) => {
      targetCtx.beginPath();
      targetCtx.moveTo(cx + r * 0.02, cy - r * 0.32);
      targetCtx.quadraticCurveTo(
        cx + Math.cos(ang) * r * 0.32,
        cy - r * 0.34 + Math.sin(ang) * r * 0.2,
        cx + Math.cos(ang) * r * 0.56,
        cy - r * 0.14 + Math.sin(ang) * r * 0.32
      );
      targetCtx.stroke();
    });
  }
  targetCtx.restore();
}

function renderLatte() {
  if (!ctx || !canvas) return;
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  if (cupImg.complete && cupImg.naturalWidth > 0) {
    ctx.drawImage(cupImg, 0, 0, w, h);
  } else {
    ctx.fillStyle = '#E7DDD0';
    ctx.fillRect(0, 0, w, h);
  }

  const cx = w * 0.495;
  const cy = h * 0.50;
  const r = w * 0.195;

  if (!userImg && !currentPreset) return;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  if (userImg) {
    const aspect = userImg.width / userImg.height;
    let drawW = r * 2 * currentZoom;
    let drawH = drawW / aspect;
    if (drawH < r * 2 * currentZoom) {
      drawH = r * 2 * currentZoom;
      drawW = drawH * aspect;
    }
    ctx.filter = 'grayscale(100%) sepia(55%) contrast(112%) brightness(96%)';
    ctx.globalAlpha = 0.74;
    ctx.globalCompositeOperation = 'multiply';
    ctx.drawImage(userImg, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
  } else if (currentPreset) {
    ctx.globalAlpha = 0.78;
    ctx.globalCompositeOperation = 'multiply';
    ctx.translate(cx, cy);
    ctx.scale(currentZoom, currentZoom);
    ctx.translate(-cx, -cy);
    drawPresetArtwork(ctx, cx, cy, r, currentPreset);
  }

  ctx.globalCompositeOperation = 'source-over';
  ctx.filter = 'none';
  const grad = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r);
  grad.addColorStop(0, 'rgba(246, 240, 228, 0)');
  grad.addColorStop(1, 'rgba(242, 232, 214, 0.55)');
  ctx.fillStyle = grad;
  ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
  ctx.restore();
}

cupImg.onload = renderLatte;

document.querySelectorAll('.latte-presets [data-preset]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.latte-presets .chip-btn').forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    userImg = null;
    currentPreset = btn.dataset.preset;
    renderLatte();
  });
});

const resetBtn = document.getElementById('latteResetBtn');
if (resetBtn) {
  resetBtn.addEventListener('click', () => {
    document.querySelectorAll('.latte-presets .chip-btn').forEach((b) => b.classList.remove('is-active'));
    resetBtn.classList.add('is-active');
    if (userObjectUrl) { URL.revokeObjectURL(userObjectUrl); userObjectUrl = null; }
    userImg = null;
    currentPreset = null;
    renderLatte();
  });
}

const fileInput = document.getElementById('latteFileInput');
if (fileInput) {
  fileInput.addEventListener('change', (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) { alert('Please choose an image smaller than 5 MB.'); return; }
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { alert('Supported formats: JPG, PNG, or WebP.'); return; }
    if (userObjectUrl) URL.revokeObjectURL(userObjectUrl);
    userObjectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      userImg = img;
      currentPreset = null;
      document.querySelectorAll('.latte-presets .chip-btn').forEach((b) => b.classList.remove('is-active'));
      renderLatte();
    };
    img.src = userObjectUrl;
  });
}

const zoomSlider = document.getElementById('latteZoom');
if (zoomSlider) {
  zoomSlider.addEventListener('input', (e) => {
    currentZoom = Number(e.target.value);
    renderLatte();
  });
}

// 6. Interactive Homepage Menu Preview
const homeMenuTabs = document.getElementById('homeMenuTabs');
const homeMenuList = document.getElementById('homeMenuList');

function renderHomeMenu(catId) {
  if (!homeMenuList) return;
  const items = catId === 'signatures'
    ? MENU_ITEMS.filter((i) => i.signature)
    : MENU_ITEMS.filter((i) => i.category === catId);

  homeMenuList.innerHTML = items.slice(0, 6).map((item) => `
    <div class="menu-row">
      <div>
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        ${item.dietary ? item.dietary.map((d) => `<span class="dietary-tag">${d}</span>`).join(' ') : ''}
      </div>
      <span class="menu-price">$${item.price.toFixed(2)}</span>
    </div>
  `).join('');
}

if (homeMenuTabs) {
  homeMenuTabs.querySelectorAll('.menu-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      homeMenuTabs.querySelectorAll('.menu-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      renderHomeMenu(tab.dataset.cat);
    });
  });
  renderHomeMenu('signatures');
}

// 7. Multi-Location Architectural Switcher (Updates Dual Real Photos + Links)
const locButtons = document.querySelectorAll('.loc-btn');
function updateLocation(locId) {
  const loc = LOCATIONS.find((l) => l.id === locId) || LOCATIONS[0];
  document.getElementById('locDistrict').textContent = loc.district;
  document.getElementById('locName').textContent = loc.name;
  document.getElementById('locDesc').textContent = loc.description;
  document.getElementById('locAddress').textContent = loc.address;
  document.getElementById('locHours').textContent = loc.hours;
  const phoneEl = document.getElementById('locPhone');
  phoneEl.textContent = loc.phone;
  phoneEl.href = loc.phoneHref;
  document.getElementById('locProvider').textContent = loc.bookingProvider;
  document.getElementById('locReserveBtn').href = loc.bookingUrl;
  document.getElementById('locMapsBtn').href = loc.mapsUrl;

  const imgEl = document.getElementById('locImage');
  imgEl.src = loc.image;
  imgEl.alt = `${loc.name} exterior`;
  const img2El = document.getElementById('locImageSecondary');
  if (img2El && loc.secondaryImage) {
    img2El.src = loc.secondaryImage;
    img2El.alt = `${loc.name} signature floral signage`;
  }

  locButtons.forEach((btn) => {
    const active = btn.dataset.loc === loc.id;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-selected', String(active));
  });
}

locButtons.forEach((btn) => {
  btn.addEventListener('click', () => updateLocation(btn.dataset.loc));
});

// 8. Safe-Mock Private Events Inquiry Handler (Preview Only — No External Send)
const eventsForm = document.getElementById('eventsQuickForm');
const eventsStatus = document.getElementById('eventsFormStatus');
if (eventsForm && eventsStatus) {
  eventsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    eventsStatus.textContent = 'Preview confirmed — in production this routes directly to hello@bbcafemiami.com.';
    eventsForm.reset();
  });
}
const openEventsBtn = document.getElementById('openEventsModalBtn');
if (openEventsBtn && eventsForm) {
  openEventsBtn.addEventListener('click', () => {
    eventsForm.querySelector('input')?.focus();
  });
}

