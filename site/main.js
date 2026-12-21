import { LOCATIONS, MENU_ITEMS } from '../data/bon-bouquet-data.js';

// 1. Floating Header Scroll State + Full-Bleed Slow-Mo Hero Video Hydration
const siteHeader = document.getElementById('siteHeader');
const cinemaHero = document.getElementById('cinemaHero');
const heroBgVideo = document.getElementById('heroBgVideo');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const isSaveData = Boolean(navigator.connection && navigator.connection.saveData);

if (siteHeader && siteHeader.classList.contains('is-over-hero')) {
  const onScroll = () => {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 56);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

// Hydrate Full-Bleed Hero Slow-Mo Coffee Pour Video after first paint (zero LCP impact)
if (heroBgVideo && !prefersReducedMotion && !isSaveData) {
  let heroInView = true;

  const hydrateHeroBg = () => {
    const src = window.innerWidth <= 768
      ? heroBgVideo.dataset.srcMobile
      : heroBgVideo.dataset.srcDesktop;
    if (!heroBgVideo.src && src) {
      heroBgVideo.addEventListener('playing', () => {
        heroBgVideo.classList.add('is-playing');
      }, { once: true });
      heroBgVideo.src = src;
      heroBgVideo.playbackRate = 0.72;
      if (heroInView) heroBgVideo.play().catch(() => {});
    }
  };

  if ('IntersectionObserver' in window && cinemaHero) {
    const heroIO = new IntersectionObserver((entries) => {
      heroInView = Boolean(entries[0]?.isIntersecting);
      if (!heroBgVideo.src) return;
      if (heroInView) {
        heroBgVideo.play().catch(() => {});
      } else {
        heroBgVideo.pause();
      }
    }, { threshold: 0.05 });
    heroIO.observe(cinemaHero);
  }

  if ('requestIdleCallback' in window) {
    requestIdleCallback(hydrateHeroBg, { timeout: 800 });
  } else {
    window.addEventListener('load', () => setTimeout(hydrateHeroBg, 180), { once: true });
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

if (!prefersReduced && storyChapters.length) {
  let storyTicking = false;
  const updateActiveChapterByScroll = () => {
    storyTicking = false;
    const anchorY = window.innerHeight * 0.58;
    let bestIdx = activeStoryIdx;
    let bestDist = Infinity;
    storyChapters.forEach((chapter, idx) => {
      const rect = chapter.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight) return;
      const center = rect.top + rect.height * 0.5;
      const dist = Math.abs(center - anchorY);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = idx;
      }
    });
    if (bestIdx !== activeStoryIdx) {
      activateChapter(bestIdx);
    }
  };
  window.addEventListener('scroll', () => {
    if (!storyTicking) {
      storyTicking = true;
      requestAnimationFrame(updateActiveChapterByScroll);
    }
  }, { passive: true });
}

// 5. Interactive Photo Latte Studio (100% Local Photorealistic Canvas Processing)
const canvas = document.getElementById('photoLatteCanvas');
const ctx = canvas ? canvas.getContext('2d') : null;
const cupImg = new Image();
cupImg.src = '../assets/img/latte_cup_top.webp';

const presetSources = {
  portrait: '../assets/img/latte_sample_portrait.webp',
  frenchie: '../assets/img/latte_sample_frenchie.webp',
  crest: '../assets/real/crest_espresso.webp'
};
const presetImages = {};
Object.entries(presetSources).forEach(([key, src]) => {
  const img = new Image();
  img.onload = () => { if (currentPreset === key) renderLatte(); };
  img.src = src;
  presetImages[key] = img;
});

let userImg = null;
let userObjectUrl = null;
let currentPreset = 'portrait';
let currentZoom = 1;

function drawFoamPrintImage(targetCtx, img, cx, cy, r, zoom, isCrest) {
  const aspect = img.width / img.height;
  let drawW, drawH;
  if (isCrest) {
    // Fit crest gracefully inside the circular foam center
    drawH = r * 1.48 * zoom;
    drawW = drawH * aspect;
    targetCtx.filter = 'sepia(80%) brightness(112%) contrast(95%)';
    targetCtx.globalAlpha = 0.78;
  } else {
    // Cover-crop photorealistic portrait / French Bulldog cleanly inside foam circle
    drawW = r * 2.04 * zoom;
    drawH = drawW / aspect;
    if (drawH < r * 2.04 * zoom) {
      drawH = r * 2.04 * zoom;
      drawW = drawH * aspect;
    }
    targetCtx.filter = 'grayscale(100%) sepia(62%) contrast(116%) brightness(98%)';
    targetCtx.globalAlpha = 0.76;
  }
  targetCtx.globalCompositeOperation = 'multiply';
  targetCtx.drawImage(img, cx - drawW / 2, cy - drawH / 2, drawW, drawH);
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

  const cx = w * 0.498;
  const cy = h * 0.498;
  const r = w * 0.184;

  const activeImg = userImg || (currentPreset ? presetImages[currentPreset] : null);
  if (!activeImg || !activeImg.complete || activeImg.naturalWidth === 0) return;

  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.clip();

  drawFoamPrintImage(ctx, activeImg, cx, cy, r, currentZoom, !userImg && currentPreset === 'crest');

  // Natural radial milk-foam feathering around crema rim
  ctx.globalCompositeOperation = 'source-over';
  ctx.filter = 'none';
  const grad = ctx.createRadialGradient(cx, cy, r * 0.72, cx, cy, r);
  grad.addColorStop(0, 'rgba(246, 240, 228, 0)');
  grad.addColorStop(1, 'rgba(242, 232, 214, 0.58)');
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

// 8. Custom Styled Location Dropdown & Mini Calendar Date Picker (Zero Native OS Chrome)
const locTrigger = document.getElementById('bbLocTrigger');
const locMenu = document.getElementById('bbLocMenu');
const locDisplay = document.getElementById('bbLocDisplay');
const locHidden = document.getElementById('bbLocValue');

const dateTrigger = document.getElementById('bbDateTrigger');
const calPop = document.getElementById('bbCalPopover');
const dateDisplay = document.getElementById('bbDateDisplay');
const dateHidden = document.getElementById('bbDateValue');
const calTitle = document.getElementById('bbCalTitle');
const calDays = document.getElementById('bbCalDays');

function closeAllPopovers() {
  locMenu?.classList.remove('is-open');
  locTrigger?.setAttribute('aria-expanded', 'false');
  calPop?.classList.remove('is-open');
  dateTrigger?.setAttribute('aria-expanded', 'false');
}

if (locTrigger && locMenu) {
  locTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !locMenu.classList.contains('is-open');
    closeAllPopovers();
    if (willOpen) {
      locMenu.classList.add('is-open');
      locTrigger.setAttribute('aria-expanded', 'true');
    }
  });
  locMenu.querySelectorAll('.bb-opt').forEach((opt) => {
    opt.addEventListener('click', () => {
      const val = opt.dataset.val;
      locDisplay.textContent = val;
      locHidden.value = val;
      locMenu.querySelectorAll('.bb-opt').forEach((o) => {
        const sel = o === opt;
        o.classList.toggle('is-selected', sel);
        o.setAttribute('aria-selected', String(sel));
      });
      closeAllPopovers();
    });
  });
}

