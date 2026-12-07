import {
  OUTFITS, ITEMS, TABS, SOFI_LAYERS, CLEO_LAYERS, CLEO, ROOM, PRIMAS, FRASES, TELEFONO, MUSICA,
} from './config.js';
import {
  unlockAudio, sfx, danceMusic, say, unlockSpeech, stopSpeech,
  setupMusic, startMusic, toggleMusic, musicBoost,
} from './audio.js';
import { idbGet, idbSet, idbDel } from './store.js';

const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];

// ============ Assets: primero .png (Higgsfield), si no .svg temporal ============
const resolved = new Map();
function resolveAsset(base) {
  if (!resolved.has(base)) {
    resolved.set(base, new Promise((res) => {
      const im = new Image();
      im.onload = () => res(base + '.png');
      im.onerror = () => res(base + '.svg');
      im.src = base + '.png';
    }));
  }
  return resolved.get(base);
}
function setSrc(img, base) { resolveAsset(base).then((u) => { img.src = u; }); }
function loadImage(base) {
  return resolveAsset(base).then((u) => new Promise((r) => {
    const im = new Image();
    im.onload = () => r(im);
    im.onerror = () => r(null);
    im.src = u;
  }));
}

// ============ Estado ============
const KEY = 'mundoSofi.estado';
const DEFAULT = {
  outfit: 'tutu-rosa', head: 'corona-rosa', feet: 'crocs-rosas', neck: null, back: null, hand: null,
  cleoHead: null, cleoNeck: null,
};
let state = { ...DEFAULT, ...JSON.parse(localStorage.getItem(KEY) || '{}') };
const save = () => localStorage.setItem(KEY, JSON.stringify(state));
const itemById = (id) => ITEMS.find((i) => i.id === id);

// ============ Personajes ============
// Convierte un accesorio + anclas del personaje en capas {src, x, y, w, r, flip}
function placeItem(it, anchors) {
  const p = it.place;
  const a = anchors && anchors[p.a];
  if (!a) return [];
  if (p.a === 'feet') {
    return a.map(([x, y, r], i) => ({ src: it.src, x: x + p.dx, y: y + p.dy, w: p.w, r, flip: i === 1 }));
  }
  const [ax, ay, r = 0, s = 1] = a;
  const rad = (r * Math.PI) / 180;
  // el desplazamiento gira junto con la cabeza
  const dx = (p.dx * Math.cos(rad) - p.dy * Math.sin(rad)) * s;
  const dy = (p.dx * Math.sin(rad) + p.dy * Math.cos(rad)) * s;
  return [{ src: it.src, x: ax + dx, y: ay + dy, w: p.w * s, r }];
}
function sofiLayers(st) {
  const outfit = OUTFITS.find((o) => o.id === st.outfit) || OUTFITS[0];
  return SOFI_LAYERS.flatMap((L) => {
    if (L === 'BODY') return [{ src: outfit.src }];
    const it = st[L] && itemById(st[L]);
    return it ? placeItem(it, outfit.anchors) : [];
  });
}
function cleoLayers(st, happy) {
  return CLEO_LAYERS.flatMap((L) => {
    if (L === 'BODY') return [{ src: happy ? cleoFeliz : CLEO.base }];
    const it = st[L] && itemById(st[L]);
    return it ? placeItem(it, CLEO.anchors) : [];
  });
}
// Si no hay dibujo de "Cleo feliz" pero sí de Cleo, usa el mismo
let cleoFeliz = CLEO.feliz;
Promise.all([resolveAsset(CLEO.base), resolveAsset(CLEO.feliz)]).then(([b, f]) => {
  if (b.endsWith('.png') && f.endsWith('.svg')) cleoFeliz = CLEO.base;
});
function renderLayers(box, layers, W, H) {
  box.innerHTML = '';
  for (const l of layers) {
    const im = document.createElement('img');
    im.className = 'layer';
    im.alt = '';
    im.draggable = false;
    if (l.w) {
      im.style.left = ((l.x - l.w / 2) / W) * 100 + '%';
      im.style.top = ((l.y - l.w / 2) / H) * 100 + '%';
      im.style.width = (l.w / W) * 100 + '%';
      if (l.r || l.flip) im.style.transform = `rotate(${l.r || 0}deg)${l.flip ? ' scaleX(-1)' : ''}`;
    } else {
      im.classList.add('body');
    }
    setSrc(im, l.src);
    box.append(im);
  }
}
const sofiEl = $('#sofi');
const cleoEl = $('#cleo');
function renderAll() {
  renderLayers(sofiEl, sofiLayers(state), 400, 600);
  renderLayers(cleoEl, cleoLayers(state), 400, 400);
}

