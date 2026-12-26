/* ==========================================================================
   اقرأ وتحدّى — Hybrid Audio Engine
   Priority 1: Local MP3 / OGG recordings in /assets/audio/...
   Priority 2: Offline Web Speech API (ar-SA / fr-FR) with slow/normal rate
   Plus: Synthesized cheerful Web Audio API sound effects (zero external deps!)
   ========================================================================== */

window.IqraAudio = {
  ctx: null,
  currentAudio: null,

  ensureCtx() {
    if (!this.ctx && (window.AudioContext || window.webkitAudioContext)) {
      this.ctx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  },

  isEnabled() {
    return window.IqraStore?.state?.soundOn !== false;
  },

  /* Synthesized cheerful game SFX */
  playSfx(type = 'tap') {
    if (!this.isEnabled()) return;
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const tone = (freq, dur, startOffset = 0, wave = 'triangle', vol = 0.14) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = wave;
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(vol, now + startOffset + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.001, now + startOffset + dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + dur + 0.02);
    };

    switch (type) {
      case 'tap':
        tone(520, 0.07, 0, 'sine', 0.1);
        break;
      case 'add':
        tone(440, 0.09, 0, 'triangle', 0.12);
        tone(660, 0.11, 0.06, 'triangle', 0.12);
        break;
      case 'fav':
        tone(587, 0.09, 0, 'sine', 0.11);
        tone(880, 0.14, 0.07, 'sine', 0.12);
        break;
      case 'correct':
        tone(523.25, 0.12, 0, 'triangle', 0.16);
        tone(659.25, 0.12, 0.09, 'triangle', 0.16);
        tone(783.99, 0.18, 0.18, 'triangle', 0.16);
        tone(1046.5, 0.28, 0.28, 'sine', 0.18);
        break;
      case 'wrong':
        tone(280, 0.16, 0, 'sawtooth', 0.07);
        tone(210, 0.24, 0.12, 'triangle', 0.1);
        break;
      case 'tick':
        tone(880, 0.04, 0, 'square', 0.03);
        break;
      case 'fanfare':
        tone(523.25, 0.14, 0.00, 'triangle', 0.15);
        tone(659.25, 0.14, 0.12, 'triangle', 0.15);
        tone(783.99, 0.14, 0.24, 'triangle', 0.15);
        tone(1046.5, 0.45, 0.36, 'triangle', 0.18);
        break;
    }
  },

  stopSpeech() {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio = null;
    }
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  },

  /* Play local MP3/OGG if present, else gracefully fallback to SpeechSynthesis */
  speak(text, { audioPath = null, slow = false, lang = 'ar', onEnd = null } = {}) {
    if (!this.isEnabled()) {
      if (onEnd) onEnd();
      return;
    }
    this.stopSpeech();

    const fallbackSpeech = () => {
      if (!('speechSynthesis' in window)) {
        if (onEnd) onEnd();
        return;
      }
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = lang === 'fr' ? 'fr-FR' : 'ar-SA';
      utter.rate = slow ? 0.62 : 0.92;
      utter.pitch = 1.05;

      // Pick best matching installed voice if available
      const voices = window.speechSynthesis.getVoices() || [];
      const prefix = lang === 'fr' ? 'fr' : 'ar';
      const match = voices.find(v => v.lang && v.lang.toLowerCase().startsWith(prefix));
      if (match) utter.voice = match;

      utter.onend = () => { if (onEnd) onEnd(); };
      utter.onerror = () => { if (onEnd) onEnd(); };
      window.speechSynthesis.speak(utter);
    };

    if (audioPath) {
      const a = new Audio(audioPath);
      a.playbackRate = slow ? 0.72 : 1.0;
      this.currentAudio = a;
      let fellBack = false;
      const fail = () => {
        if (fellBack) return;
        fellBack = true;
        this.currentAudio = null;
        fallbackSpeech();
      };
      a.onerror = fail;
      a.onended = () => {
        this.currentAudio = null;
        if (onEnd) onEnd();
      };
      const playPromise = a.play();
      if (playPromise && playPromise.catch) playPromise.catch(fail);
    } else {
      fallbackSpeech();
    }
  },

  /* Sequential highlight helper for syllables or sentence words */
  speakSequence(parts, { slow = false, lang = 'ar', onStep = null, onDone = null } = {}) {
    if (!parts || !parts.length) {
      if (onDone) onDone();
      return;
    }
    this.stopSpeech();
    let idx = 0;
    const stepDelay = slow ? 850 : 520;

    const runNext = () => {
      if (idx >= parts.length) {
        if (onStep) onStep(-1);
        if (onDone) onDone();
        return;
      }
      const cur = idx;
      if (onStep) onStep(cur);
      const clean = parts[cur].replace(/ـ/g, '');
      if (this.isEnabled() && 'speechSynthesis' in window) {
        const u = new SpeechSynthesisUtterance(clean);
        u.lang = lang === 'fr' ? 'fr-FR' : 'ar-SA';
        u.rate = slow ? 0.65 : 0.96;
        const finish = () => {
          idx += 1;
          setTimeout(runNext, 140);
        };
        let done = false;
        const safeFinish = () => { if (!done) { done = true; finish(); } };
        u.onend = safeFinish;
        u.onerror = safeFinish;
        window.speechSynthesis.speak(u);
        setTimeout(safeFinish, slow ? 2200 : 1500);
      } else {
        idx += 1;
        setTimeout(runNext, stepDelay);
      }
    };
    runNext();
  }
};