if (dateTrigger && calPop && calDays && calTitle) {
  const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  const now = new Date();
  let viewYear = now.getFullYear();
  let viewMonth = now.getMonth();
  let selectedDate = null;

  function formatPrettyDate(d) {
    return `${MONTHS[d.getMonth()].slice(0, 3)} ${d.getDate()}, ${d.getFullYear()}`;
  }

  function renderCalendar() {
    calTitle.textContent = `${MONTHS[viewMonth]} ${viewYear}`;
    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday-first
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    let html = '';
    for (let i = 0; i < startOffset; i++) {
      html += `<button type="button" class="bb-cal-day" disabled></button>`;
    }
    for (let day = 1; day <= daysInMonth; day++) {
      const d = new Date(viewYear, viewMonth, day);
      const isPast = d < todayStart;
      const isToday = d.getTime() === todayStart.getTime();
      const isSel = selectedDate && d.getTime() === selectedDate.getTime();
      html += `<button type="button" class="bb-cal-day ${isToday ? 'is-today' : ''} ${isSel ? 'is-selected' : ''}" data-day="${day}" ${isPast ? 'disabled' : ''}>${day}</button>`;
    }
    calDays.innerHTML = html;
    calDays.querySelectorAll('.bb-cal-day[data-day]').forEach((btn) => {
      btn.addEventListener('click', () => {
        selectedDate = new Date(viewYear, viewMonth, Number(btn.dataset.day));
        dateDisplay.textContent = formatPrettyDate(selectedDate);
        dateDisplay.classList.remove('bb-placeholder');
        dateHidden.value = selectedDate.toISOString().slice(0, 10);
        renderCalendar();
        closeAllPopovers();
      });
    });
  }

  dateTrigger.addEventListener('click', (e) => {
    e.stopPropagation();
    const willOpen = !calPop.classList.contains('is-open');
    closeAllPopovers();
    if (willOpen) {
      renderCalendar();
      calPop.classList.add('is-open');
      dateTrigger.setAttribute('aria-expanded', 'true');
    }
  });
  calPop.addEventListener('click', (e) => e.stopPropagation());
  document.getElementById('bbCalPrev')?.addEventListener('click', () => {
    viewMonth--; if (viewMonth < 0) { viewMonth = 11; viewYear--; } renderCalendar();
  });
  document.getElementById('bbCalNext')?.addEventListener('click', () => {
    viewMonth++; if (viewMonth > 11) { viewMonth = 0; viewYear++; } renderCalendar();
  });
  document.getElementById('bbCalClear')?.addEventListener('click', () => {
    selectedDate = null;
    dateDisplay.textContent = 'Preferred Date';
    dateDisplay.classList.add('bb-placeholder');
    dateHidden.value = '';
    renderCalendar();
    closeAllPopovers();
  });
  document.getElementById('bbCalToday')?.addEventListener('click', () => {
    selectedDate = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    viewYear = selectedDate.getFullYear();
    viewMonth = selectedDate.getMonth();
    dateDisplay.textContent = formatPrettyDate(selectedDate);
    dateDisplay.classList.remove('bb-placeholder');
    dateHidden.value = selectedDate.toISOString().slice(0, 10);
    renderCalendar();
    closeAllPopovers();
  });
}