function animate(el, cls, ms) {
  el.classList.remove('idle', 'anim-spin', 'anim-jump', 'anim-bow', 'anim-wiggle', 'anim-pose', 'anim-wag', 'anim-dance', 'anim-hop');
  void el.offsetWidth;
  el.classList.add(cls);
  clearTimeout(el._t);
  el._t = setTimeout(() => {
    el.classList.remove(cls);
    if (el === sofiEl) el.classList.add('idle');
  }, ms);
}

// ============ Efectos ============
const fx = $('#fx');
function burst(el, emojis = ['✨', '💖', '⭐', '🌈'], n = 10) {
  const r = el.getBoundingClientRect(), a = app.getBoundingClientRect();
  const cx = r.left - a.left + r.width / 2, cy = r.top - a.top + r.height * 0.4;
  for (let i = 0; i < n; i++) {
    const p = document.createElement('span');
    p.className = 'particle burst';
    p.textContent = pick(emojis);
    const ang = Math.random() * Math.PI * 2, d = 60 + Math.random() * 120;
    p.style.left = cx + 'px';
    p.style.top = cy + 'px';
    p.style.setProperty('--dx', Math.cos(ang) * d + 'px');
    p.style.setProperty('--dy', Math.sin(ang) * d + 'px');
    fx.append(p);
    p.addEventListener('animationend', () => p.remove());
  }
}
function confetti(ms = 5000) {
  const emojis = ['🌈', '🦄', '💖', '⭐', '🌸', '✨', '🩰', '💜'];
  const end = Date.now() + ms;
  const tick = () => {
    if (Date.now() > end) return;
    const p = document.createElement('span');
    p.className = 'particle fall';
    p.textContent = pick(emojis);
    p.style.left = Math.random() * 100 + '%';
    p.style.fontSize = 22 + Math.random() * 22 + 'px';
    p.style.animationDuration = 2.5 + Math.random() * 2 + 's';
    fx.append(p);
    p.addEventListener('animationend', () => p.remove());
    setTimeout(tick, 110);
  };
  tick();
}
const bubble = $('#bubble');
function showBubble(el, text) {
  const r = el.getBoundingClientRect(), a = app.getBoundingClientRect();
  bubble.textContent = text;
  bubble.classList.remove('hidden');
  bubble.style.left = r.left - a.left + r.width * 0.2 + 'px';
  bubble.style.top = r.top - a.top - 30 + 'px';
  clearTimeout(bubble._t);
  bubble._t = setTimeout(() => bubble.classList.add('hidden'), 1200);
}

// ============ Interacción con personajes ============
sofiEl.addEventListener('click', () => {
  const [cls, ms] = pick([['anim-spin', 900], ['anim-jump', 700], ['anim-bow', 1000], ['anim-wiggle', 800]]);
  animate(sofiEl, cls, ms);
  sfx.giggle();
  burst(sofiEl, ['💖', '✨', '🌸'], 6);
});
cleoEl.addEventListener('click', () => {
  animate(cleoEl, 'anim-wag', 1200);
  renderLayers(cleoEl, cleoLayers(state, true), 400, 400);
  setTimeout(() => renderLayers(cleoEl, cleoLayers(state), 400, 400), 1100);
  sfx.bark();
  showBubble(cleoEl, '¡Guau! 🐾');
});

