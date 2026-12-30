// Deterministic 60fps Audio Feature & Lyric Query Engine
// Pure function of song time `t` — zero stateful drift across random seeks or frame-by-frame exports.

export class AudioSync {
  constructor(features, lyricsData) {
    this.f = features;
    this.fps = features.meta.fps || 60;
    this.frames = features.meta.frames || features.rms.length;
    this.duration = features.meta.duration || 211.96;
    this.bpm = features.bpm || 130;
    this.beatPeriod = features.grid?.period || 60 / 130;
    this.beatT0 = features.grid?.t0 || 0.344;
    this.beats = features.beats || [];
    this.onsetsT = features.onsets?.t || [];
    this.onsetsS = features.onsets?.s || [];
    this.specBands = features.meta.spectrumBands || 32;
    this.lyrics = lyricsData.lines || [];
    this.sections = lyricsData.sections || [];
  }

  _sample(arr, t) {
    if (t < 0 || t >= this.duration) return 0;
    const fx = t * this.fps;
    const i0 = Math.max(0, Math.min(this.frames - 1, Math.floor(fx)));
    const i1 = Math.min(this.frames - 1, i0 + 1);
    const frac = fx - i0;
    return arr[i0] + (arr[i1] - arr[i0]) * frac;
  }

  // Binary search for latest element <= t
  _lastBefore(arr, t) {
    let lo = 0, hi = arr.length - 1, ans = -1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      if (arr[mid] <= t) { ans = mid; lo = mid + 1; }
      else hi = mid - 1;
    }
    return ans;
  }

  spectrumAt(t, out = new Float32Array(this.specBands)) {
    if (t < 0 || t >= this.duration) {
      out.fill(0);
      return out;
    }
    const fx = t * this.fps;
    const i0 = Math.max(0, Math.min(this.frames - 1, Math.floor(fx)));
    const i1 = Math.min(this.frames - 1, i0 + 1);
    const frac = fx - i0;
    const b = this.specBands;
    const sp = this.f.spectrum;
    const off0 = i0 * b;
    const off1 = i1 * b;
    for (let k = 0; k < b; k++) {
      out[k] = sp[off0 + k] + (sp[off1 + k] - sp[off0 + k]) * frac;
    }
    return out;
  }

  sample(t) {
    const rms = this._sample(this.f.rms, t);
    const low = this._sample(this.f.low, t);
    const mid = this._sample(this.f.mid, t);
    const high = this._sample(this.f.high, t);

    // Exponentially decaying beat & onset pulses (deterministic!)
    const bi = this._lastBefore(this.beats, t);
    const beatDt = bi >= 0 ? Math.max(0, t - this.beats[bi]) : 99;
    const beatPulse = bi >= 0 && t >= 0 ? Math.exp(-beatDt * 7.5) : 0;
    const beatIndex = Math.max(0, bi);
    const beatPhase = ((t - this.beatT0) / this.beatPeriod) % 1;
    const barPhase = (((t - this.beatT0) / (this.beatPeriod * 4)) % 1 + 1) % 1;

    const oi = this._lastBefore(this.onsetsT, t);
    let onsetPulse = 0;
    if (oi >= 0 && t >= 0) {
      const odt = Math.max(0, t - this.onsetsT[oi]);
      onsetPulse = (this.onsetsS[oi] || 0.5) * Math.exp(-odt * 11.0);
    }

    // Active lyric line lookup
    let line = null;
    let prevLine = null;
    let nextLine = null;
    for (let i = 0; i < this.lyrics.length; i++) {
      const L = this.lyrics[i];
      if (t >= L.start && t < L.end) {
        line = L;
        prevLine = i > 0 ? this.lyrics[i - 1] : null;
        nextLine = i + 1 < this.lyrics.length ? this.lyrics[i + 1] : null;
        break;
      }
      if (L.end <= t) prevLine = L;
      if (!nextLine && L.start > t) nextLine = L;
    }

    // Emphasis keyword slam pulse
    let emphasisPulse = 0;
    if (line && line.emphasis) {
      const dt = Math.max(0, t - line.start);
      emphasisPulse = Math.exp(-dt * 5.2);
    }

    return {
      t,
      rms,
      low,
      mid,
      high,
      beatPulse,
      beatIndex,
      beatPhase: (beatPhase + 1) % 1,
      barPhase,
      onsetPulse,
      emphasisPulse,
      line,
      prevLine,
      nextLine,
      spectrum: this.spectrumAt(t),
    };
  }
}
