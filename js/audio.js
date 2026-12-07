// Sonidos sintetizados (no necesitan archivos)
let ctx = null;
let master = null;

export function unlockAudio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.5;
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume();
}

function tone(freq, start, dur, { type = 'sine', vol = 0.3, slide = 0 } = {}) {
  if (!ctx) return;
  const t = ctx.currentTime + start;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  if (slide) o.frequency.exponentialRampToValueAtTime(freq * slide, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(vol, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(master);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export const sfx = {
  pop() { tone(500, 0, 0.12, { slide: 1.8, vol: 0.35 }); },
  sparkle() {
    [1046, 1318, 1568, 2093].forEach((f, i) => tone(f, i * 0.06, 0.25, { type: 'triangle', vol: 0.18 }));
  },
  off() { tone(700, 0, 0.15, { slide: 0.5, vol: 0.25 }); },
  giggle() {
    for (let i = 0; i < 5; i++) tone(900 + Math.random() * 300, i * 0.09, 0.07, { type: 'triangle', vol: 0.15, slide: 1.3 });
  },
  bark() {
    if (!ctx) return;
    [0, 0.22].forEach((s) => {
      tone(420, s, 0.13, { type: 'sawtooth', vol: 0.25, slide: 0.55 });
      tone(260, s, 0.1, { type: 'square', vol: 0.12, slide: 0.6 });
    });
  },
  shutter() {
    if (!ctx) return;
    const len = 0.12, t = ctx.currentTime;
    const buf = ctx.createBuffer(1, ctx.sampleRate * len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
    const src = ctx.createBufferSource();
    const g = ctx.createGain();
    g.gain.value = 0.35;
    src.buffer = buf;
    src.connect(g).connect(master);
    src.start(t);
  },
  key(n) {
    const low = [941, 697, 697, 697, 770, 770, 770, 852, 852, 852];
    const high = [1336, 1209, 1336, 1477, 1209, 1336, 1477, 1209, 1336, 1477];
    tone(low[n] || 700, 0, 0.18, { vol: 0.12 });
    tone(high[n] || 1200, 0, 0.18, { vol: 0.12 });
  },
  ring() {
    // timbre cantadito
    [784, 988, 1175, 988, 784, 988, 1175, 1568].forEach((f, i) => tone(f, i * 0.12, 0.14, { type: 'triangle', vol: 0.2 }));
  },
  connect() { [523, 659, 784].forEach((f, i) => tone(f, i * 0.08, 0.2, { type: 'triangle', vol: 0.2 })); },
  hangup() { [784, 523].forEach((f, i) => tone(f, i * 0.12, 0.2, { type: 'triangle', vol: 0.2 })); },
};

// ---------- Música de fondo (en loop) ----------
let musicBuf = null, musicSrc = null, musicGain = null, musicOn = true, musicUrl = null;
const VOL_FONDO = 0.28, VOL_BAILE = 0.75;

export function setupMusic(url, on) { musicUrl = url; musicOn = on; }

async function loadMusic() {
  if (musicBuf || !ctx || !musicUrl) return musicBuf;
  const data = await (await fetch(musicUrl)).arrayBuffer();
  musicBuf = await new Promise((ok, bad) => ctx.decodeAudioData(data, ok, bad));
  return musicBuf;
}

export async function startMusic() {
  if (!musicOn || musicSrc || !ctx) return;
  const buf = await loadMusic().catch(() => null);
  if (!buf || musicSrc || !musicOn) return;
  musicGain = ctx.createGain();
  musicGain.gain.setValueAtTime(0.0001, ctx.currentTime);
  musicGain.gain.exponentialRampToValueAtTime(VOL_FONDO, ctx.currentTime + 1.5);
  musicGain.connect(ctx.destination);
  musicSrc = ctx.createBufferSource();
  musicSrc.buffer = buf;
  musicSrc.loop = true;
  musicSrc.connect(musicGain);
  musicSrc.start();
}

export function stopMusic() {
  if (!musicSrc) return;
  const src = musicSrc, g = musicGain, t = ctx.currentTime;
  g.gain.cancelScheduledValues(t);
  g.gain.setValueAtTime(g.gain.value, t);
  g.gain.linearRampToValueAtTime(0, t + 0.4);
  src.stop(t + 0.45);
  musicSrc = musicGain = null;
}

export function toggleMusic() {
  musicOn = !musicOn;
  if (musicOn) startMusic(); else stopMusic();
  return musicOn;
}

export const hasMusic = () => !!musicSrc;

// Sube el volumen mientras Sofi baila
export function musicBoost(ms) {
  if (!musicGain) return false;
  const g = musicGain.gain, t = ctx.currentTime;
  g.cancelScheduledValues(t);
  g.setValueAtTime(g.value, t);
  g.linearRampToValueAtTime(VOL_BAILE, t + 0.3);
  g.setValueAtTime(VOL_BAILE, t + ms / 1000);
  g.linearRampToValueAtTime(VOL_FONDO, t + ms / 1000 + 1);
  return true;
}

// Pausa cuando la app se va a segundo plano
document.addEventListener('visibilitychange', () => {
  if (!ctx) return;
  if (document.hidden) ctx.suspend(); else ctx.resume();
});

// Musiquita de baile (~6 s), solo si no hay música de fondo
export function danceMusic() {
  if (!ctx) return;
  const melody = [659, 784, 880, 784, 659, 587, 523, 587, 659, 784, 880, 1047, 988, 880, 784, 0];
  const bass = [131, 131, 175, 175, 196, 196, 131, 131];
  const beat = 0.19;
  for (let r = 0; r < 2; r++) {
    melody.forEach((f, i) => f && tone(f, (r * 16 + i) * beat, beat * 0.9, { type: 'triangle', vol: 0.16 }));
    bass.forEach((f, i) => tone(f, (r * 16 + i * 2) * beat, beat * 1.8, { type: 'sine', vol: 0.22 }));
    for (let i = 0; i < 16; i += 2) tone(2400, (r * 16 + i) * beat, 0.04, { type: 'square', vol: 0.03 });
  }
  return 32 * beat * 1000;
}

// ---------- Voz ----------
let voice = null;
function pickVoice() {
  const vs = speechSynthesis.getVoices();
  voice = vs.find((v) => /es[-_]MX/i.test(v.lang)) || vs.find((v) => /^es/i.test(v.lang)) || null;
}
if ('speechSynthesis' in window) {
  pickVoice();
  speechSynthesis.onvoiceschanged = pickVoice;
}

export function unlockSpeech() {
  if (!('speechSynthesis' in window)) return;
  const u = new SpeechSynthesisUtterance(' ');
  u.volume = 0;
  speechSynthesis.speak(u);
}

export function say(text, pitch = 1.3) {
  return new Promise((resolve) => {
    if (!('speechSynthesis' in window)) return setTimeout(resolve, 1500);
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = 'es-MX';
    if (voice) u.voice = voice;
    u.pitch = pitch;
    u.rate = 1.0;
    u.onend = u.onerror = () => resolve();
    speechSynthesis.speak(u);
    setTimeout(resolve, 6000);
  });
}

export function stopSpeech() {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
}