// ============ Ropero ============
let currentTab = 'outfit';
const tabsEl = $('#tabs');
const gridEl = $('#grid');

function renderTabs() {
  tabsEl.innerHTML = '';
  for (const t of TABS) {
    const b = document.createElement('button');
    b.className = 'tab' + (t.id === currentTab ? ' active' : '');
    b.textContent = t.icon;
    b.setAttribute('aria-label', t.label);
    b.onclick = () => { currentTab = t.id; sfx.pop(); renderTabs(); renderGrid(); };
    tabsEl.append(b);
  }
}
function renderGrid() {
  gridEl.innerHTML = '';
  gridEl.scrollTop = 0;
  const list = currentTab === 'outfit'
    ? OUTFITS.map((o) => ({ ...o, on: state.outfit === o.id }))
    : ITEMS.filter((i) => (currentTab === 'cleo' ? i.slot.startsWith('cleo') : i.slot === currentTab))
      .map((i) => ({ ...i, on: state[i.slot] === i.id }));
  for (const it of list) {
    const b = document.createElement('button');
    b.className = 'tile' + (it.on ? ' on' : '');
    b.setAttribute('aria-label', it.name || it.id);
    const im = document.createElement('img');
    im.alt = '';
    setSrc(im, it.src);
    b.append(im);
    b.onclick = () => choose(it);
    gridEl.append(b);
  }
}
function choose(it) {
  const isCleo = it.slot && it.slot.startsWith('cleo');
  let removed = false;
  if (currentTab === 'outfit') {
    state.outfit = it.id;
  } else if (state[it.slot] === it.id) {
    state[it.slot] = null;
    removed = true;
  } else {
    state[it.slot] = it.id;
  }
  save();
  renderAll();
  renderGrid();
  const target = isCleo ? cleoEl : sofiEl;
  if (removed) {
    sfx.off();
  } else {
    sfx.sparkle();
    burst(target);
    animate(target, isCleo ? 'anim-wag' : 'anim-pose', isCleo ? 1200 : 450);
  }
}
function openDrawer() {
  app.classList.add('dressing');
  $('#drawer').setAttribute('aria-hidden', 'false');
  renderTabs();
  renderGrid();
}
function closeDrawer() {
  app.classList.remove('dressing');
  $('#drawer').setAttribute('aria-hidden', 'true');
  setTimeout(() => {
    animate(sofiEl, 'anim-spin', 900);
    sfx.sparkle();
    burst(sofiEl, ['✨', '💖', '⭐', '🌈', '🦄'], 16);
  }, 350);
}
$('#btnRopero').onclick = () => { sfx.pop(); openDrawer(); };
$('#btnLista').onclick = closeDrawer;

// ============ Bailar ============
let dancing = false;
$('#btnBailar').onclick = async () => {
  if (dancing) return;
  dancing = true;
  const ms = musicBoost(6000) ? 6000 : (danceMusic() || 6000);
  animate(sofiEl, 'anim-dance', Math.min(ms, 6000));
  cleoEl.classList.add('anim-hop');
  confetti(ms - 1500);
  await wait(ms);
  cleoEl.classList.remove('anim-hop');
  animate(sofiEl, 'anim-bow', 1000);
  showBubble(sofiEl, '¡Ta-dá! 👏');
  sfx.sparkle();
  dancing = false;
};

// ============ Fotos ============
const PHOTOS_KEY = 'mundoSofi.fotos';
const getPhotos = () => JSON.parse(localStorage.getItem(PHOTOS_KEY) || '[]');
const setPhotos = (p) => localStorage.setItem(PHOTOS_KEY, JSON.stringify(p));