document.addEventListener('click', closeAllPopovers);
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAllPopovers(); });

// 9. Safe-Mock Private Events Inquiry Handler (Preview Only — No External Send)
const eventsForm = document.getElementById('eventsQuickForm');
const eventsStatus = document.getElementById('eventsFormStatus');
if (eventsForm && eventsStatus) {
  eventsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    eventsStatus.textContent = 'Preview confirmed — in production this routes directly to hello@bbcafemiami.com.';
    eventsForm.reset();
    if (dateDisplay) {
      dateDisplay.textContent = 'Preferred Date';
      dateDisplay.classList.add('bb-placeholder');
    }
  });
}
const openEventsBtn = document.getElementById('openEventsModalBtn');
if (openEventsBtn && eventsForm) {
  openEventsBtn.addEventListener('click', () => {
    eventsForm.querySelector('input[type="text"]')?.focus();
  });
}

// 10. Botanical Growing-Logo Preloader + Smooth Website Materialization (Once per session, ?intro=1 to replay)
const introVeil = document.getElementById('bbIntroVeil');
const veilVideo = document.getElementById('bbVeilVideo');

if (introVeil && veilVideo) {
  let dissolving = false;
  let finished = false;
  const forceIntro = new URLSearchParams(window.location.search).get('intro') === '1';
  let alreadySeen = false;
  try {
    alreadySeen = !forceIntro && sessionStorage.getItem('bb_intro_seen') === '1';
  } catch {}

  const finishCleanup = () => {
    if (finished) return;
    finished = true;
    document.body.classList.remove('is-intro-active', 'is-intro-revealing');
    if (introVeil.parentNode) introVeil.remove();
  };

  const triggerDissolve = () => {
    if (dissolving || finished) return;
    dissolving = true;
    document.body.classList.add('is-intro-revealing');
    introVeil.classList.add('is-dissolving');
    setTimeout(finishCleanup, 1750);
  };

  if (alreadySeen || prefersReducedMotion || isSaveData) {
    finishCleanup();
  } else {
    try { sessionStorage.setItem('bb_intro_seen', '1'); } catch {}
    const isPortrait = window.innerHeight > window.innerWidth;
    const veilSrc = isPortrait
      ? (veilVideo.dataset.srcMobile || veilVideo.dataset.srcDesktop)
      : veilVideo.dataset.srcDesktop;
    if (veilSrc && !veilVideo.src) {
      veilVideo.src = veilSrc;
    }
    veilVideo.playbackRate = 1.35;
    veilVideo.addEventListener('ended', triggerDissolve, { once: true });
    veilVideo.addEventListener('timeupdate', () => {
      if (veilVideo.duration && veilVideo.currentTime >= veilVideo.duration - 0.18) {
        triggerDissolve();
      }
    });

    const playPromise = veilVideo.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setTimeout(triggerDissolve, 600);
      });
    }

    // Safety fallback so visitor is never held longer than 5.2s
    setTimeout(triggerDissolve, 5200);
    introVeil.addEventListener('click', triggerDissolve);
  }
} else {
  document.body.classList.remove('is-intro-active');
}

