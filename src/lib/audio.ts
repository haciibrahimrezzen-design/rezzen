import { getRecordingUrl } from './voiceStore';

// Kid-friendly audio engine combining custom recorded audio clips (IndexedDB),
// Turkish Web Speech synthesis fallback, and playful synthesized Web Audio API sound effects.

export type SpeechSpeed = 'slow' | 'normal';

let audioCtx: AudioContext | null = null;
let voicesCache: SpeechSynthesisVoice[] = [];
let activeUtteranceId = 0;
let activeAudioEl: HTMLAudioElement | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function loadVoices(): SpeechSynthesisVoice[] {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return [];
  const found = window.speechSynthesis.getVoices();
  if (found.length > 0) {
    voicesCache = found;
  }
  return voicesCache;
}

if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
  loadVoices();
  if (typeof window.speechSynthesis.addEventListener === 'function') {
    window.speechSynthesis.addEventListener('voiceschanged', () => {
      loadVoices();
    });
  }
}

export function pickTurkishVoice(): SpeechSynthesisVoice | null {
  const voices = loadVoices();
  const trVoices = voices.filter((v) => v.lang.toLowerCase().startsWith('tr'));
  if (trVoices.length === 0) return null;

  const preferredKeywords = ['yelda', 'filiz', 'google', 'natural', 'neural', 'female', 'tr-tr'];
  for (const kw of preferredKeywords) {
    const match = trVoices.find(
      (v) => v.name.toLowerCase().includes(kw) || v.lang.toLowerCase() === kw,
    );
    if (match) return match;
  }
  return trVoices[0];
}

export function hasTurkishVoice(): boolean {
  return pickTurkishVoice() !== null;
}

export function stopSpeaking(): void {
  activeUtteranceId += 1;
  if (activeAudioEl) {
    try {
      activeAudioEl.pause();
      activeAudioEl.currentTime = 0;
    } catch {
      // Ignore audio pause errors
    }
    activeAudioEl = null;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore synthesis cancel errors in restricted sandboxes
    }
  }
}

interface SpeakOptions {
  muted?: boolean;
  speed?: SpeechSpeed;
  audioKey?: string;
  onStart?: () => void;
  onEnd?: () => void;
}

function playCustomAudio(
  url: string,
  runId: number,
  onStart?: () => void,
  onDone?: () => void,
): void {
  const audio = new Audio(url);
  activeAudioEl = audio;
  let finished = false;
  const finish = () => {
    if (finished || runId !== activeUtteranceId) return;
    finished = true;
    if (activeAudioEl === audio) activeAudioEl = null;
    onDone?.();
  };
  audio.onended = finish;
  audio.onerror = finish;
  audio.play().then(() => {
    if (runId !== activeUtteranceId) {
      audio.pause();
      return;
    }
    onStart?.();
  }).catch(finish);
}

export function speakTurkish(text: string, options: SpeakOptions = {}): void {
  const { muted = false, speed = 'slow', audioKey, onStart, onEnd } = options;

  stopSpeaking();

  if (muted) {
    onEnd?.();
    return;
  }

  const currentId = activeUtteranceId;

  // Prefer user's custom recorded or uploaded voice when available
  if (audioKey) {
    const customUrl = getRecordingUrl(audioKey);
    if (customUrl) {
      playCustomAudio(customUrl, currentId, onStart, onEnd);
      return;
    }
  }

  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    onEnd?.();
    return;
  }

  const utterance = new SpeechSynthesisUtterance(text);
  const trVoice = pickTurkishVoice();
  utterance.lang = 'tr-TR';
  if (trVoice) {
    utterance.voice = trVoice;
  }
  utterance.rate = speed === 'slow' ? 0.86 : 0.98;
  utterance.pitch = 1.08;
  utterance.volume = 1;

  let finished = false;
  const finish = () => {
    if (finished || currentId !== activeUtteranceId) return;
    finished = true;
    onEnd?.();
  };

  utterance.onstart = () => {
    if (currentId !== activeUtteranceId) return;
    onStart?.();
  };
  utterance.onend = finish;
  utterance.onerror = finish;

  try {
    window.speechSynthesis.speak(utterance);
    const approxMs = Math.max(2500, text.length * 105);
    window.setTimeout(() => {
      if (!window.speechSynthesis.speaking) {
        finish();
      }
    }, approxMs);
  } catch {
    finish();
  }
}

export interface SpeechSegment {
  id: string;
  text: string;
  audioKey?: string;
}