async function drawLayers(ctx, layers, x, y, w, h, W, H) {
  const imgs = await Promise.all(layers.map((l) => loadImage(l.src)));
  layers.forEach((l, i) => {
    const im = imgs[i];
    if (!im) return;
    if (l.w) {
      const s = (l.w / W) * w;
      ctx.save();
      ctx.translate(x + (l.x / W) * w, y + (l.y / H) * h);
      ctx.rotate(((l.r || 0) * Math.PI) / 180);
      if (l.flip) ctx.scale(-1, 1);
      ctx.drawImage(im, -s / 2, -s / 2, s, s);
      ctx.restore();
    } else {
      // body: "contain" dentro de la caja
      const r = Math.min(w / im.width, h / im.height);
      const dw = im.width * r, dh = im.height * r;
      ctx.drawImage(im, x + (w - dw) / 2, y + (h - dh) / 2, dw, dh);
    }
  });
}
async function takePhoto() {
  const c = document.createElement('canvas');
  c.width = 720;
  c.height = 1080;
  const ctx = c.getContext('2d');
  const bg = await loadImage(ROOM);
  if (bg) {
    const s = Math.max(c.width / bg.width, c.height / bg.height);
    ctx.drawImage(bg, (c.width - bg.width * s) / 2, c.height - bg.height * s, bg.width * s, bg.height * s);
  } else {
    ctx.fillStyle = '#F6DDF2';
    ctx.fillRect(0, 0, c.width, c.height);
  }
  await drawLayers(ctx, sofiLayers(state), 40, 230, 500, 750, 400, 600);
  await drawLayers(ctx, cleoLayers(state), 440, 720, 260, 260, 400, 400);
  // marco
  ctx.lineWidth = 24;
  ctx.strokeStyle = '#FF8DBA';
  ctx.strokeRect(12, 12, c.width - 24, c.height - 24);
  ctx.font = '900 54px ui-rounded, system-ui, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = '#E8508E';
  ctx.lineWidth = 10;
  ctx.strokeText('El Mundo de Sofi', c.width / 2, 110);
  ctx.fillText('El Mundo de Sofi', c.width / 2, 110);
  ctx.font = '800 30px ui-rounded, system-ui, sans-serif';
  const fecha = new Date().toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' });
  ctx.lineWidth = 8;
  ctx.strokeText(fecha, c.width / 2, 160);
  ctx.fillText(fecha, c.width / 2, 160);
  return c.toDataURL('image/jpeg', 0.82);
}
$('#btnFoto').onclick = async () => {
  const flash = $('#flash');
  flash.classList.remove('go');
  void flash.offsetWidth;
  flash.classList.add('go');
  sfx.shutter();
  let url;
  try {
    url = await takePhoto();
  } catch (e) {
    console.warn('No se pudo guardar la foto', e);
    return;
  }
  const photos = getPhotos();
  photos.unshift(url);
  while (photos.length > 15) photos.pop();
  try { setPhotos(photos); } catch { photos.pop(); try { setPhotos(photos); } catch {} }
  // miniatura que vuela a la galería
  const t = document.createElement('img');
  t.className = 'fly-thumb';
  t.src = url;
  t.style.left = '30%';
  t.style.top = '20%';
  app.append(t);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const g = $('#btnGaleria').getBoundingClientRect(), a = app.getBoundingClientRect();
    t.style.left = g.left - a.left + 'px';
    t.style.top = g.top - a.top + 'px';
    t.style.width = '50px';
    t.style.opacity = '0.3';
  }));
  setTimeout(() => t.remove(), 900);
};

