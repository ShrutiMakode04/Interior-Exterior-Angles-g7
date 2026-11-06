// ── ElevenLabs Runtime Audio Engine ─────────────────────────────────────────
// • Calls ElevenLabs API directly from the browser (no server needed)
// • Caches generated MP3s in IndexedDB so they only get generated once
// • Falls back silently if API fails — SFX still works via Web Audio API
// • Per-page mute/unmute support

const API_KEY  = import.meta.env.VITE_ELEVENLABS_API_KEY  || 'sk_1477a0b0a31e89b834b1e17ca4468c02a6e8bf554f621c5a';
const VOICE_ID = import.meta.env.VITE_ELEVENLABS_VOICE_ID || 'Xb7hH8MSUJpSbSDYk0k2';
const MODEL    = import.meta.env.VITE_ELEVENLABS_MODEL     || 'eleven_multilingual_v2';

// ── All narration scripts ─────────────────────────────────────────────────────
export const NARRATION_SCRIPTS = {
  welcome_intro:    `Welcome to Interior and Exterior Angles! I'm so excited to take you on this journey. In this module, you'll join John, Mike, and Sarah as they discover the hidden mathematics of angles hiding inside and outside every shape. Get ready to wonder, explore, simulate, and practice. Let's begin!`,
  wonder_main:      `Here is a mystery! John was hiking through a city full of triangular buildings and hexagonal honeycombs, and he noticed — angles are literally everywhere! He started wondering: do all triangles' angles add up to the same number? And what happens to the angle that forms outside a shape? Can you guess what the three interior angles of any triangle always sum to? Take your time, then click to reveal the answer!`,
  story_slide_1:    `John was on a field trip through a city full of triangular, square, and hexagonal buildings. He started sketching every shape he saw — and noticed something incredible. Every corner of every shape had angles hiding inside and outside! John said: Angles are everywhere — in every corner, every shape!`,
  story_slide_2:    `Mike crawled inside a giant triangle drawn on the ground and measured each corner. He added up all three angles: sixty degrees, plus seventy degrees, plus fifty degrees — one hundred and eighty! He tried another triangle, same result! Mike discovered: interior angles of any triangle always sum to one hundred and eighty degrees!`,
  story_slide_3:    `Sarah stood outside a pentagon and extended one of its sides into a straight line. The angle formed between the extended line and the next side is the exterior angle! She measured all exterior angles and added them up — they always summed to three hundred and sixty degrees, no matter the polygon!`,
  story_slide_4:    `John, Mike, and Sarah tested every triangle they could find. Acute, obtuse, right triangles — big and small. Every single time, the angles summed to exactly one hundred and eighty degrees. They had proved one of geometry's greatest theorems!`,
  story_slide_5:    `Back at school, John discovered the master formula! The sum of interior angles equals n minus two, times one hundred and eighty degrees, where n is the number of sides. A hexagon has six sides, so four times one hundred and eighty equals seven hundred and twenty degrees! This formula works for any polygon!`,
  sim_station_1:    `Station one: Triangle Interior Angles. Drag the sliders to reshape the triangle. Notice that Angle A plus Angle B plus Angle C always equals one hundred and eighty degrees!`,
  sim_station_2:    `Station two: The Exterior Angle Theorem. The exterior angle equals the sum of the two remote interior angles. Drag the sliders to see this in action!`,
  sim_station_3:    `Station three: Polygon Angle Sum. Change the number of sides and watch the polygon transform. The formula is n minus two, times one hundred and eighty degrees.`,
  sim_station_4:    `Station four: Exterior angles always equal three hundred and sixty degrees. No matter how many sides — three, six, or twelve — exterior angles always sum to three hundred and sixty!`,
  sim_station_5:    `Station five: Find the Missing Angle! Use the formula to work out the unknown angle. Solve at least two challenges to complete this station!`,
  practice_intro:   `Welcome to the Practice Arena! Pick any card and answer ten questions to earn up to three stars. Let's see what you've learned — good luck!`,
  correct:          `Very good!`,
  incorrect:        `Incorrect, try again!`,
  reflect_complete: `Congratulations! You have completed the Interior and Exterior Angles module! You are now truly an Angles Expert. Amazing work!`,
};

// ── IndexedDB cache ───────────────────────────────────────────────────────────
const DB_NAME    = 'angles-audio-cache';
const DB_VERSION = 1;
const STORE_NAME = 'mp3s';
let _db = null;

async function openDB() {
  if (_db) return _db;
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = e => e.target.result.createObjectStore(STORE_NAME);
    req.onsuccess = e => { _db = e.target.result; resolve(_db); };
    req.onerror   = () => reject(req.error);
  });
}

async function cacheGet(key) {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx  = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result || null);
      req.onerror   = () => resolve(null);
    });
  } catch { return null; }
}

async function cacheSet(key, blob) {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx  = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).put(blob, key);
      tx.oncomplete = resolve;
      tx.onerror    = resolve; // non-fatal
    });
  } catch { /* non-fatal */ }
}

// ── In-flight promises (deduplicate concurrent requests) ──────────────────────
const _inflight = {};

