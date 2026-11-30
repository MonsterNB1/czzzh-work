/**
 * 纸声：只在「进入项目」那一下响。
 * 两段真实的翻纸录音（CC0：freesound 的 Book Turn Page 1 / PageTurn），
 * 各自裁到 0.7~0.9 秒、对齐响度，轮流播，听不出是同一条样本。
 */

const MEDIA = (
  process.env.NEXT_PUBLIC_MEDIA_BASE ??
  "https://pub-99c53aec3f634300b636798977401e47.r2.dev"
).replace(/\/monster-diner$/, "");

const TURNS = [`${MEDIA}/sfx/paper-turn-1.mp3`, `${MEDIA}/sfx/paper-turn-2.mp3`];

// 真实录音的峰值比合成音低，音量给得比之前大一点
const VOLUME = 0.5;

let lastAt = 0;
let lastIndex = -1;
let prefetched = false;
const pool: HTMLAudioElement[] = [];
const playing: HTMLAudioElement[] = [];

/** 进站后先把两条音频拉进 HTTP 缓存，首次点击才不会空一拍 */
export function prefetchPaperSfx() {
  if (prefetched || typeof window === "undefined") return;
  prefetched = true;
  TURNS.forEach((src) => {
    const a = new Audio(src);
    a.preload = "auto";
    a.muted = true;
    pool.push(a); // 留住引用，不然可能还没下完就被回收
    a.load();
  });
}

export function playPaper() {
  if (typeof window === "undefined") return;

  // 连点两下只响一次，免得叠成噪音
  const now = performance.now();
  if (now - lastAt < 120) return;
  lastAt = now;

  // 两条轮流，避免连着同一条
  let i = Math.random() < 0.5 ? 0 : 1;
  if (i === lastIndex) i = 1 - i;
  lastIndex = i;

  const audio = new Audio(TURNS[i]);
  audio.volume = VOLUME;
  // 每一下的速率略有差别，听起来不像同一个样本反复播
  audio.playbackRate = 0.96 + Math.random() * 0.08;
  playing.push(audio);
  audio.addEventListener("ended", () => {
    const k = playing.indexOf(audio);
    if (k >= 0) playing.splice(k, 1);
  });
  void audio.play().catch(() => {
    const k = playing.indexOf(audio);
    if (k >= 0) playing.splice(k, 1);
    /* 自动播放被拦、或还没交互过，静默跳过就好 */
  });
}

/* ================= E3：分层音效 ================= */
/* 纸声留给「进入项目」，另外两组更轻的：笔尖擦纸（悬停/描边）、
   按了一下纸质标签（点击）。都用 WebAudio 现场合成，不额外下载素材，
   音量压在听得出但不打扰的程度，并且要等第一次交互后才解锁。 */

let ctx: AudioContext | null = null;
let noise: AudioBuffer | null = null;

function audio(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AC) return null;
    try {
      ctx = new AC();
    } catch {
      return null;
    }
  }
  if (ctx.state === "suspended") void ctx.resume().catch(() => {});
  return ctx;
}

function noiseBuffer(ac: AudioContext) {
  if (noise) return noise;
  const len = Math.floor(ac.sampleRate * 0.12);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i += 1) {
    // 越往后越轻，像笔尖离开纸面
    data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 1.6;
  }
  noise = buf;
  return buf;
}

let lastInk = 0;
/** 笔尖擦纸：细、短、干，只够提醒“有线在画出来” */
export function playInk(strength = 1) {
  const ac = audio();
  if (!ac) return;
  const now = performance.now();
  if (now - lastInk < 160) return;
  lastInk = now;

  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac);
  const band = ac.createBiquadFilter();
  band.type = "bandpass";
  band.frequency.value = 3600 + Math.random() * 900;
  band.Q.value = 1.4;
  const gain = ac.createGain();
  const t = ac.currentTime;
  gain.gain.setValueAtTime(0, t);
  gain.gain.linearRampToValueAtTime(0.055 * strength, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0004, t + 0.11);
  src.connect(band).connect(gain).connect(ac.destination);
  src.start(t);
  src.stop(t + 0.12);
}

let lastTap = 0;
/** 纸标签被按下：一声闷响，比翻页轻 */
export function playTap() {
  const ac = audio();
  if (!ac) return;
  const now = performance.now();
  if (now - lastTap < 120) return;
  lastTap = now;

  const t = ac.currentTime;
  const osc = ac.createOscillator();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(190, t);
  osc.frequency.exponentialRampToValueAtTime(90, t + 0.09);
  const gain = ac.createGain();
  gain.gain.setValueAtTime(0.055, t);
  gain.gain.exponentialRampToValueAtTime(0.0005, t + 0.13);
  osc.connect(gain).connect(ac.destination);
  osc.start(t);
  osc.stop(t + 0.14);

  // 纸面摩擦的尾巴
  const src = ac.createBufferSource();
  src.buffer = noiseBuffer(ac);
  const hp = ac.createBiquadFilter();
  hp.type = "highpass";
  hp.frequency.value = 2200;
  const g2 = ac.createGain();
  g2.gain.setValueAtTime(0.03, t);
  g2.gain.exponentialRampToValueAtTime(0.0004, t + 0.1);
  src.connect(hp).connect(g2).connect(ac.destination);
  src.start(t + 0.02);
  src.stop(t + 0.12);
}

/** 第一次按下时静默解锁音频上下文，后面 hover 的笔声才不会迟到 */
export function unlockAudio() {
  audio();
}