// ============ Galería ============
let viewing = -1;
function renderGallery() {
  const box = $('#photos');
  box.innerHTML = '';
  const photos = getPhotos();
  if (!photos.length) {
    box.innerHTML = '<div class="empty">Aún no hay fotos.<br>¡Toca 📸 para tomar una!</div>';
    return;
  }
  photos.forEach((p, i) => {
    const b = document.createElement('button');
    const im = document.createElement('img');
    im.src = p;
    b.append(im);
    b.onclick = () => openViewer(i);
    box.append(b);
  });
}
function openViewer(i) {
  viewing = i;
  $('#viewer img').src = getPhotos()[i];
  $('#viewer').classList.remove('hidden');
  $('#btnCompartir').classList.toggle('hidden', !navigator.canShare);
}
$('#btnVolver').onclick = () => $('#viewer').classList.add('hidden');
$('#btnBorrarFoto').onclick = () => {
  const p = getPhotos();
  p.splice(viewing, 1);
  setPhotos(p);
  $('#viewer').classList.add('hidden');
  renderGallery();
};
$('#btnCompartir').onclick = async () => {
  try {
    const blob = await (await fetch(getPhotos()[viewing])).blob();
    const file = new File([blob], 'el-mundo-de-sofi.jpg', { type: 'image/jpeg' });
    if (navigator.canShare({ files: [file] })) await navigator.share({ files: [file], title: 'El Mundo de Sofi' });
  } catch {}
};
$('#btnGaleria').onclick = () => {
  sfx.pop();
  renderGallery();
  $('#viewer').classList.add('hidden');
  $('#gallery').classList.remove('hidden');
};
document.querySelectorAll('[data-close]').forEach((b) => {
  b.onclick = () => b.closest('.overlay').classList.add('hidden');
});

// ============ Teléfono ============
const phone = $('#phone');
const home = $('.ph-home', phone), calling = $('.ph-calling', phone), incall = $('.ph-incall', phone);
const display = $('#display');
const custom = {}; // videos/voces guardados por los papás: { ines: {video, voice} }

function phoneScreen(which) {
  home.classList.toggle('hidden', which !== 'home');
  calling.classList.toggle('hidden', which !== 'calling');
  incall.classList.toggle('hidden', which !== 'incall');
}
function tickClock() {
  $('.ph-time', phone).textContent = new Date().toLocaleTimeString('es-MX', { hour: 'numeric', minute: '2-digit' });
}
function buildPhone() {
  const contacts = $('#contacts');
  contacts.innerHTML = '';
  for (const p of PRIMAS) {
    const b = document.createElement('button');
    b.className = 'contact';
    b.innerHTML = `<div class="av" style="background:${p.color}"><img alt=""></div><span>${p.name}</span><span class="badge">📹 Llamar</span>`;
    setSrc($('img', b), p.img);
    b.onclick = () => startCall(p);
    contacts.append(b);
  }
  const keypad = $('#keypad');
  keypad.innerHTML = '';
  const colors = ['#FF8DBA', '#FFB36B', '#FFD54F', '#7BD88F', '#5EC8F2', '#A57BFF'];
  ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⭐', '0', '💖'].forEach((k, i) => {
    const b = document.createElement('button');
    b.className = 'key';
    b.textContent = k;
    b.style.background = colors[i % colors.length];
    b.onclick = () => {
      sfx.key(+k || 0);
      if (display.textContent.length < 10) display.textContent += k;
    };
    keypad.append(b);
  });
}
$('#btnBorrarNum').onclick = () => { sfx.pop(); display.textContent = display.textContent.slice(0, -1); };
$('#btnMarcar').onclick = () => {
  // cualquier número llama a una prima al azar
  startCall(display.textContent ? pick(PRIMAS) : PRIMAS[0]);
};
$('#btnTelefono').onclick = () => {
  sfx.pop();
  tickClock();
  display.textContent = '';
  phoneScreen('home');
  phone.classList.remove('hidden');
};
$('#btnCerrarTel').onclick = () => { endCall(true); phone.classList.add('hidden'); };
phone.querySelectorAll('.hang').forEach((b) => { b.onclick = () => endCall(); });

let call = null;
function frasesPara(st, prima) {
  const f = [];
  if (FRASES.outfit[st.outfit]) f.push(FRASES.outfit[st.outfit]);
  if (st.head && FRASES.head[st.head]) f.push(FRASES.head[st.head]);
  if (st.back) f.push(FRASES.back);
  if (st.hand && FRASES.hand[st.hand]) f.push(FRASES.hand[st.hand]);
  if (st.cleoHead || st.cleoNeck) f.push(FRASES.cleo);
  const extra = [...FRASES.general].sort(() => Math.random() - 0.5);
  return [...f, ...extra].slice(0, 5);
}

