/**
 * Bộ tạo âm thanh hoạt hình vui nhộn bằng Web Audio API (chạy 100% trên trình duyệt, không cần tải file ngoài).
 */

const SOUND_PREF_KEY = 'serengeti_race_sound_v1';

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioCtxClass =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtxClass) return null;
    try {
      audioCtx = new AudioCtxClass();
    } catch {
      return null;
    }
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function loadSoundPreference(): boolean {
  try {
    const saved = window.localStorage.getItem(SOUND_PREF_KEY);
    if (saved === '0' || saved === 'false') return false;
  } catch {
    // Bỏ qua lỗi đọc localStorage
  }
  return true;
}

export function saveSoundPreference(enabled: boolean): void {
  try {
    window.localStorage.setItem(SOUND_PREF_KEY, enabled ? '1' : '0');
  } catch {
    // Bỏ qua lỗi ghi localStorage
  }
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.14,
  slideToFreq?: number
): void {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, startTime);
  if (slideToFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, slideToFreq), startTime + duration);
  }

  gain.gain.setValueAtTime(0.0001, startTime);
  gain.gain.linearRampToValueAtTime(volume, startTime + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(startTime);
  osc.stop(startTime + duration + 0.02);
}

function playSoftNoiseBurst(
  ctx: AudioContext,
  startTime: number,
  duration: number,
  volume = 0.045,
  highpassHz = 1800
): void {
  const bufferSize = Math.max(1, Math.floor(ctx.sampleRate * duration));
  const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }

  const noise = ctx.createBufferSource();
  noise.buffer = buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = 'highpass';
  filter.frequency.setValueAtTime(highpassHz, startTime);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(volume, startTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  noise.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);
  noise.start(startTime);
  noise.stop(startTime + duration + 0.01);
}

/** Tiếng bấm nút gỗ nhẹ nhàng. */
export function playClickSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;
  playTone(ctx, 520, now, 0.06, 'sine', 0.09, 680);
}

/** Tiếng kèn / marimba khai cuộc vui nhộn khi bấm Bắt đầu. */
export function playStartFanfare(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Chuỗi đếm nhanh kiểu hoạt hình: bíp - bíp - xuất phát!
  playTone(ctx, 523.25, now, 0.11, 'triangle', 0.14); // C5
  playTone(ctx, 659.25, now + 0.12, 0.11, 'triangle', 0.14); // E5
  playTone(ctx, 783.99, now + 0.24, 0.11, 'triangle', 0.15); // G5
  // Tiếng còi vui tươi vút lên
  playTone(ctx, 880, now + 0.36, 0.28, 'sine', 0.14, 1174.66); // A5 -> D6
  playTone(ctx, 1046.5, now + 0.36, 0.28, 'triangle', 0.11); // C6 hòa âm
}

/**
 * Nhạc nền marimba + trống bongo vui nhộn chạy suốt cuộc đua,
 * nhịp tăng nhẹ khi gần về đích để tăng độ hào hứng.
 * Trả về hàm dừng sạch sẽ.
 */
export function startRaceSoundLoop(
  enabled: boolean,
  getProgress: () => number
): () => void {
  if (!enabled) return () => {};
  const ctx = getAudioContext();
  if (!ctx) return () => {};

  // Giai điệu vui kiểu rừng xanh / đồng cỏ châu Phi (thang âm ngũ cung Đô trưởng)
  const melody = [523.25, 659.25, 587.33, 783.99, 659.25, 880.0, 783.99, 659.25];
  let step = 0;
  let stopped = false;
  let timerId = 0;

  const scheduleNext = () => {
    if (stopped) return;
    const progress = Math.min(1, Math.max(0, getProgress()));
    const now = ctx.currentTime;

    // Giai điệu marimba nhảy nhót
    const note = melody[step % melody.length];
    playTone(ctx, note, now, 0.11, 'triangle', 0.085);

    // Trống bongo nhịp lẻ / chẵn vui tai
    if (step % 2 === 0) {
      playTone(ctx, 165, now, 0.09, 'sine', 0.11, 105);
    } else {
      playTone(ctx, 240, now, 0.06, 'sine', 0.075, 190);
      playSoftNoiseBurst(ctx, now, 0.04, 0.032, 2400);
    }

    // Thỉnh thoảng thêm tiếng bật "boing" nhỏ dí dỏm khi chạy nước rút
    if (step % 8 === 7 && progress > 0.25) {
      playTone(ctx, 360, now + 0.04, 0.12, 'sine', 0.065, 620);
    }

    step += 1;
    // Nhịp nhanh dần từ ~195ms xuống ~130ms ở chặng cuối
    const intervalMs = Math.round(195 - progress * 65);
    timerId = window.setTimeout(scheduleNext, intervalMs);
  };

  timerId = window.setTimeout(scheduleNext, 380);

  return () => {
    stopped = true;
    window.clearTimeout(timerId);
  };
}

/** Tiếng chúc mừng kết thúc lượt đua & gọi tên nhân vật về chót đầy dí dỏm. */
export function playFinishSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  // Chuỗi hợp âm mừng về đích
  playTone(ctx, 523.25, now, 0.12, 'triangle', 0.14); // C5
  playTone(ctx, 659.25, now + 0.09, 0.12, 'triangle', 0.14); // E5
  playTone(ctx, 783.99, now + 0.18, 0.12, 'triangle', 0.15); // G5
  playTone(ctx, 1046.5, now + 0.28, 0.38, 'triangle', 0.16); // C6
  playTone(ctx, 783.99, now + 0.28, 0.38, 'sine', 0.1); // G5

  // Hiệu ứng "tò te" đáng yêu cho bạn về chót
  playTone(ctx, 420, now + 0.54, 0.14, 'sine', 0.11, 560);
  playTone(ctx, 560, now + 0.69, 0.22, 'sine', 0.12, 340);
}

/** Tiếng ting vui khi học sinh chọn đáp án đúng. */
export function playCorrectSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  playTone(ctx, 587.33, now, 0.12, 'triangle', 0.14); // D5
  playTone(ctx, 739.99, now + 0.1, 0.12, 'triangle', 0.14); // F#5
  playTone(ctx, 880.0, now + 0.2, 0.16, 'triangle', 0.15); // A5
  playTone(ctx, 1174.66, now + 0.32, 0.35, 'sine', 0.14); // D6
}

/** Tiếng "boing" nhẹ nhàng vui vẻ khi chọn chưa đúng (không gây áp lực). */
export function playWrongSound(enabled: boolean): void {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  const now = ctx.currentTime;

  playTone(ctx, 350, now, 0.16, 'triangle', 0.12, 290);
  playTone(ctx, 270, now + 0.16, 0.26, 'sine', 0.12, 210);
}