async function fetchFromElevenLabs(text) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: {
      'xi-api-key': API_KEY,
      'Content-Type': 'application/json',
      'Accept': 'audio/mpeg',
    },
    body: JSON.stringify({
      text,
      model_id: MODEL,
      voice_settings: { stability: 0.50, similarity_boost: 0.80, style: 0.20, use_speaker_boost: true },
    }),
  });
  if (!res.ok) throw new Error(`ElevenLabs ${res.status}`);
  return res.blob();
}

// Returns an object URL for the audio blob (cached in IndexedDB)
async function getAudioUrl(filename) {
  // 1. Try IndexedDB cache
  const cached = await cacheGet(filename);
  if (cached) return URL.createObjectURL(cached);

  // 2. Try static file first (if pre-generated)
  try {
    const staticRes = await fetch(`/audio/${filename}.mp3`, { method: 'HEAD' });
    if (staticRes.ok) return `/audio/${filename}.mp3`;
  } catch { /* no static file */ }

  // 3. Call ElevenLabs API
  const text = NARRATION_SCRIPTS[filename];
  if (!text) return null;

  if (_inflight[filename]) return _inflight[filename]; // deduplicate
  _inflight[filename] = fetchFromElevenLabs(text)
    .then(async (blob) => {
      await cacheSet(filename, blob);
      delete _inflight[filename];
      return URL.createObjectURL(blob);
    })
    .catch(() => { delete _inflight[filename]; return null; });

  return _inflight[filename];
}

// ── State ─────────────────────────────────────────────────────────────────────
let _muted         = false;
let _currentAudio  = null;   // currently playing HTMLAudioElement
let _currentSrc    = null;   // src of currently playing audio (for resume)
let _playSessionId = 0;      // increments to cancel pending async plays

// ── Mute API ──────────────────────────────────────────────────────────────────
export function isAudioMuted() { return _muted; }

// Toggle mute: pause current audio OR resume it
export function muteTogglePageAudio() {
  _muted = !_muted;
  if (_muted) {
    if (_currentAudio) {
      _currentAudio.pause();
    }
  } else {
    // Resume from current position or restart
    if (_currentAudio) {
      _currentAudio.currentTime = 0; // Replay from start as requested
      _currentAudio.play().catch(() => {});
    } else if (_currentSrc) {
      // Re-create and play from start
      const session = ++_playSessionId;
      const audio = new Audio(_currentSrc);
      _currentAudio = audio;
      audio.onended = () => { if (_playSessionId === session) _currentAudio = null; };
      audio.play().catch(() => {});
    }
  }
  return _muted;
}

export function setMuted(val) {
  if (_muted !== val) muteTogglePageAudio();
}

// ── Stop ──────────────────────────────────────────────────────────────────────
export function stopNarration(clearSource = false) {
  _playSessionId++; // Invalidate any pending play requests
  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio.currentTime = 0;
    _currentAudio = null;
  }
  if (clearSource) {
    _currentSrc = null;
  }
}

// ── Play narration ─────────────────────────────────────────────────────────────
// Returns a promise that resolves when audio finishes (or immediately if muted)
export async function playNarration(filename) {
  const session = ++_playSessionId;
  
  if (_currentAudio) {
    _currentAudio.pause();
    _currentAudio.currentTime = 0;
    _currentAudio = null;
  }
  
  if (_muted) return;

  let url;
  try {
    url = await getAudioUrl(filename);
  } catch { return; }
  
  // If another play or stop happened while we were fetching the URL, abort!
  if (_playSessionId !== session) return;
  if (!url) return;

  _currentSrc = url;

  return new Promise((resolve) => {
    const audio = new Audio(url);
    _currentAudio = audio;
    audio.volume  = 1;
    audio.onended  = () => { if (_playSessionId === session) _currentAudio = null; resolve(); };
    audio.onerror  = () => { if (_playSessionId === session) _currentAudio = null; resolve(); };
    if (!_muted) audio.play().catch(resolve);
    else resolve();
  });
}

// ── Prefetch (call early to warm cache) ───────────────────────────────────────
export function prefetchNarration(filename) {
  if (!_muted) getAudioUrl(filename).catch(() => {});
}

// ── SFX via Web Audio API ─────────────────────────────────────────────────────
function beep(freq = 440, dur = 0.15, type = 'sine', vol = 0.3) {
  if (_muted) return;
  try {
    const ctx  = new (window.AudioContext || window.webkitAudioContext)();
    const osc  = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain); gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + dur);
    osc.start(ctx.currentTime);
    osc.stop(ctx.currentTime + dur);
  } catch (_) {}
}

export const sfx = {
  click:   () => beep(660, 0.08, 'sine', 0.2),
  correct: () => {
    beep(523, 0.1, 'sine', 0.25);
    setTimeout(() => beep(659, 0.1, 'sine', 0.25), 110);
    setTimeout(() => beep(784, 0.18, 'sine', 0.3), 220);
  },
  wrong:   () => {
    beep(220, 0.12, 'sawtooth', 0.2);
    setTimeout(() => beep(180, 0.2, 'sawtooth', 0.15), 130);
  },
  badge:   () => {
    beep(523, 0.08, 'sine', 0.2);
    setTimeout(() => beep(659, 0.08, 'sine', 0.2), 90);
    setTimeout(() => beep(784, 0.08, 'sine', 0.2), 180);
    setTimeout(() => beep(1047, 0.22, 'sine', 0.3), 270);
  },
  tap:     () => beep(800, 0.05, 'sine', 0.15),
};

// Legacy compat
export const sounds = sfx;