function startCall(prima) {
  if (call) return;
  // --- Todo esto ocurre dentro del toque (requisito de iOS para sonido) ---
  unlockAudio();
  unlockSpeech();
  const video = $('video', incall);
  const c = { prima, alive: true, video, videoOk: false, customVideo: false, voice: null, voiceOk: false, timers: [] };
  call = c;

  const cv = custom[prima.id]?.video;
  c.customVideo = !!cv;
  video.onerror = () => { c.videoOk = false; };
  video.oncanplay = () => { c.videoOk = true; };
  video.src = cv || prima.video;
  video.loop = !cv;
  video.muted = !cv;
  video.load();
  video.play().then(() => video.pause()).catch(() => {});

  const voiceSrc = custom[prima.id]?.voice || prima.voice;
  const a = new Audio();
  a.preload = 'auto';
  a.oncanplaythrough = () => { c.voiceOk = true; };
  a.onerror = () => { c.voiceOk = false; };
  a.src = voiceSrc;
  a.load();
  a.play().then(() => { a.pause(); a.currentTime = 0; }).catch(() => {});
  c.voice = a;

  // --- Pantalla "Llamando…" ---
  $('img', calling).src = '';
  setSrc($('img', calling), prima.img);
  $('.ph-name', calling).textContent = prima.name;
  phoneScreen('calling');
  sfx.ring();
  c.timers.push(setTimeout(() => c.alive && sfx.ring(), 1300));
  c.timers.push(setTimeout(() => c.alive && connect(c), 2700));
}

async function connect(c) {
  const { prima, video } = c;
  sfx.connect();
  phoneScreen('incall');
  $('.ph-name', incall).textContent = prima.name;
  const img = $('.remote img', incall);
  setSrc(img, prima.img);
  img.className = 'idle';
  $('.remote', incall).style.background = prima.color;
  renderLayers($('.self .mini', incall), sofiLayers(state), 400, 600);

  const start = Date.now();
  const timer = $('.ph-timer', incall);
  timer.textContent = '00:00';
  c.clock = setInterval(() => {
    const s = Math.floor((Date.now() - start) / 1000);
    timer.textContent = String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }, 500);

  if (c.videoOk) {
    video.classList.remove('hidden');
    img.classList.add('hidden');
    video.currentTime = 0;
    video.play().catch(() => {});
  } else {
    video.classList.add('hidden');
    img.classList.remove('hidden');
  }

  // Video grabado por los papás: ya trae su voz, no hablamos encima
  if (c.customVideo && c.videoOk) {
    video.onended = () => c.alive && setTimeout(() => endCall(), 800);
    return;
  }

  await wait(500);
  if (!c.alive) return;
  if (c.voiceOk) {
    await talk(c, null, () => new Promise((r) => {
      c.voice.currentTime = 0;
      c.voice.onended = r;
      c.voice.play().catch(r);
      setTimeout(r, 15000);
    }));
  } else {
    await talk(c, prima.saludo);
  }
  for (const f of frasesPara(state, prima)) {
    if (!c.alive) return;
    await wait(2200 + Math.random() * 1500);
    if (!c.alive) return;
    await talk(c, f);
  }
  await wait(1800);
  if (!c.alive) return;
  await talk(c, '¡Adiós Sofi! ¡Te mando muchos besos! 😘');
  await wait(800);
  if (c.alive) endCall();
}

async function talk(c, text, play) {
  const img = $('.remote img', incall);
  const cap = $('.caption', incall);
  img.classList.replace('idle', 'talk');
  if (text) {
    cap.textContent = text;
    cap.classList.remove('hidden');
  }
  await (play ? play() : say(text, c.prima.pitch));
  img.classList.replace('talk', 'idle');
  setTimeout(() => { if (cap.textContent === text) cap.classList.add('hidden'); }, 1200);
}

function endCall(silent) {
  const c = call;
  if (!c) { phoneScreen('home'); return; }
  c.alive = false;
  c.timers.forEach(clearTimeout);
  clearInterval(c.clock);
  stopSpeech();
  try { c.voice.pause(); } catch {}
  try { c.video.pause(); c.video.removeAttribute('src'); c.video.load(); } catch {}
  $('.caption', incall).classList.add('hidden');
  call = null;
  if (!silent) sfx.hangup();
  phoneScreen('home');
}

