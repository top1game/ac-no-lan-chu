// Bộ Tổng Hợp Âm Thanh Huyền Huyễn Web Audio API + Howler.js Ready (Không phụ thuộc file ngoài)
import { Howler } from 'howler';

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.bgmEnabled = false;
    this.bgmInterval = null;
    this.volume = 0.45;
  }

  ensureCtx() {
    if (this.muted) return null;
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    if (!this._iosUnlocked && this.ctx.state === 'running') {
      this._iosUnlocked = true;
      try {
        const buf = this.ctx.createBuffer(1, 1, 22050);
        const src = this.ctx.createBufferSource();
        src.buffer = buf;
        src.connect(this.ctx.destination);
        src.start(0);
      } catch {
        // ignore
      }
    }
    return this.ctx;
  }

  setMuted(muted) {
    this.muted = muted;
    Howler.mute(muted);
    if (muted && this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
  }

  playTone(freq, duration = 0.14, type = 'sine', gainPeak = 0.15, freqEnd = null) {
    const ctx = this.ensureCtx();
    if (!ctx) return;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    if (freqEnd) {
      osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
    }
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(gainPeak * this.volume, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0008, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.02);
  }

  // Tiếng "ĐỐT!" đặc trưng của Giết Chóc Hệ Thống
  playSystemPing() {
    this.playTone(1046.5, 0.09, 'sine', 0.22);
    setTimeout(() => this.playTone(1567.98, 0.22, 'triangle', 0.2), 70);
  }

  playSwordSlash() {
    this.playTone(720, 0.09, 'sawtooth', 0.09, 210);
    this.playTone(1180, 0.07, 'triangle', 0.07, 460);
  }

  playHit() {
    this.playTone(170, 0.08, 'square', 0.1, 65);
  }

  playKill() {
    this.playTone(523.25, 0.08, 'triangle', 0.14);
    setTimeout(() => this.playTone(784, 0.13, 'sine', 0.14), 55);
  }

  playSkillBurst() {
    this.playTone(320, 0.25, 'sawtooth', 0.14, 920);
    setTimeout(() => this.playTone(880, 0.28, 'sine', 0.18, 220), 60);
  }

  playBreakthrough() {
    const notes = [261.63, 329.63, 392.0, 523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      setTimeout(() => this.playTone(n, 0.35, 'triangle', 0.22), idx * 55);
    });
    setTimeout(() => this.playTone(95, 0.5, 'sawtooth', 0.2, 42), 180);
  }

  playScanEye() {
    this.playTone(620, 0.2, 'sine', 0.14, 1280);
  }

  playTreasurePing() {
    this.playTone(880, 0.15, 'sine', 0.16);
    setTimeout(() => this.playTone(1318.5, 0.28, 'sine', 0.18), 110);
  }

  playStealth() {
    this.playTone(440, 0.25, 'sine', 0.12, 160);
  }

  playGachaTick() {
    this.playTone(950, 0.04, 'triangle', 0.1);
  }

  playGachaWin() {
    [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => {
      setTimeout(() => this.playTone(n, 0.28, 'sine', 0.2), i * 80);
    });
  }

  toggleAmbience() {
    this.bgmEnabled = !this.bgmEnabled;
    if (this.bgmEnabled && !this.muted) {
      // Ngũ cung cổ phong nhẹ nhàng (Pentatonic Xianxia drone)
      const scale = [220, 261.63, 293.66, 329.63, 392.0, 440, 523.25];
      let step = 0;
      const playNote = () => {
        if (!this.bgmEnabled || this.muted) return;
        const n = scale[(step * 3 + (step % 2)) % scale.length];
        this.playTone(n, 1.4, 'sine', 0.055);
        if (step % 4 === 0) {
          this.playTone(110, 2.1, 'triangle', 0.045);
        }
        step++;
      };
      playNote();
      this.bgmInterval = setInterval(playNote, 1300);
    } else if (this.bgmInterval) {
      clearInterval(this.bgmInterval);
      this.bgmInterval = null;
    }
    return this.bgmEnabled;
  }
}

export const soundEngine = new SoundEngine();
