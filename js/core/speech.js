class SpeechManager {
  constructor() {
    this.voices = [];
    this.audioCtx = null;
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      this.loadVoices();
      window.speechSynthesis.addEventListener?.('voiceschanged', () => this.loadVoices());
    }
  }

  loadVoices() {
    try {
      this.voices = window.speechSynthesis.getVoices() || [];
    } catch {
      this.voices = [];
    }
  }

  pickEnglishVoice() {
    if (!this.voices.length) this.loadVoices();
    const priorities = [
      (v) => v.lang === 'en-CA',
      (v) => v.lang === 'en-US' && /samantha|alex|google us|natural/i.test(v.name),
      (v) => v.lang === 'en-US',
      (v) => v.lang.startsWith('en')
    ];
    for (const pred of priorities) {
      const found = this.voices.find(pred);
      if (found) return found;
    }
    return null;
  }

  speak(text, rate = 1.0) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
      return false;
    }
    try {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-CA';
      const voice = this.pickEnglishVoice();
      if (voice) {
        utter.voice = voice;
        utter.lang = voice.lang;
      }
      utter.rate = rate;
      utter.pitch = 1.0;
      window.speechSynthesis.speak(utter);
      return true;
    } catch {
      return false;
    }
  }

  isRecognitionSupported() {
    if (typeof window === 'undefined') return false;
    return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
  }

  listenOnce({ onResult, onError, onEnd }) {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      onError?.('이 브라우저는 음성 인식을 지원하지 않아 자가 체크 모드를 사용합니다.');
      return null;
    }
    const rec = new Recognition();
    rec.lang = 'en-US';
    rec.interimResults = false;
    rec.maxAlternatives = 3;

    rec.onresult = (event) => {
      const transcripts = [];
      for (let i = 0; i < event.results[0].length; i += 1) {
        transcripts.push(event.results[0][i].transcript);
      }
      onResult?.(transcripts);
    };
    rec.onerror = (event) => {
      onError?.(event.error || '음성 인식 중 오류가 발생했습니다.');
    };
    rec.onend = () => {
      onEnd?.();
    };
    rec.start();
    return rec;
  }

  playTone(type, enabled = true) {
    if (!enabled || typeof window === 'undefined') return;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;

    try {
      if (!this.audioCtx) this.audioCtx = new AudioCtx();
      const ctx = this.audioCtx;
      if (ctx.state === 'suspended') ctx.resume();

      const now = ctx.currentTime;
      if (type === 'correct') {
        this.beep(ctx, 523.25, now, 0.09, 'sine', 0.12);
        this.beep(ctx, 659.25, now + 0.09, 0.14, 'sine', 0.14);
      } else if (type === 'wrong') {
        this.beep(ctx, 240, now, 0.12, 'triangle', 0.12);
        this.beep(ctx, 190, now + 0.11, 0.16, 'triangle', 0.12);
      } else if (type === 'complete') {
        [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
          this.beep(ctx, freq, now + idx * 0.08, 0.16, 'sine', 0.12);
        });
      }
    } catch {
      // Audio playback blocked or unavailable
    }
  }

  beep(ctx, freq, startTime, duration, oscType, gainLevel) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = oscType;
    osc.frequency.setValueAtTime(freq, startTime);
    gain.gain.setValueAtTime(gainLevel, startTime);
    gain.gain.exponentialRampToValueAtTime(0.001, startTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + duration);
  }
}

export const speech = new SpeechManager();

export function normalizeEnglishText(text) {
  return String(text || '')
    .toLowerCase()
    .replace(/’/g, "'")
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\bdon't\b/g, 'dont')
    .replace(/\bwon't\b/g, 'wont')
    .replace(/\bi'm\b/g, 'i am')
    .replace(/\bit's\b/g, 'it is')
    .replace(/\bthat's\b/g, 'thats')
    .replace(/\s+/g, ' ')
    .trim();
}