// 11. In-Site Luxury Reservation Modal + Animated Confirmation Pass
const reserveModal = document.getElementById('reserveModal');
const resFormStep = document.getElementById('resFormStep');
const resConfirmStep = document.getElementById('resConfirmStep');
const resForm = document.getElementById('bbReserveForm');
const resExternalFallback = document.getElementById('resExternalFallback');

const resState = {
  locId: 'mid-beach',
  guests: '2 Guests',
  time: '10:00 AM'
};

function syncReserveModalLoc(locId) {
  resState.locId = locId;
  const loc = LOCATIONS.find((l) => l.id === locId) || LOCATIONS[0];
  document.querySelectorAll('[data-res-loc]').forEach((b) => {
    b.classList.toggle('is-active', b.dataset.resLoc === loc.id);
  });
  if (resExternalFallback) {
    resExternalFallback.href = loc.bookingUrl;
    resExternalFallback.textContent = `Book live on ${loc.bookingProvider} →`;
  }
}

function openReserveModal(preferredLoc) {
  if (!reserveModal) return;
  if (preferredLoc) syncReserveModalLoc(preferredLoc);
  resFormStep.hidden = false;
  resConfirmStep.hidden = true;
  reserveModal.classList.add('is-open');
  reserveModal.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeReserveModal() {
  if (!reserveModal) return;
  reserveModal.classList.remove('is-open');
  reserveModal.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

document.querySelectorAll('[data-open-reserve]').forEach((btn) => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const activeLocBtn = document.querySelector('.loc-btn.is-active');
    openReserveModal(activeLocBtn?.dataset.loc || 'mid-beach');
  });
});

// Also intercept the main Locations "Reserve a Table" button so guests stay on-site
const locReserveBtn = document.getElementById('locReserveBtn');
if (locReserveBtn) {
  locReserveBtn.addEventListener('click', (e) => {
    e.preventDefault();
    const activeLocBtn = document.querySelector('.loc-btn.is-active');
    openReserveModal(activeLocBtn?.dataset.loc || 'mid-beach');
  });
}

