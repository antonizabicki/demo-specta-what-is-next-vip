/* ============================================================================
   SPECTA™ — Interactive Engine v2
   1. Native-Retina WebGL Animated Aurora + True 1:1 Physical-Pixel 24fps Grain
   2. Lenis Smooth Scrolling + GSAP ScrollTrigger Pinned Showcase + Live Videos
   3. Hardware-Grade Retina <canvas> Before / After A/B Waveform Decks
   ============================================================================ */

(() => {
  'use strict';

  const MODULES = [
    {
      id: 'warp',
      hex: '#2E5BFF', midHex: '#4D7AFF', paleHex: '#DCE6FF',
      primary: [46, 91, 255], mid: [77, 122, 255], pale: [220, 230, 255],
    },
    {
      id: 'phase',
      hex: '#16C969', midHex: '#42E88E', paleHex: '#D8FDE8',
      primary: [22, 201, 105], mid: [66, 232, 142], pale: [216, 253, 232],
    },
    {
      id: 'gate',
      hex: '#FF5919', midHex: '#FF824A', paleHex: '#FFE4D6',
      primary: [255, 89, 25], mid: [255, 130, 74], pale: [255, 228, 214],
    },
    {
      id: 'comp',
      hex: '#FF2238', midHex: '#FF5A6A', paleHex: '#FFDCE0',
      primary: [255, 34, 56], mid: [255, 90, 106], pale: [255, 220, 224],
    },
    {
      id: 'enc',
      hex: '#F5C400', midHex: '#FFDF4D', paleHex: '#FFF6CC',
      primary: [245, 196, 0], mid: [255, 223, 77], pale: [255, 246, 204],
    },
    {
      id: 'shift',
      hex: '#9B4DFF', midHex: '#BA80FF', paleHex: '#EEE0FF',
      primary: [155, 77, 255], mid: [186, 128, 255], pale: [238, 224, 255],
    },
  ];

  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
  const lerpRGB = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];

  // ==========================================================================
  // 1. NATIVE-RETINA ANIMATED WEBGL AURORA + 24FPS PHYSICAL-PIXEL FILM GRAIN
  // ==========================================================================
  class SpectaAurora {
    constructor(canvas) {
      this.canvas = canvas;
      this.curP = [...MODULES[0].primary];
      this.curM = [...MODULES[0].mid];
      this.curL = [...MODULES[0].pale];
      this.tgtP = [...MODULES[0].primary];
      this.tgtM = [...MODULES[0].mid];
      this.tgtL = [...MODULES[0].pale];

      this.mouse = { x: 0, y: 0 };
      this.smoothMouse = { x: 0, y: 0 };
      this.startTime = performance.now();
      this.isWebGL = false;

      this.initGL();
      this.resize();
      window.addEventListener('resize', () => this.resize());
      window.addEventListener('pointermove', (e) => {
        this.mouse.x = (e.clientX / window.innerWidth - 0.5) * 2.0;
        this.mouse.y = (e.clientY / window.innerHeight - 0.5) * 2.0;
      }, { passive: true });

      this.loop();
    }

    setTargetPalette(primary, mid, pale) {
      this.tgtP = primary;
      this.tgtM = mid;
      this.tgtL = pale;
    }

    initGL() {
      const gl = this.canvas.getContext('webgl', {
        alpha: false,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: 'high-performance',
      });
      if (!gl) {
        this.ctx2d = this.canvas.getContext('2d');
        return;
      }

      const vsSrc = `
        attribute vec2 aPos;
        varying vec2 vUv;
        void main() {
          vUv = aPos * 0.5 + 0.5;
          gl_Position = vec4(aPos, 0.0, 1.0);
        }
      `;

      // High-precision animated SPECTA aurora + true 1:1 physical-pixel 24fps film grain
      const fsSrc = `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform vec2 uRes;
        uniform vec3 uPrimary;
        uniform vec3 uMid;
        uniform vec3 uPale;

        // High-quality non-repeating hash for razor-crisp cinema grain
        float hash12(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * 0.1031);
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.x + p3.y) * p3.z);
        }

        float blob(vec2 p, vec2 c, vec2 r, float ang, float w) {
          vec2 d = p - c;
          float ca = cos(ang);
          float sa = sin(ang);
          vec2 rot = vec2(d.x * ca + d.y * sa, -d.x * sa + d.y * ca) / r;
          return w * exp(-0.5 * dot(rot, rot));
        }

        vec3 mapGrad(float v) {
          vec3 c0 = vec3(6.0, 7.0, 10.0) / 255.0;
          vec3 c1 = vec3(10.0, 11.0, 15.0) / 255.0;
          vec3 c2 = uPrimary * 0.68;
          vec3 c3 = (uPrimary + uMid) * 0.44;
          vec3 c4 = (uMid + uPale) * 0.40;

          if (v < 0.28) return mix(c0, c1, smoothstep(0.0, 0.28, v));
          if (v < 0.60) return mix(c1, c2, smoothstep(0.28, 0.60, v));
          if (v < 0.86) return mix(c2, c3, smoothstep(0.60, 0.86, v));
          return mix(c3, c4, smoothstep(0.86, 1.0, v));
        }

        void main() {
          vec2 uv = vec2(vUv.x, 1.0 - vUv.y);
          float t = uTime;
          vec2 m = uMouse * 0.04;

          // Rich, unmistakably alive fluid domain warp
          vec2 wuv = uv;
          wuv.x += 0.075 * sin(uv.y * 4.2 + t * 0.55) + 0.032 * cos(uv.x * 3.1 - t * 0.38);
          wuv.y += 0.075 * cos(uv.x * 3.8 - t * 0.48) + 0.032 * sin(uv.y * 2.9 + t * 0.42);

          // 5 sweeping Lissajous-drifting elliptical clouds with breathing angles & scale
          float f = 0.0;
          f += blob(
            wuv,
            vec2(0.18 + 0.14 * sin(t * 0.36) + m.x, 0.16 + 0.11 * cos(t * 0.29) + m.y),
            vec2(0.28 + 0.03 * sin(t * 0.41), 0.16 + 0.02 * cos(t * 0.33)),
            0.52 + 0.22 * sin(t * 0.22),
            0.88
          );
          f += blob(
            wuv,
            vec2(0.82 + 0.14 * cos(t * 0.31) + m.x * 0.8, 0.22 + 0.13 * sin(t * 0.37) + m.y * 0.8),
            vec2(0.29 + 0.03 * cos(t * 0.35), 0.15 + 0.02 * sin(t * 0.28)),
            -0.44 + 0.20 * cos(t * 0.19),
            0.84
          );
          f += blob(
            wuv,
            vec2(0.84 + 0.15 * sin(t * 0.28 + 1.4) - m.x * 0.7, 0.82 + 0.12 * cos(t * 0.34) + m.y * 0.6),
            vec2(0.31, 0.17 + 0.025 * sin(t * 0.45)),
            0.40 - 0.18 * sin(t * 0.25),
            0.86
          );
          f += blob(
            wuv,
            vec2(0.16 + 0.13 * cos(t * 0.33 + 2.1) + m.x * 0.6, 0.78 + 0.13 * sin(t * 0.27) - m.y * 0.6),
            vec2(0.25, 0.16),
            -0.32 + 0.24 * cos(t * 0.21),
            0.66
          );
          f += blob(
            wuv,
            vec2(0.50 + 0.18 * sin(t * 0.24 + 0.7) - m.x * 0.4, 0.48 + 0.15 * cos(t * 0.31) - m.y * 0.4),
            vec2(0.24, 0.13),
            0.18 + 0.30 * sin(t * 0.18),
            0.38
          );

          float intensity = clamp((1.0 - exp(-f * 1.06)) * 0.94, 0.0, 1.0);
          vec3 col = mapGrad(intensity);

          // Deep velvety obsidian vignette
          vec2 vc = (uv - 0.5) * 2.0;
          float vig = 1.0 - 0.28 * clamp(dot(vc * vec2(0.76, 0.92), vc * vec2(0.76, 0.92)) - 0.28, 0.0, 1.0);
          col *= vig;

          // TRUE 1:1 native-pixel high-quality 24fps monochrome 35mm cinema grain (zero SVG tiling!)
          float grainFrame = floor(t * 24.0);
          vec2 gCoord = gl_FragCoord.xy + vec2(fract(grainFrame * 0.173) * 191.0, fract(grainFrame * 0.291) * 317.0);
          // Triangular distribution (sum of 2 uniform hashes) = authentic photographic Gaussian-like fine grain
          float g1 = hash12(gCoord);
          float g2 = hash12(gCoord + 17.31);
          float grain = (g1 + g2 - 1.0);
          // Slightly stronger in midtones/shadows, crisp and ultra-fine (~3.2% peak)
          col += vec3(grain * 0.032);

          gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
        }
      `;

      const compile = (type, src) => {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      };

      const vs = compile(gl.VERTEX_SHADER, vsSrc);
      const fs = compile(gl.FRAGMENT_SHADER, fsSrc);
      if (!vs || !fs) {
        this.ctx2d = this.canvas.getContext('2d');
        return;
      }

      const prog = gl.createProgram();
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        this.ctx2d = this.canvas.getContext('2d');
        return;
      }

      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'aPos');
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      this.gl = gl;
      this.uTime = gl.getUniformLocation(prog, 'uTime');
      this.uMouse = gl.getUniformLocation(prog, 'uMouse');
      this.uRes = gl.getUniformLocation(prog, 'uRes');
      this.uPrimary = gl.getUniformLocation(prog, 'uPrimary');
      this.uMid = gl.getUniformLocation(prog, 'uMid');
      this.uPale = gl.getUniformLocation(prog, 'uPale');
      this.isWebGL = true;
    }

    resize() {
      // Full native Retina resolution (capped at 2x DPR) so physical-pixel grain is razor sharp!
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.canvas.width = Math.max(320, Math.floor(window.innerWidth * dpr));
      this.canvas.height = Math.max(200, Math.floor(window.innerHeight * dpr));
      if (this.isWebGL) {
        this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      }
    }

    loop() {
      const t = (performance.now() - this.startTime) * 0.001;
      const ease = 0.065;
      for (let i = 0; i < 3; i++) {
        this.curP[i] = lerp(this.curP[i], this.tgtP[i], ease);
        this.curM[i] = lerp(this.curM[i], this.tgtM[i], ease);
        this.curL[i] = lerp(this.curL[i], this.tgtL[i], ease);
      }
      this.smoothMouse.x = lerp(this.smoothMouse.x, this.mouse.x, 0.045);
      this.smoothMouse.y = lerp(this.smoothMouse.y, this.mouse.y, 0.045);

      if (this.isWebGL) {
        const gl = this.gl;
        gl.uniform1f(this.uTime, t);
        gl.uniform2f(this.uMouse, this.smoothMouse.x, this.smoothMouse.y);
        gl.uniform2f(this.uRes, this.canvas.width, this.canvas.height);
        gl.uniform3f(this.uPrimary, this.curP[0] / 255, this.curP[1] / 255, this.curP[2] / 255);
        gl.uniform3f(this.uMid, this.curM[0] / 255, this.curM[1] / 255, this.curM[2] / 255);
        gl.uniform3f(this.uPale, this.curL[0] / 255, this.curL[1] / 255, this.curL[2] / 255);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      } else if (this.ctx2d) {
        const ctx = this.ctx2d;
        const w = this.canvas.width, h = this.canvas.height;
        ctx.fillStyle = '#06070a';
        ctx.fillRect(0, 0, w, h);
        const [r, g, b] = this.curP.map(Math.round);
        const spots = [
          [0.20 + Math.sin(t * 0.35) * 0.14, 0.18 + Math.cos(t * 0.28) * 0.10, 0.45],
          [0.82 + Math.cos(t * 0.30) * 0.14, 0.24 + Math.sin(t * 0.34) * 0.12, 0.42],
          [0.84 + Math.sin(t * 0.27) * 0.14, 0.82 + Math.cos(t * 0.32) * 0.10, 0.48],
          [0.16 + Math.cos(t * 0.31) * 0.12, 0.78 + Math.sin(t * 0.26) * 0.11, 0.38],
        ];
        ctx.globalCompositeOperation = 'screen';
        for (const [cx, cy, rad] of spots) {
          const gr = ctx.createRadialGradient(cx * w, cy * h, 0, cx * w, cy * h, rad * Math.max(w, h));
          gr.addColorStop(0, `rgba(${r},${g},${b},0.42)`);
          gr.addColorStop(1, 'rgba(6,7,10,0)');
          ctx.fillStyle = gr;
          ctx.fillRect(0, 0, w, h);
        }
        ctx.globalCompositeOperation = 'source-over';
      }

      requestAnimationFrame(() => this.loop());
    }
  }

  const aurora = new SpectaAurora(document.getElementById('aurora-canvas'));

  function setCssAccent(mod) {
    const root = document.documentElement.style;
    root.setProperty('--accent', mod.hex);
    root.setProperty('--accent-mid', mod.midHex);
    root.setProperty('--accent-pale', mod.paleHex);
    root.setProperty('--accent-r', String(mod.primary[0]));
    root.setProperty('--accent-g', String(mod.primary[1]));
    root.setProperty('--accent-b', String(mod.primary[2]));
  }

  // ==========================================================================
  // 2. HARDWARE-GRADE RETINA <canvas> BEFORE / AFTER A/B DECKS
  // ==========================================================================
  class SpectaHardwareDecks {
    constructor() {
      this.players = [];
      this.activePlayer = null;
      this.audioCtx = null;
      this.synthNodes = null;
      this.rafId = null;

      this.initDecks();
      window.addEventListener('resize', () => this.resizeAllCanvases());
    }

    buildAcousticPeaks(seedStart, role, group, count = 112) {
      const peaks = new Float32Array(count);
      let s = seedStart * 7919 + 104729;
      const rnd = () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };

      // Realistic multi-transient DAW clip silhouette
      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        const macro = Math.sin(u * Math.PI) * 0.55 + 0.45;
        const beat = Math.pow(Math.abs(Math.sin(u * Math.PI * 8.0)), 0.55);
        let amp = (0.16 + 0.58 * beat * macro) * (0.65 + 0.55 * rnd());

        if (role === 'after') {
          if (group === 'gate') {
            amp = (i % 14 < 3) ? clamp(amp * 1.45, 0.45, 0.96) : 0.06 + rnd() * 0.08;
          } else if (group === 'comp') {
            amp = clamp(0.42 + amp * 0.52, 0.42, 0.88);
          } else if (group === 'enc') {
            amp = Math.round(amp * 5.0) / 5.0;
          } else if (group === 'phase') {
            amp = clamp(0.32 + 0.48 * Math.sin(u * Math.PI * 3.0) * 0.5 + 0.25 * rnd(), 0.24, 0.86);
          } else if (group === 'shift') {
            amp = clamp(amp * (0.85 + 0.35 * Math.sin(u * 22.0)), 0.14, 0.96);
          }
        }
        peaks[i] = clamp(amp, 0.07, 0.96);
      }
      return peaks;
    }

    initDecks() {
      const rows = document.querySelectorAll('.ab-row');
      rows.forEach((row, idx) => {
        const toggleBtn = row.querySelector('.ab-row__toggle');
        const canvas = row.querySelector('.ab-row__canvas');
        const timeEl = row.querySelector('.ab-row__time');
        const role = row.dataset.role;
        const audioUrl = row.dataset.audio;
        const group = row.closest('.ab-deck')?.dataset.abGroup || 'warp';
        const mod = MODULES.find((m) => m.id === group) || MODULES[0];

        const audioEl = new Audio();
        audioEl.preload = 'none';
        audioEl.loop = true;

        const p = {
          row, toggleBtn, canvas, timeEl,
          ctx: canvas.getContext('2d'),
          role, audioUrl, group, mod, audioEl,
          peaks: this.buildAcousticPeaks(idx + 1, role, group, 112),
          hasRealFile: null,
          duration: 8.0,
          progress: 0,
          hoverFrac: -1,
          synthOffset: 0,
          synthStartAt: 0,
        };

        toggleBtn.addEventListener('click', () => this.toggle(p));

        canvas.addEventListener('pointermove', (e) => {
          const rect = canvas.getBoundingClientRect();
          p.hoverFrac = clamp((e.clientX - rect.left) / rect.width, 0, 1);
          this.drawWave(p);
        });
        canvas.addEventListener('pointerleave', () => {
          p.hoverFrac = -1;
          this.drawWave(p);
        });
        canvas.addEventListener('click', (e) => {
          const rect = canvas.getBoundingClientRect();
          const frac = clamp((e.clientX - rect.left) / rect.width, 0, 1);
          this.seek(p, frac);
        });

        this.players.push(p);
      });

      this.resizeAllCanvases();
    }

    resizeAllCanvases() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.players.forEach((p) => {
        const rect = p.canvas.getBoundingClientRect();
        const w = Math.max(120, Math.floor(rect.width));
        const h = Math.max(28, Math.floor(rect.height));
        p.canvas.width = w * dpr;
        p.canvas.height = h * dpr;
        p.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        p.drawW = w;
        p.drawH = h;
        this.drawWave(p);
      });
    }

    formatTime(sec) {
      const s = Math.floor(sec % 60);
      const m = Math.floor(sec / 60);
      return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }

    drawWave(p) {
      const ctx = p.ctx;
      const w = p.drawW || 200;
      const h = p.drawH || 36;
      const midY = h * 0.5;
      const padX = 2;
      const innerW = w - padX * 2;
      const n = p.peaks.length;
      const step = innerW / n;

      ctx.clearRect(0, 0, w, h);

      // Subtle 1px center zero-crossing hairline
      ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.fillRect(padX, Math.round(midY), innerW, 1);

      const isPlaying = this.activePlayer === p;
      const headX = padX + p.progress * innerW;

      const activeCol = p.role === 'after' ? p.mod.midHex : '#F2F5FC';
      const unplayedCol = p.role === 'after'
        ? `rgba(${p.mod.primary[0]}, ${p.mod.primary[1]}, ${p.mod.primary[2]}, 0.34)`
        : 'rgba(255, 255, 255, 0.22)';

      // Draw 112 razor-sharp 1px vertical acoustic needles
      for (let i = 0; i < n; i++) {
        const x = Math.round(padX + i * step) + 0.5;
        const amp = p.peaks[i];
        const barH = Math.max(2, amp * (h * 0.78));
        const passed = p.progress > 0.001 && (padX + i * step) <= headX;

        ctx.fillStyle = passed ? activeCol : unplayedCol;
        ctx.fillRect(x, midY - barH * 0.5, 1, barH);
      }

      // Hover scrub hairline
      if (p.hoverFrac >= 0) {
        const hx = Math.round(padX + p.hoverFrac * innerW) + 0.5;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.38)';
        ctx.fillRect(hx, 3, 1, h - 6);
      }

      // Razor-crisp active playhead needle
      if (p.progress > 0.001 || isPlaying) {
        const px = Math.round(headX) + 0.5;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(px, 2, 1, h - 4);
      }

      p.timeEl.textContent = this.formatTime(p.progress * p.duration);
    }

    async probeAudio(p) {
      if (p.hasRealFile !== null) return p.hasRealFile;
      try {
        const res = await fetch(p.audioUrl, { method: 'HEAD' });
        if (res.ok) {
          p.hasRealFile = true;
          p.audioEl.src = p.audioUrl;
          return true;
        }
      } catch (_) {}
      p.hasRealFile = false;
      return false;
    }

    stopSynth() {
      if (!this.synthNodes) return;
      try {
        const { ctx, master, oscs, lfo, timer } = this.synthNodes;
        if (timer) clearInterval(timer);
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.04);
        setTimeout(() => {
          oscs.forEach((o) => { try { o.stop(); } catch (_) {} });
          if (lfo) { try { lfo.stop(); } catch (_) {} }
        }, 160);
      } catch (_) {}
      this.synthNodes = null;
    }

    startSynthPreview(p) {
      this.stopSynth();
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.audioCtx) this.audioCtx = new AudioCtx();
      const ctx = this.audioCtx;
      if (ctx.state === 'suspended') ctx.resume();

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.001, ctx.currentTime);
      master.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + 0.12);

      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = p.role === 'before' ? 1350 : 2700;
      filter.Q.value = p.role === 'before' ? 1.0 : 4.0;
      filter.connect(master);
      master.connect(ctx.destination);

      let freqs = [130.81, 196.0, 246.94, 293.66];
      let waveType = 'triangle';
      let lfoRate = 0.55;
      let lfoDepth = 200;

      if (p.role === 'after') {
        switch (p.group) {
          case 'warp':  freqs = [130.81, 261.63, 392.0, 587.33]; waveType = 'sawtooth'; lfoRate = 2.4; lfoDepth = 1100; break;
          case 'phase': freqs = [196.0, 293.66, 440.0, 659.25];  waveType = 'sine';     lfoRate = 0.35; lfoDepth = 600; break;
          case 'gate':  freqs = [130.81, 196.0, 329.63, 523.25]; waveType = 'sawtooth'; lfoRate = 6.0; lfoDepth = 1500; break;
          case 'comp':  freqs = [130.81, 196.0, 246.94, 392.0];  waveType = 'sawtooth'; lfoRate = 1.2; lfoDepth = 450; break;
          case 'enc':   freqs = [146.83, 293.66, 466.16, 880.0]; waveType = 'square';   lfoRate = 9.0; lfoDepth = 1800; break;
          case 'shift': freqs = [130.81, 392.0, 523.25, 1046.5]; waveType = 'triangle'; lfoRate = 1.5; lfoDepth = 900; break;
        }
      }

      const oscs = freqs.map((f, idx) => {
        const osc = ctx.createOscillator();
        osc.type = waveType;
        osc.frequency.value = f * (p.role === 'after' ? (1 + idx * 0.002) : 1);
        const g = ctx.createGain();
        g.gain.value = (0.2 / freqs.length) * (p.role === 'after' ? 1.2 : 1.0);
        osc.connect(g);
        g.connect(filter);
        osc.start();
        return osc;
      });

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = lfoRate;
      lfoGain.gain.value = lfoDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      lfo.start();

      let timer = null;
      if (p.role === 'after' && p.group === 'gate') {
        let on = true;
        timer = setInterval(() => {
          on = !on;
          master.gain.setTargetAtTime(on ? 0.1 : 0.012, ctx.currentTime, 0.02);
        }, 210);
      }

      this.synthNodes = { ctx, master, oscs, lfo, timer };
    }

    stopAll(resetProgress = false) {
      if (this.activePlayer) {
        const prev = this.activePlayer;
        prev.row.classList.remove('is-playing');
        if (prev.hasRealFile) prev.audioEl.pause();
        this.stopSynth();
        if (resetProgress) {
          prev.progress = 0;
          prev.synthOffset = 0;
        }
        this.activePlayer = null;
        this.drawWave(prev);
      }
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    async toggle(p) {
      if (this.activePlayer === p) {
        this.stopAll(false);
        return;
      }

      let carryFrac = p.progress;
      if (this.activePlayer && this.activePlayer.group === p.group) {
        carryFrac = this.activePlayer.progress;
      }
      this.stopAll(false);

      const isReal = await this.probeAudio(p);
      this.activePlayer = p;
      p.row.classList.add('is-playing');

      if (isReal) {
        p.audioEl.addEventListener('loadedmetadata', () => {
          if (isFinite(p.audioEl.duration) && p.audioEl.duration > 0) {
            p.duration = p.audioEl.duration;
            p.audioEl.currentTime = carryFrac * p.duration;
          }
        }, { once: true });
        if (isFinite(p.audioEl.duration) && p.audioEl.duration > 0) {
          p.duration = p.audioEl.duration;
          p.audioEl.currentTime = carryFrac * p.duration;
        }
        p.audioEl.play().catch(() => {});
      } else {
        p.synthOffset = carryFrac * p.duration;
        p.synthStartAt = performance.now();
        this.startSynthPreview(p);
      }

      this.tick();
    }

    seek(p, frac) {
      p.progress = frac;
      if (p.hasRealFile && isFinite(p.audioEl.duration) && p.audioEl.duration > 0) {
        p.audioEl.currentTime = frac * p.audioEl.duration;
      } else {
        p.synthOffset = frac * p.duration;
        p.synthStartAt = performance.now();
      }
      this.drawWave(p);
    }

    tick() {
      const p = this.activePlayer;
      if (!p) return;
      let frac = 0;
      if (p.hasRealFile && isFinite(p.audioEl.duration) && p.audioEl.duration > 0) {
        p.duration = p.audioEl.duration;
        frac = (p.audioEl.currentTime % p.duration) / p.duration;
      } else {
        const elapsed = (performance.now() - p.synthStartAt) * 0.001;
        frac = ((p.synthOffset + elapsed) % p.duration) / p.duration;
      }
      p.progress = frac;
      this.drawWave(p);
      this.rafId = requestAnimationFrame(() => this.tick());
    }
  }

  const decks = new SpectaHardwareDecks();

  // ==========================================================================
  // 3. LENIS SMOOTH SCROLL + GSAP PINNED SHOWCASE + LIVE VIDEO ORCHESTRATION
  // ==========================================================================
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';

  let lenis = null;
  if (hasLenis) {
    lenis = new window.Lenis({
      duration: 1.22,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.4,
    });
  }

  if (hasGSAP) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    if (lenis) {
      lenis.on('scroll', window.ScrollTrigger.update);
      window.gsap.ticker.add((time) => lenis.raf(time * 1000));
      window.gsap.ticker.lagSmoothing(0);
    }
  } else if (lenis) {
    const raf = (time) => { lenis.raf(time); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }

  document.querySelectorAll('[data-scroll-to]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const target = el.getAttribute('data-scroll-to');
      if (!target) return;
      e.preventDefault();
      if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.3 });
      else document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  const tabBtns = Array.from(document.querySelectorAll('.tab-strip__btn'));
  const stageVideos = Array.from(document.querySelectorAll('.stage-video'));
  const modPanels = Array.from(document.querySelectorAll('.mod-panel'));
  const progressBar = document.getElementById('showcase-progress');
  const stageChassis = document.getElementById('stage-chassis');

  let currentModuleIdx = 0;

  function syncActiveVideo(idx) {
    stageVideos.forEach((vid, i) => {
      const active = i === idx;
      vid.classList.toggle('is-active', active);
      if (active) {
        if (vid.paused) vid.play().catch(() => {});
      } else {
        if (!vid.paused) vid.pause();
      }
    });
  }

  function activateModule(idx, updateColors = true) {
    idx = clamp(idx, 0, MODULES.length - 1);
    const changed = idx !== currentModuleIdx;
    if (changed) {
      decks.stopAll(false);
      currentModuleIdx = idx;
    }

    tabBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    modPanels.forEach((p, i) => p.classList.toggle('is-active', i === idx));
    syncActiveVideo(idx);

    if (changed) {
      // Ensure newly revealed deck canvases are freshly sized & crisp
      requestAnimationFrame(() => decks.resizeAllCanvases());
    }

    const mod = MODULES[idx];
    setCssAccent(mod);
    if (updateColors) {
      aurora.setTargetPalette(mod.primary, mod.mid, mod.pale);
    }
  }

  function updateShowcaseByProgress(progress) {
    progress = clamp(progress, 0, 1);
    if (progressBar) {
      progressBar.style.width = `${(progress * 100).toFixed(2)}%`;
    }

    const total = MODULES.length;
    const activeIdx = Math.min(total - 1, Math.floor(progress * total));
    activateModule(activeIdx, false);

    // Smooth continuous aurora color morph across all 6 modules
    const scaled = progress * (total - 1);
    const i0 = Math.floor(scaled);
    const i1 = Math.min(total - 1, i0 + 1);
    const frac = scaled - i0;
    const smoothFrac = frac * frac * (3 - 2 * frac);

    const m0 = MODULES[i0];
    const m1 = MODULES[i1];
    aurora.setTargetPalette(
      lerpRGB(m0.primary, m1.primary, smoothFrac),
      lerpRGB(m0.mid, m1.mid, smoothFrac),
      lerpRGB(m0.pale, m1.pale, smoothFrac)
    );

    if (stageChassis) {
      const localPhase = (progress * total) % 1;
      const tiltY = (localPhase - 0.5) * -2.6;
      const tiltX = Math.sin(localPhase * Math.PI) * 1.1;
      stageChassis.style.transform = `perspective(1400px) rotateY(${tiltY.toFixed(2)}deg) rotateX(${tiltX.toFixed(2)}deg)`;
    }
  }

  let showcaseTrigger = null;

  function setupScrollAnimations() {
    if (!hasGSAP) return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    gsap.from('.hero__eyebrow, .hero__title, .hero__subtitle, .hero__actions', {
      y: 22,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    gsap.fromTo('#hero-chassis',
      { rotateX: 8, y: 18, scale: 0.96 },
      {
        rotateX: 0, y: 0, scale: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: '#hero',
          start: 'top top',
          end: 'bottom 55%',
          scrub: 0.4,
        },
      }
    );

    const mm = gsap.matchMedia();
    mm.add('(min-width: 981px)', () => {
      showcaseTrigger = ScrollTrigger.create({
        trigger: '#showcase-pin',
        pin: '#showcase-viewport',
        start: 'top top',
        end: '+=520%',
        scrub: 0.35,
        anticipatePin: 1,
        onUpdate: (self) => updateShowcaseByProgress(self.progress),
        onLeaveBack: () => {
          aurora.setTargetPalette(MODULES[0].primary, MODULES[0].mid, MODULES[0].pale);
          setCssAccent(MODULES[0]);
        },
        onLeave: () => {
          aurora.setTargetPalette(MODULES[0].primary, MODULES[0].mid, MODULES[0].pale);
          setCssAccent(MODULES[0]);
        },
      });
      return () => {
        if (showcaseTrigger) {
          showcaseTrigger.kill();
          showcaseTrigger = null;
        }
      };
    });

    mm.add('(max-width: 980px)', () => {
      activateModule(0, true);
    });

    document.querySelectorAll('.reveal').forEach((el) => {
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 86%',
          once: true,
        },
      });
    });

    ScrollTrigger.create({
      trigger: '#workflow',
      start: 'top 65%',
      onEnter: () => {
        aurora.setTargetPalette(MODULES[0].primary, MODULES[0].mid, MODULES[0].pale);
        setCssAccent(MODULES[0]);
      },
      onLeaveBack: () => {
        const last = MODULES[MODULES.length - 1];
        aurora.setTargetPalette(last.primary, last.mid, last.pale);
        setCssAccent(last);
      },
    });
  }

  function jumpToModule(idx) {
    if (showcaseTrigger && window.innerWidth >= 981) {
      const span = showcaseTrigger.end - showcaseTrigger.start;
      const targetY = showcaseTrigger.start + ((idx + 0.5) / MODULES.length) * span;
      if (lenis) lenis.scrollTo(targetY, { duration: 1.25 });
      else window.scrollTo({ top: targetY, behavior: 'smooth' });
    } else {
      activateModule(idx, true);
      if (progressBar) progressBar.style.width = `${((idx + 1) / MODULES.length) * 100}%`;
      const el = document.getElementById('showcase-pin');
      if (el) {
        if (lenis) lenis.scrollTo(el, { duration: 1.1 });
        else el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  }

  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => jumpToModule(Number(btn.dataset.moduleTab)));
  });

  document.querySelectorAll('[data-jump-module]').forEach((btn) => {
    btn.addEventListener('click', () => jumpToModule(Number(btn.dataset.jumpModule)));
  });

  // Subtle Hero Frame Mouse Tilt
  const heroBezel = document.querySelector('#hero-chassis .vst-unit__bezel');
  const heroSection = document.getElementById('hero');
  if (heroBezel && heroSection && hasGSAP) {
    const qRotX = window.gsap.quickTo(heroBezel, 'rotateX', { duration: 0.65, ease: 'power3.out' });
    const qRotY = window.gsap.quickTo(heroBezel, 'rotateY', { duration: 0.65, ease: 'power3.out' });
    heroSection.addEventListener('pointermove', (e) => {
      if (window.innerWidth < 981) return;
      qRotX((e.clientY / window.innerHeight - 0.5) * -3.8);
      qRotY((e.clientX / window.innerWidth - 0.5) * 4.4);
    }, { passive: true });
    heroSection.addEventListener('pointerleave', () => {
      qRotX(0);
      qRotY(0);
    }, { passive: true });
  }

  setupScrollAnimations();
  syncActiveVideo(0);
})();