// ============ Papás ============
async function loadCustom() {
  for (const p of PRIMAS) {
    custom[p.id] = {};
    for (const kind of ['video', 'voice']) {
      const blob = await idbGet(`${p.id}-${kind}`).catch(() => null);
      if (blob) custom[p.id][kind] = URL.createObjectURL(blob);
    }
  }
}
function renderPapas() {
  if (!TELEFONO) return;
  const list = $('#papasList');
  list.innerHTML = '';
  for (const p of PRIMAS) {
    const row = document.createElement('div');
    row.className = 'prima-row';
    const has = custom[p.id] || {};
    row.innerHTML = `<h3>${p.name}</h3>
      <label>🎥 Video saludando ${has.video ? '<span class="ok">✔ listo</span>' : ''}<br><input type="file" accept="video/*" data-kind="video"></label>
      <label>🎤 Nota de voz ${has.voice ? '<span class="ok">✔ lista</span>' : ''}<br><input type="file" accept="audio/*" data-kind="voice"></label>
      ${has.video || has.voice ? '<button class="pill" data-del>Quitar video y voz</button>' : ''}`;
    row.querySelectorAll('input').forEach((inp) => {
      inp.onchange = async () => {
        const f = inp.files[0];
        if (!f) return;
        await idbSet(`${p.id}-${inp.dataset.kind}`, f);
        await loadCustom();
        renderPapas();
      };
    });
    const del = row.querySelector('[data-del]');
    if (del) del.onclick = async () => {
      await idbDel(`${p.id}-video`);
      await idbDel(`${p.id}-voice`);
      await loadCustom();
      renderPapas();
    };
    list.append(row);
  }
}
// mantener presionado ⚙️ 1.2 s para abrir (para que la niña no entre por accidente)
(() => {
  const b = $('#btnPapas');
  let t;
  const cancel = () => clearTimeout(t);
  b.addEventListener('pointerdown', () => {
    t = setTimeout(() => {
      renderPapas();
      $('#papas').classList.remove('hidden');
    }, 1200);
  });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach((e) => b.addEventListener(e, cancel));
  b.addEventListener('contextmenu', (e) => e.preventDefault());
})();
$('#btnResetRopa').onclick = () => { state = { ...DEFAULT }; save(); renderAll(); };
$('#btnBorrarFotos').onclick = () => { if (confirm('¿Borrar todas las fotos?')) setPhotos([]); };

// ============ Inicio ============
const MUSIC_KEY = 'mundoSofi.musica';
const musicOn = localStorage.getItem(MUSIC_KEY) !== 'no';
setupMusic(MUSICA, musicOn);
function paintMusic(on) {
  $('#btnMusica span').textContent = on ? '🎵' : '🔇';
  $('#btnMusica').classList.toggle('off', !on);
}
paintMusic(musicOn);
$('#btnMusica').onclick = () => {
  const on = toggleMusic();
  localStorage.setItem(MUSIC_KEY, on ? 'si' : 'no');
  paintMusic(on);
  sfx.pop();
};
document.addEventListener('pointerdown', () => { unlockAudio(); startMusic(); }, { capture: true });
document.addEventListener('dblclick', (e) => e.preventDefault());
document.addEventListener('gesturestart', (e) => e.preventDefault());

resolveAsset(ROOM).then((u) => { $('#scene').style.backgroundImage = `url("${u}")`; });
renderAll();
sofiEl.classList.add('idle');
buildPhone();
if (TELEFONO) loadCustom();
else document.querySelectorAll('[data-telefono]').forEach((el) => el.remove());

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
  // Cuando llega una versión nueva, recarga una vez para usarla ya.
  let hadController = !!navigator.serviceWorker.controller, reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController && !reloaded) { reloaded = true; location.reload(); }
    hadController = true;
  });
}