document.querySelectorAll('[data-res-loc]').forEach((b) => {
  b.addEventListener('click', () => syncReserveModalLoc(b.dataset.resLoc));
});
document.querySelectorAll('[data-res-guests]').forEach((b) => {
  b.addEventListener('click', () => {
    resState.guests = b.dataset.resGuests;
    document.querySelectorAll('[data-res-guests]').forEach((x) => x.classList.toggle('is-active', x === b));
  });
});
document.querySelectorAll('[data-res-time]').forEach((b) => {
  b.addEventListener('click', () => {
    resState.time = b.dataset.resTime;
    document.querySelectorAll('[data-res-time]').forEach((x) => x.classList.toggle('is-active', x === b));
  });
});

document.getElementById('resModalClose')?.addEventListener('click', closeReserveModal);
document.getElementById('resDoneBtn')?.addEventListener('click', closeReserveModal);
document.getElementById('resAnotherBtn')?.addEventListener('click', () => {
  resConfirmStep.hidden = true;
  resFormStep.hidden = false;
});
reserveModal?.addEventListener('click', (e) => {
  if (e.target === reserveModal) closeReserveModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && reserveModal?.classList.contains('is-open')) closeReserveModal();
});

function launchBouquetPetals(container) {
  if (prefersReducedMotion || !container) return;
  container.querySelectorAll('.res-petals').forEach((n) => n.remove());
  const layer = document.createElement('div');
  layer.className = 'res-petals';
  layer.setAttribute('aria-hidden', 'true');
  const palette = ['#DF8A58', '#E9A978', '#C75D34', '#CFA866', '#F1B68B'];
  for (let i = 0; i < 7; i++) {
    const petal = document.createElement('span');
    petal.className = 'res-petal';
    const left = 14 + i * 11 + (Math.random() * 8 - 4);
    const delay = (i * 0.14 + Math.random() * 0.15).toFixed(2);
    const dur = (1.75 + Math.random() * 0.55).toFixed(2);
    const drift = Math.round((Math.random() - 0.5) * 70);
    const rot = Math.round((Math.random() - 0.5) * 200);
    const color = palette[i % palette.length];
    petal.style.left = `${left}%`;
    petal.style.setProperty('--delay', `${delay}s`);
    petal.style.setProperty('--dur', `${dur}s`);
    petal.style.setProperty('--drift', `${drift}px`);
    petal.style.setProperty('--rot', `${rot}deg`);
    petal.innerHTML = `<svg width="18" height="22" viewBox="0 0 18 22" fill="none"><path d="M9 1C13.8 4.4 16.5 9.2 15.2 14.4C14.1 18.6 11.4 20.8 9 21C6.6 20.8 3.9 18.6 2.8 14.4C1.5 9.2 4.2 4.4 9 1Z" fill="${color}" fill-opacity="0.86"/></svg>`;
    layer.appendChild(petal);
  }
  container.appendChild(layer);
  setTimeout(() => layer.remove(), 2600);
}

if (resForm) {
  resForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const loc = LOCATIONS.find((l) => l.id === resState.locId) || LOCATIONS[0];
    const guestName = (document.getElementById('resGuestName')?.value || 'Guest').trim().split(' ')[0];
    document.getElementById('confName').textContent = guestName;
    document.getElementById('confCode').textContent = `#BB-${Math.floor(1000 + Math.random() * 8999)}`;
    document.getElementById('confLoc').textContent = loc.shortName;
    document.getElementById('confSlot').textContent = `${resState.guests} · ${resState.time}`;
    document.getElementById('confAddr').textContent = loc.street;

    // Retrigger SVG checkmark draw animation cleanly
    const checkPath = resConfirmStep.querySelector('.res-check-path');
    if (checkPath) {
      checkPath.style.animation = 'none';
      checkPath.getBoundingClientRect();
      checkPath.style.animation = '';
    }
    resFormStep.hidden = true;
    resConfirmStep.hidden = false;
    launchBouquetPetals(resConfirmStep);
  });
}