export function speakSequence(
  segments: SpeechSegment[],
  options: {
    muted?: boolean;
    speed?: SpeechSpeed;
    onSegmentChange?: (segmentId: string | null) => void;
    onComplete?: () => void;
  } = {},
): void {
  const { muted = false, speed = 'slow', onSegmentChange, onComplete } = options;

  stopSpeaking();

  if (muted || segments.length === 0) {
    onSegmentChange?.(null);
    onComplete?.();
    return;
  }

  const runId = activeUtteranceId;
  let index = 0;

  const speakNext = () => {
    if (runId !== activeUtteranceId) return;
    if (index >= segments.length) {
      onSegmentChange?.(null);
      onComplete?.();
      return;
    }

    const segment = segments[index];
    index += 1;
    onSegmentChange?.(segment.id);

    const customUrl = segment.audioKey ? getRecordingUrl(segment.audioKey) : null;
    if (customUrl) {
      playCustomAudio(customUrl, runId, undefined, () => {
        if (runId !== activeUtteranceId) return;
        globalThis.setTimeout(speakNext, 280);
      });
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      globalThis.setTimeout(speakNext, 900);
      return;
    }

    const utterance = new SpeechSynthesisUtterance(segment.text);
    const trVoice = pickTurkishVoice();
    utterance.lang = 'tr-TR';
    if (trVoice) {
      utterance.voice = trVoice;
    }
    utterance.rate = speed === 'slow' ? 0.86 : 0.98;
    utterance.pitch = 1.08;
    utterance.volume = 1;

    let moved = false;
    const advance = () => {
      if (moved || runId !== activeUtteranceId) return;
      moved = true;
      window.setTimeout(speakNext, 320);
    };

    utterance.onend = advance;
    utterance.onerror = advance;

    try {
      window.speechSynthesis.speak(utterance);
      const approxMs = Math.max(2600, segment.text.length * 110);
      window.setTimeout(() => {
        if (!window.speechSynthesis.speaking) {
          advance();
        }
      }, approxMs);
    } catch {
      advance();
    }
  };

  speakNext();
}

function playTone(
  frequency: number,
  duration: number,
  type: OscillatorType = 'triangle',
  volume = 0.14,
  delay = 0,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;
  const start = ctx.currentTime + delay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(frequency, start);

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playSfx(
  kind: 'tap' | 'correct' | 'gentleWrong' | 'star' | 'wave' | 'bounce' | 'unlock' | 'victory' | 'stamp' | 'prompt',
  muted = false,
): void {
  if (muted) return;

  switch (kind) {
    case 'tap':
      playTone(440, 0.09, 'sine', 0.1);
      playTone(620, 0.08, 'triangle', 0.07, 0.03);
      break;
    case 'prompt':
      playTone(523.25, 0.14, 'sine', 0.09, 0);
      playTone(659.25, 0.18, 'sine', 0.09, 0.09);
      break;
    case 'correct':
      playTone(523.25, 0.16, 'triangle', 0.13, 0);
      playTone(659.25, 0.16, 'triangle', 0.13, 0.09);
      playTone(783.99, 0.22, 'triangle', 0.14, 0.18);
      playTone(1046.5, 0.34, 'sine', 0.13, 0.27);
      break;
    case 'gentleWrong':
      // Soft curious two-note descending marimba, never harsh
      playTone(349.23, 0.16, 'sine', 0.1, 0);
      playTone(293.66, 0.24, 'sine', 0.09, 0.13);
      break;
    case 'star':
      playTone(659.25, 0.12, 'triangle', 0.11, 0);
      playTone(987.77, 0.24, 'sine', 0.12, 0.09);
      break;
    case 'bounce':
      playTone(280, 0.12, 'sine', 0.11, 0);
      playTone(420, 0.11, 'sine', 0.09, 0.06);
      playTone(320, 0.14, 'sine', 0.08, 0.13);
      break;
    case 'stamp':
      playTone(220, 0.11, 'triangle', 0.13, 0);
      playTone(523.25, 0.18, 'sine', 0.1, 0.07);
      break;
    case 'unlock':
      playTone(392, 0.11, 'triangle', 0.11, 0);
      playTone(493.88, 0.11, 'triangle', 0.11, 0.08);
      playTone(587.33, 0.14, 'triangle', 0.12, 0.16);
      playTone(783.99, 0.36, 'sine', 0.13, 0.24);
      break;
    case 'victory': {
      const notes = [
        { f: 523.25, d: 0.16, t: 0 },
        { f: 659.25, d: 0.16, t: 0.12 },
        { f: 783.99, d: 0.18, t: 0.24 },
        { f: 1046.5, d: 0.3, t: 0.38 },
        { f: 783.99, d: 0.15, t: 0.62 },
        { f: 1046.5, d: 0.55, t: 0.76 },
      ];
      notes.forEach((n) => playTone(n.f, n.d, 'triangle', 0.13, n.t));
      break;
    }
    case 'wave': {
      const ctx = getAudioContext();
      if (!ctx) return;
      const sampleRate = ctx.sampleRate;
      const length = Math.floor(sampleRate * 1.15);
      const buffer = ctx.createBuffer(1, length, sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < length; i += 1) {
        data[i] = Math.random() * 2 - 1;
      }
      const source = ctx.createBufferSource();
      source.buffer = buffer;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(320, ctx.currentTime);
      filter.frequency.exponentialRampToValueAtTime(950, ctx.currentTime + 0.45);
      filter.frequency.exponentialRampToValueAtTime(280, ctx.currentTime + 1.1);
      filter.Q.value = 1.2;

      const gain = ctx.createGain();
      gain.gain.setValueAtTime(0.0001, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.16, ctx.currentTime + 0.32);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.12);

      source.connect(filter);
      filter.connect(gain);
      gain.connect(ctx.destination);
      source.start();
      source.stop(ctx.currentTime + 1.15);
      break;
    }
  }
}
