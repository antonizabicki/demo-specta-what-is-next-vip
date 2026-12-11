/* ============================================================================
   SPECTA™ — Interactive Engine v4
   1. Native-Retina WebGL Animated Aurora + 24fps Cinema Film Grain (Mobile-tuned)
   2. Unified Dual-Stream Synced SPECTA / BYPASSED Player
   3. Native CSS Sticky Apple Scroll (zero jump!) + Clickable Live VST Plugin Tabs
   ============================================================================ */

(() => {
  'use strict';

  // Exact pixel-measured pill coordinates across ALL 7 unified uncut 1440x850 videos
  const PILL_RECTS = [
    { l: 14.10, t: 2.35, w: 10.35, h: 7.41 },
    { l: 25.07, t: 2.35, w: 10.35, h: 7.41 },
    { l: 36.04, t: 2.35, w: 10.28, h: 7.41 },
    { l: 47.01, t: 2.35, w: 10.28, h: 7.41 },
    { l: 57.92, t: 2.35, w: 10.35, h: 7.41 },
    { l: 68.89, t: 2.35, w: 10.35, h: 7.41 },
  ];

  const REAL_AUDIO_DATA = {"peaks":{"warp":{"dry":[0.197,0.302,0.177,0.554,0.938,0.944,0.926,0.948,0.945,0.907,0.891,0.851,0.868,0.872,0.949,0.944,0.954,0.955,0.956,0.96,0.952,0.98,0.98,0.98,0.98,0.98,0.872,0.292,0.222,0.542,0.979,0.956,0.964,0.953,0.954,0.935,0.953,0.96,0.936,0.953,0.95,0.962,0.965,0.972,0.963,0.963,0.975,0.97,0.961,0.975,0.952,0.938,0.8,0.216,0.241,0.487,0.954,0.928,0.929,0.922,0.892,0.907,0.927,0.899,0.904,0.922,0.903,0.91,0.915,0.929,0.934,0.909,0.914,0.912,0.908,0.899,0.904,0.891,0.802,0.182,0.291,0.504,0.972,0.952,0.941,0.957,0.908,0.947,0.95,0.944,0.923,0.939,0.938,0.975,0.965,0.962,0.974,0.949,0.967,0.932,0.965,0.954,0.961,0.932],"wet":[0.142,0.175,0.167,0.567,0.914,0.933,0.888,0.931,0.926,0.879,0.811,0.866,0.846,0.855,0.938,0.951,0.944,0.978,0.938,0.947,0.947,0.98,0.98,0.939,0.979,0.97,0.88,0.202,0.169,0.522,0.956,0.931,0.976,0.926,0.943,0.907,0.945,0.921,0.94,0.949,0.945,0.919,0.978,0.962,0.969,0.968,0.958,0.929,0.938,0.974,0.909,0.931,0.763,0.155,0.149,0.489,0.95,0.915,0.899,0.918,0.874,0.874,0.925,0.901,0.877,0.927,0.9,0.92,0.894,0.936,0.902,0.885,0.883,0.843,0.909,0.868,0.859,0.901,0.793,0.173,0.178,0.483,0.957,0.969,0.933,0.944,0.892,0.927,0.864,0.923,0.896,0.9,0.915,0.957,0.932,0.958,0.909,0.939,0.944,0.918,0.896,0.938,0.91,0.916]},"phase":{"dry":[0.911,0.9,0.924,0.746,0.94,0.942,0.921,0.917,0.778,0.951,0.939,0.93,0.96,0.955,0.906,0.926,0.785,0.949,0.947,0.906,0.967,0.805,0.947,0.929,0.954,0.98,0.921,0.887,0.871,0.651,0.913,0.937,0.882,0.928,0.676,0.909,0.921,0.961,0.952,0.784,0.97,0.876,0.966,0.962,0.898,0.957,0.867,0.978,0.974,0.914,0.952,0.837,0.916,0.845,0.907,0.766,0.952,0.929,0.898,0.925,0.769,0.957,0.947,0.932,0.939,0.954,0.895,0.94,0.821,0.941,0.95,0.916,0.957,0.808,0.943,0.971,0.931,0.965,0.909,0.857,0.882,0.687,0.946,0.926,0.907,0.949,0.747,0.959,0.948,0.954,0.962,0.826,0.948,0.933,0.969,0.938,0.82,0.929,0.849,0.96,0.952,0.879,0.962,0.876],"wet":[0.778,0.662,0.555,0.475,0.723,0.665,0.603,0.562,0.535,0.791,0.59,0.694,0.757,0.929,0.767,0.868,0.673,0.77,0.956,0.728,0.759,0.698,0.716,0.926,0.79,0.708,0.664,0.585,0.71,0.694,0.712,0.882,0.688,0.684,0.462,0.785,0.855,0.816,0.851,0.592,0.773,0.769,0.814,0.753,0.749,0.843,0.746,0.765,0.843,0.754,0.791,0.868,0.733,0.57,0.778,0.704,0.98,0.955,0.739,0.647,0.572,0.838,0.912,0.784,0.751,0.873,0.624,0.8,0.737,0.772,0.98,0.843,0.879,0.869,0.809,0.947,0.809,0.796,0.679,0.603,0.633,0.631,0.708,0.721,0.663,0.677,0.509,0.626,0.739,0.636,0.66,0.533,0.67,0.654,0.696,0.684,0.603,0.736,0.604,0.697,0.634,0.596,0.708,0.566]},"gate":{"dry":[0.689,0.663,0.645,0.635,0.647,0.781,0.645,0.929,0.929,0.68,0.85,0.898,0.821,0.827,0.831,0.84,0.84,0.837,0.802,0.626,0.98,0.899,0.655,0.889,0.921,0.816,0.832,0.699,0.641,0.67,0.846,0.85,0.851,0.851,0.86,0.863,0.28,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.708,0.636,0.623,0.634,0.647,0.852,0.656,0.886,0.812,0.678,0.858,0.891,0.821,0.839,0.84,0.836,0.843,0.831,0.8,0.594,0.914,0.807,0.671,0.907,0.921,0.815,0.814,0.683,0.65,0.674,0.832,0.844,0.868,0.856,0.847,0.868,0.837,0.813,0.808,0.791,0.787,0.791,0.802,0.81,0.794,0.768,0.78,0.809,0.804,0.57,0.511,0.493],"wet":[0.743,0.679,0.669,0.673,0.681,0.857,0.677,0.95,0.928,0.722,0.931,0.98,0.888,0.899,0.882,0.889,0.899,0.896,0.837,0.661,0.98,0.89,0.693,0.937,0.965,0.862,0.885,0.732,0.675,0.705,0.898,0.903,0.917,0.917,0.929,0.924,0.292,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.05,0.756,0.678,0.671,0.671,0.685,0.864,0.677,0.959,0.91,0.721,0.938,0.98,0.881,0.896,0.883,0.893,0.898,0.894,0.846,0.67,0.98,0.875,0.692,0.938,0.962,0.86,0.877,0.715,0.672,0.715,0.897,0.907,0.917,0.916,0.926,0.931,0.91,0.86,0.852,0.839,0.847,0.843,0.847,0.85,0.833,0.809,0.825,0.846,0.843,0.632,0.568,0.541]},"comp":{"dry":[0.916,0.879,0.839,0.82,0.82,0.825,0.781,0.713,0.913,0.895,0.816,0.847,0.831,0.975,0.87,0.804,0.801,0.807,0.802,0.793,0.614,0.91,0.866,0.789,0.79,0.691,0.961,0.849,0.809,0.794,0.825,0.787,0.757,0.737,0.922,0.892,0.808,0.84,0.776,0.974,0.858,0.832,0.811,0.801,0.98,0.816,0.592,0.918,0.868,0.798,0.812,0.66,0.973,0.866,0.818,0.804,0.844,0.829,0.788,0.726,0.933,0.874,0.814,0.846,0.796,0.98,0.834,0.808,0.807,0.824,0.837,0.791,0.584,0.928,0.845,0.78,0.791,0.691,0.977,0.833,0.797,0.795,0.826,0.791,0.755,0.715,0.944,0.873,0.824,0.855,0.792,0.98,0.844,0.838,0.804,0.805,0.98,0.78,0.57,0.934,0.862,0.791,0.818,0.669],"wet":[0.889,0.918,0.941,0.955,0.948,0.953,0.881,0.932,0.913,0.911,0.98,0.928,0.934,0.969,0.906,0.91,0.953,0.918,0.946,0.863,0.87,0.909,0.87,0.98,0.903,0.796,0.94,0.893,0.915,0.942,0.945,0.935,0.859,0.95,0.918,0.903,0.98,0.945,0.904,0.957,0.907,0.926,0.973,0.92,0.979,0.874,0.862,0.913,0.884,0.98,0.924,0.758,0.947,0.926,0.921,0.979,0.95,0.959,0.906,0.919,0.922,0.906,0.98,0.939,0.891,0.968,0.895,0.927,0.978,0.931,0.959,0.891,0.84,0.916,0.85,0.98,0.914,0.78,0.955,0.899,0.906,0.97,0.934,0.935,0.88,0.927,0.931,0.912,0.98,0.939,0.898,0.964,0.899,0.933,0.977,0.907,0.98,0.872,0.825,0.912,0.867,0.98,0.937,0.758]},"enc":{"dry":[0.893,0.973,0.217,0.81,0.98,0.891,0.866,0.902,0.9,0.946,0.929,0.904,0.923,0.938,0.941,0.955,0.804,0.05,0.05,0.614,0.945,0.872,0.91,0.961,0.92,0.922,0.943,0.906,0.167,0.774,0.937,0.872,0.933,0.948,0.835,0.772,0.98,0.941,0.965,0.948,0.942,0.94,0.823,0.05,0.05,0.667,0.98,0.921,0.842,0.961,0.938,0.842,0.946,0.957,0.094,0.819,0.943,0.862,0.882,0.936,0.91,0.935,0.94,0.929,0.94,0.942,0.957,0.941,0.769,0.05,0.05,0.687,0.963,0.885,0.855,0.957,0.911,0.927,0.933,0.896,0.076,0.838,0.939,0.849,0.895,0.977,0.805,0.777,0.969,0.943,0.932,0.98,0.975,0.962,0.802,0.05,0.05,0.736,0.966,0.895,0.863,0.98,0.908,0.857],"wet":[0.898,0.977,0.224,0.822,0.98,0.896,0.87,0.905,0.907,0.955,0.936,0.907,0.933,0.942,0.948,0.966,0.819,0.05,0.05,0.624,0.961,0.874,0.907,0.971,0.929,0.938,0.957,0.913,0.171,0.778,0.949,0.873,0.934,0.965,0.836,0.796,0.98,0.951,0.976,0.959,0.945,0.941,0.825,0.05,0.05,0.667,0.98,0.917,0.85,0.967,0.939,0.85,0.945,0.959,0.085,0.827,0.946,0.858,0.887,0.947,0.92,0.93,0.94,0.935,0.944,0.953,0.964,0.947,0.771,0.05,0.05,0.69,0.967,0.882,0.866,0.965,0.911,0.942,0.946,0.892,0.071,0.852,0.952,0.856,0.899,0.98,0.819,0.801,0.976,0.951,0.937,0.98,0.974,0.968,0.805,0.05,0.05,0.746,0.969,0.894,0.857,0.979,0.915,0.861]},"shift":{"dry":[0.874,0.929,0.908,0.904,0.888,0.884,0.869,0.857,0.847,0.836,0.83,0.833,0.832,0.83,0.829,0.826,0.828,0.825,0.822,0.821,0.822,0.832,0.834,0.839,0.841,0.837,0.98,0.978,0.955,0.946,0.931,0.912,0.897,0.881,0.865,0.86,0.841,0.861,0.844,0.837,0.849,0.849,0.825,0.836,0.815,0.822,0.82,0.831,0.812,0.828,0.814,0.802,0.871,0.849,0.838,0.829,0.823,0.823,0.817,0.809,0.792,0.775,0.769,0.77,0.771,0.779,0.77,0.769,0.765,0.771,0.777,0.766,0.77,0.769,0.792,0.777,0.774,0.76,0.962,0.915,0.888,0.891,0.872,0.854,0.843,0.839,0.821,0.815,0.804,0.802,0.798,0.778,0.761,0.768,0.769,0.775,0.787,0.794,0.783,0.794,0.799,0.809,0.811,0.81],"wet":[0.873,0.971,0.957,0.938,0.927,0.921,0.911,0.899,0.886,0.877,0.867,0.875,0.868,0.876,0.856,0.856,0.867,0.85,0.864,0.858,0.869,0.87,0.86,0.863,0.857,0.852,0.98,0.97,0.951,0.951,0.934,0.915,0.909,0.888,0.877,0.858,0.856,0.858,0.849,0.855,0.859,0.852,0.835,0.843,0.827,0.839,0.844,0.85,0.842,0.823,0.834,0.829,0.872,0.876,0.862,0.857,0.841,0.83,0.844,0.821,0.804,0.806,0.782,0.792,0.809,0.802,0.791,0.798,0.797,0.808,0.804,0.795,0.794,0.78,0.808,0.797,0.795,0.789,0.98,0.936,0.934,0.918,0.93,0.884,0.886,0.872,0.86,0.839,0.841,0.831,0.833,0.804,0.781,0.805,0.809,0.802,0.818,0.813,0.809,0.819,0.824,0.824,0.839,0.853]}},"durations":{"warp":15.125,"phase":28.656,"gate":14.237,"comp":11.05,"enc":15.02,"shift":15.491}};


  const MODULES = [
    {
      id: 'warp', rects: PILL_RECTS,
      hex: '#2E5BFF', midHex: '#4D7AFF', paleHex: '#DCE6FF',
      primary: [46, 91, 255], mid: [77, 122, 255], pale: [220, 230, 255],
    },
    {
      id: 'phase', rects: PILL_RECTS,
      hex: '#16C969', midHex: '#42E88E', paleHex: '#D8FDE8',
      primary: [22, 201, 105], mid: [66, 232, 142], pale: [216, 253, 232],
    },
    {
      id: 'gate', rects: PILL_RECTS,
      hex: '#FF5919', midHex: '#FF824A', paleHex: '#FFE4D6',
      primary: [255, 89, 25], mid: [255, 130, 74], pale: [255, 228, 214],
    },
    {
      id: 'comp', rects: PILL_RECTS,
      hex: '#FF2238', midHex: '#FF5A6A', paleHex: '#FFDCE0',
      primary: [255, 34, 56], mid: [255, 90, 106], pale: [255, 220, 224],
    },
    {
      id: 'enc', rects: PILL_RECTS,
      hex: '#F5C400', midHex: '#FFDF4D', paleHex: '#FFF6CC',
      primary: [245, 196, 0], mid: [255, 223, 77], pale: [255, 246, 204],
    },
    {
      id: 'shift', rects: PILL_RECTS,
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
        if (e.pointerType === 'touch') return;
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

      const fsSrc = `
        precision highp float;
        varying vec2 vUv;
        uniform float uTime;
        uniform vec2 uMouse;
        uniform vec3 uPrimary;
        uniform vec3 uMid;
        uniform vec3 uPale;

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

          vec2 wuv = uv;
          wuv.x += 0.075 * sin(uv.y * 4.2 + t * 0.55) + 0.032 * cos(uv.x * 3.1 - t * 0.38);
          wuv.y += 0.075 * cos(uv.x * 3.8 - t * 0.48) + 0.032 * sin(uv.y * 2.9 + t * 0.42);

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

          vec2 vc = (uv - 0.5) * 2.0;
          float vig = 1.0 - 0.28 * clamp(dot(vc * vec2(0.76, 0.92), vc * vec2(0.76, 0.92)) - 0.28, 0.0, 1.0);
          col *= vig;

          float grainFrame = floor(t * 24.0);
          vec2 gCoord = gl_FragCoord.xy + vec2(fract(grainFrame * 0.173) * 191.0, fract(grainFrame * 0.291) * 317.0);
          float g1 = hash12(gCoord);
          float g2 = hash12(gCoord + 17.31);
          float grain = (g1 + g2 - 1.0);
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
      this.uPrimary = gl.getUniformLocation(prog, 'uPrimary');
      this.uMid = gl.getUniformLocation(prog, 'uMid');
      this.uPale = gl.getUniformLocation(prog, 'uPale');
      this.isWebGL = true;
    }

    resize() {
      // Smooth battery-friendly DPR cap on phones, crisp 2x Retina on desktop
      const maxDpr = window.innerWidth <= 768 ? 1.5 : 2.0;
      const dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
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
  // 2. UNIFIED DUAL-STREAM SYNCED SPECTA / BYPASSED PLAYER
  // ==========================================================================
  class SpectaDualSyncPlayers {
    constructor() {
      this.players = [];
      this.active = null;
      this.audioCtx = null;
      this.synthRig = null;
      this.rafId = null;

      this.initPlayers();
      window.addEventListener('resize', () => this.resizeAll());
    }

    buildPeaks(seedStart, mode, modId, count = 104) {
      const peaks = new Float32Array(count);
      let s = seedStart * 7919 + 104729;
      const rnd = () => {
        s = (s * 16807) % 2147483647;
        return (s - 1) / 2147483646;
      };
      for (let i = 0; i < count; i++) {
        const u = i / (count - 1);
        const macro = Math.sin(u * Math.PI) * 0.52 + 0.48;
        const beat = Math.pow(Math.abs(Math.sin(u * Math.PI * 8.0)), 0.55);
        let amp = (0.16 + 0.56 * beat * macro) * (0.68 + 0.52 * rnd());

        if (mode === 'wet') {
          if (modId === 'gate') amp = (i % 13 < 3) ? clamp(amp * 1.45, 0.45, 0.96) : 0.06 + rnd() * 0.08;
          else if (modId === 'comp') amp = clamp(0.42 + amp * 0.5, 0.42, 0.88);
          else if (modId === 'enc') amp = Math.round(amp * 5.0) / 5.0;
          else if (modId === 'phase') amp = clamp(0.32 + 0.46 * Math.sin(u * Math.PI * 3.0) * 0.5 + 0.24 * rnd(), 0.24, 0.86);
          else if (modId === 'shift') amp = clamp(amp * (0.85 + 0.34 * Math.sin(u * 22.0)), 0.14, 0.96);
        }
        peaks[i] = clamp(amp, 0.07, 0.95);
      }
      return peaks;
    }

    initPlayers() {
      document.querySelectorAll('.ab-player').forEach((el, idx) => {
        const modId = el.dataset.module || 'warp';
        const mod = MODULES.find((m) => m.id === modId) || MODULES[0];
        const playBtn = el.querySelector('.ab-player__play');
        const wetBtn = el.querySelector('.ab-switch__btn[data-mode="wet"]');
        const dryBtn = el.querySelector('.ab-switch__btn[data-mode="dry"]');
        const canvas = el.querySelector('.ab-player__wave');
        const timeEl = el.querySelector('.ab-player__time');

        const dryAudio = new Audio();
        const wetAudio = new Audio();
        dryAudio.preload = 'metadata';
        wetAudio.preload = 'metadata';
        dryAudio.loop = true;
        wetAudio.loop = true;
        dryAudio.src = el.dataset.audioDry;
        wetAudio.src = el.dataset.audioWet;

        const realInfo = REAL_AUDIO_DATA.peaks[modId];
        const realDur = REAL_AUDIO_DATA.durations[modId] || 12.0;

        const p = {
          el, modId, mod, playBtn, wetBtn, dryBtn, canvas, timeEl,
          ctx: canvas.getContext('2d'),
          dryUrl: el.dataset.audioDry,
          wetUrl: el.dataset.audioWet,
          dryAudio, wetAudio,
          dryPeaks: realInfo ? Float32Array.from(realInfo.dry) : this.buildPeaks(idx * 2 + 1, 'dry', modId),
          wetPeaks: realInfo ? Float32Array.from(realInfo.wet) : this.buildPeaks(idx * 2 + 1, 'wet', modId),
          mode: 'wet', // SPECTA first & default
          hasRealFiles: true,
          duration: realDur,
          progress: 0,
          hoverFrac: -1,
          synthOffset: 0,
          synthStartAt: 0,
        };

        const onMeta = () => {
          if (isFinite(wetAudio.duration) && wetAudio.duration > 0) {
            p.duration = wetAudio.duration;
            this.drawWave(p);
          }
        };
        wetAudio.addEventListener('loadedmetadata', onMeta);
        dryAudio.addEventListener('error', () => { p.hasRealFiles = false; });
        wetAudio.addEventListener('error', () => { p.hasRealFiles = false; });

        playBtn.addEventListener('click', () => this.togglePlay(p));
        wetBtn.addEventListener('click', () => this.setMode(p, 'wet'));
        dryBtn.addEventListener('click', () => this.setMode(p, 'dry'));

        canvas.addEventListener('pointermove', (e) => {
          if (e.pointerType === 'touch') return;
          const r = canvas.getBoundingClientRect();
          p.hoverFrac = clamp((e.clientX - r.left) / r.width, 0, 1);
          this.drawWave(p);
        });
        canvas.addEventListener('pointerleave', () => {
          p.hoverFrac = -1;
          this.drawWave(p);
        });
        canvas.addEventListener('click', (e) => {
          const r = canvas.getBoundingClientRect();
          const frac = clamp((e.clientX - r.left) / r.width, 0, 1);
          this.seek(p, frac);
        });

        this.players.push(p);
      });

      this.resizeAll();
    }

    resizeAll() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      this.players.forEach((p) => {
        const r = p.canvas.getBoundingClientRect();
        if (r.width < 10) return; // hidden on mobile inactive panel
        const w = Math.floor(r.width);
        const h = Math.max(36, Math.floor(r.height));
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
      const w = p.drawW || 260;
      const h = p.drawH || 44;
      const midY = h * 0.5;
      const padX = 12;
      const innerW = w - padX * 2;
      const peaks = p.mode === 'wet' ? p.wetPeaks : p.dryPeaks;
      const n = peaks.length;
      const step = innerW / n;

      ctx.clearRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
      ctx.fillRect(padX, Math.round(midY), innerW, 1);

      const isPlaying = this.active === p;
      const headX = padX + p.progress * innerW;

      const activeCol = p.mode === 'wet' ? p.mod.midHex : '#F2F5FC';
      const idleCol = p.mode === 'wet'
        ? `rgba(${p.mod.primary[0]}, ${p.mod.primary[1]}, ${p.mod.primary[2]}, 0.38)`
        : 'rgba(255, 255, 255, 0.24)';

      for (let i = 0; i < n; i++) {
        const x = Math.round(padX + i * step) + 0.5;
        const barH = Math.max(3, peaks[i] * (h * 0.72));
        const passed = p.progress > 0.001 && (padX + i * step) <= headX;
        ctx.fillStyle = passed ? activeCol : idleCol;
        ctx.fillRect(x, midY - barH * 0.5, 1.5, barH);
      }

      if (p.hoverFrac >= 0) {
        const hx = Math.round(padX + p.hoverFrac * innerW) + 0.5;
        ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
        ctx.fillRect(hx, 6, 1, h - 12);
      }

      if (p.progress > 0.001 || isPlaying) {
        const px = Math.round(headX) + 0.5;
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(px, 5, 1.5, h - 10);
      }

      p.timeEl.textContent = this.formatTime(p.progress * p.duration);
    }

    async probeRealFiles(p) {
      return p.hasRealFiles;
    }

    applyLiveMute(p) {
      const isWet = p.mode === 'wet';
      if (p.hasRealFiles) {
        // Align incoming stream to currently playing stream BEFORE unmuting for glitch-free A/B switch
        const outgoing = isWet ? p.dryAudio : p.wetAudio;
        const incoming = isWet ? p.wetAudio : p.dryAudio;
        if (Math.abs(incoming.currentTime - outgoing.currentTime) > 0.025) {
          try { incoming.currentTime = outgoing.currentTime; } catch (_) {}
        }
        p.dryAudio.muted = isWet;
        p.wetAudio.muted = !isWet;
      }
      if (this.synthRig && this.active === p) {
        const { ctx, dryGain, wetGain } = this.synthRig;
        const now = ctx.currentTime;
        dryGain.gain.cancelScheduledValues(now);
        wetGain.gain.cancelScheduledValues(now);
        dryGain.gain.setTargetAtTime(isWet ? 0.0001 : 0.09, now, 0.012);
        wetGain.gain.setTargetAtTime(isWet ? 0.10 : 0.0001, now, 0.012);
      }
    }

    setMode(p, mode) {
      p.mode = mode;
      p.wetBtn.classList.toggle('is-active', mode === 'wet');
      p.dryBtn.classList.toggle('is-active', mode === 'dry');
      if (this.active === p) {
        this.applyLiveMute(p);
      }
      this.drawWave(p);
    }

    stopSynth() {
      if (!this.synthRig) return;
      try {
        const { ctx, dryGain, wetGain, oscs, lfos, timer } = this.synthRig;
        if (timer) clearInterval(timer);
        const now = ctx.currentTime;
        dryGain.gain.setTargetAtTime(0.0001, now, 0.03);
        wetGain.gain.setTargetAtTime(0.0001, now, 0.03);
        setTimeout(() => {
          oscs.forEach((o) => { try { o.stop(); } catch (_) {} });
          lfos.forEach((o) => { try { o.stop(); } catch (_) {} });
        }, 140);
      } catch (_) {}
      this.synthRig = null;
    }

    startDualSynth(p) {
      this.stopSynth();
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      if (!this.audioCtx) this.audioCtx = new AudioCtx();
      const ctx = this.audioCtx;
      if (ctx.state === 'suspended') ctx.resume();

      const oscs = [];
      const lfos = [];

      const dryGain = ctx.createGain();
      dryGain.gain.value = p.mode === 'dry' ? 0.09 : 0.0001;
      const dryFilter = ctx.createBiquadFilter();
      dryFilter.type = 'lowpass';
      dryFilter.frequency.value = 1350;
      dryFilter.connect(dryGain);
      dryGain.connect(ctx.destination);

      [130.81, 196.0, 246.94, 293.66].forEach((f) => {
        const o = ctx.createOscillator();
        o.type = 'triangle';
        o.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = 0.055;
        o.connect(g);
        g.connect(dryFilter);
        o.start();
        oscs.push(o);
      });

      const wetGain = ctx.createGain();
      wetGain.gain.value = p.mode === 'wet' ? 0.10 : 0.0001;
      const wetGateGain = ctx.createGain();
      wetGateGain.gain.value = 1.0;

      const wetFilter = ctx.createBiquadFilter();
      wetFilter.type = 'lowpass';
      wetFilter.frequency.value = 2600;
      wetFilter.Q.value = 4.0;
      wetFilter.connect(wetGateGain);
      wetGateGain.connect(wetGain);
      wetGain.connect(ctx.destination);

      let freqs = [130.81, 261.63, 392.0, 587.33];
      let waveType = 'sawtooth';
      let lfoRate = 2.4;
      let lfoDepth = 1100;

      switch (p.modId) {
        case 'phase': freqs = [196.0, 293.66, 440.0, 659.25];  waveType = 'sine';     lfoRate = 0.35; lfoDepth = 600; break;
        case 'gate':  freqs = [130.81, 196.0, 329.63, 523.25]; waveType = 'sawtooth'; lfoRate = 6.0;  lfoDepth = 1500; break;
        case 'comp':  freqs = [130.81, 196.0, 246.94, 392.0];  waveType = 'sawtooth'; lfoRate = 1.2;  lfoDepth = 480; break;
        case 'enc':   freqs = [146.83, 293.66, 466.16, 880.0]; waveType = 'square';   lfoRate = 9.0;  lfoDepth = 1800; break;
        case 'shift': freqs = [130.81, 392.0, 523.25, 1046.5]; waveType = 'triangle'; lfoRate = 1.5;  lfoDepth = 920; break;
      }

      freqs.forEach((f, idx) => {
        const o = ctx.createOscillator();
        o.type = waveType;
        o.frequency.value = f * (1 + idx * 0.002);
        const g = ctx.createGain();
        g.gain.value = 0.06;
        o.connect(g);
        g.connect(wetFilter);
        o.start();
        oscs.push(o);
      });

      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      lfo.frequency.value = lfoRate;
      lfoGain.gain.value = lfoDepth;
      lfo.connect(lfoGain);
      lfoGain.connect(wetFilter.frequency);
      lfo.start();
      lfos.push(lfo);

      let timer = null;
      if (p.modId === 'gate') {
        let on = true;
        timer = setInterval(() => {
          on = !on;
          wetGateGain.gain.setTargetAtTime(on ? 1.0 : 0.1, ctx.currentTime, 0.018);
        }, 210);
      }

      this.synthRig = { ctx, dryGain, wetGain, oscs, lfos, timer };
    }

    stopAll(resetProgress = false) {
      if (this.active) {
        const prev = this.active;
        prev.el.classList.remove('is-playing');
        if (prev.hasRealFiles) {
          prev.dryAudio.pause();
          prev.wetAudio.pause();
        }
        this.stopSynth();
        if (resetProgress) {
          prev.progress = 0;
          prev.synthOffset = 0;
        }
        this.active = null;
        this.drawWave(prev);
      }
      if (this.rafId) {
        cancelAnimationFrame(this.rafId);
        this.rafId = null;
      }
    }

    async togglePlay(p) {
      if (this.active === p) {
        this.stopAll(false);
        return;
      }

      this.stopAll(false);
      const isReal = await this.probeRealFiles(p);
      this.active = p;
      p.el.classList.add('is-playing');

      if (isReal) {
        const dur = (isFinite(p.wetAudio.duration) && p.wetAudio.duration > 0) ? p.wetAudio.duration : p.duration;
        p.duration = dur;
        const startPos = clamp(p.progress * dur, 0, Math.max(0, dur - 0.05));
        p.dryAudio.muted = (p.mode === 'wet');
        p.wetAudio.muted = (p.mode !== 'wet');
        try { p.dryAudio.currentTime = startPos; } catch (_) {}
        try { p.wetAudio.currentTime = startPos; } catch (_) {}
        Promise.all([p.dryAudio.play(), p.wetAudio.play()]).catch(() => {
          p.hasRealFiles = false;
          p.synthOffset = p.progress * p.duration;
          p.synthStartAt = performance.now();
          this.startDualSynth(p);
        });
      } else {
        p.synthOffset = p.progress * p.duration;
        p.synthStartAt = performance.now();
        this.startDualSynth(p);
      }

      this.tick();
    }

    seek(p, frac) {
      p.progress = frac;
      const dur = (p.hasRealFiles && isFinite(p.wetAudio.duration) && p.wetAudio.duration > 0)
        ? p.wetAudio.duration
        : p.duration;
      p.duration = dur;
      if (p.hasRealFiles) {
        const t = clamp(frac * dur, 0, Math.max(0, dur - 0.05));
        try { p.dryAudio.currentTime = t; } catch (_) {}
        try { p.wetAudio.currentTime = t; } catch (_) {}
      } else {
        p.synthOffset = frac * dur;
        p.synthStartAt = performance.now();
      }
      this.drawWave(p);
    }

    tick() {
      const p = this.active;
      if (!p) return;
      let frac = 0;
      if (p.hasRealFiles) {
        const master = p.mode === 'wet' ? p.wetAudio : p.dryAudio;
        const slave  = p.mode === 'wet' ? p.dryAudio : p.wetAudio;
        const dur = (isFinite(master.duration) && master.duration > 0) ? master.duration : p.duration;
        p.duration = dur;
        // Silently keep the muted track tightly locked to the audible master track
        if (!master.paused && Math.abs(slave.currentTime - master.currentTime) > 0.04) {
          try { slave.currentTime = master.currentTime; } catch (_) {}
        }
        frac = dur > 0 ? ((master.currentTime % dur) / dur) : 0;
      } else {
        const elapsed = (performance.now() - p.synthStartAt) * 0.001;
        frac = ((p.synthOffset + elapsed) % p.duration) / p.duration;
      }
      p.progress = frac;
      this.drawWave(p);
      this.rafId = requestAnimationFrame(() => this.tick());
    }
  }

  const players = new SpectaDualSyncPlayers();

  // ==========================================================================
  // 3. LENIS SMOOTH SCROLL + NATIVE CSS STICKY SHOWCASE + CLICKABLE VST TABS
  // ==========================================================================
  const hasGSAP = typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';

  let lenis = null;
  if (hasLenis && window.innerWidth > 980) {
    // Desktop: buttery Lenis inertia; Mobile: native iOS/Android momentum scrolling feels best!
    lenis = new window.Lenis({
      duration: 1.18,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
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

  function smoothScrollTo(target) {
    if (lenis) {
      lenis.scrollTo(target, { offset: 0, duration: 1.25 });
    } else if (typeof target === 'number') {
      window.scrollTo({ top: target, behavior: 'smooth' });
    } else {
      document.querySelector(target)?.scrollIntoView({ behavior: 'smooth' });
    }
  }

  document.querySelectorAll('[data-scroll-to]').forEach((el) => {
    el.addEventListener('click', (e) => {
      const target = el.getAttribute('data-scroll-to');
      if (!target) return;
      e.preventDefault();
      if (target === '#hero') {
        smoothScrollTo(0);
      } else if (target === '#showcase-pin' && window.innerWidth >= 981) {
        jumpToModule(0);
      } else {
        smoothScrollTo(target);
      }
    });
  });

  const tabBtns = Array.from(document.querySelectorAll('.tab-strip__btn'));
  const stageVideos = Array.from(document.querySelectorAll('.stage-video'));
  const modPanels = Array.from(document.querySelectorAll('.mod-panel'));
  const stageHotspots = Array.from(document.querySelectorAll('#stage-hotspots .vst-hotspot'));
  const heroVideos = Array.from(document.querySelectorAll('.hero-video'));
  const heroHotspots = Array.from(document.querySelectorAll('#hero-hotspots .vst-hotspot'));
  const progressBar = document.getElementById('showcase-progress');

  // All 6 Hero videos share the exact same pixel-locked 1440x850 chassis!
  const HERO_RECTS = [
    PILL_RECTS, PILL_RECTS, PILL_RECTS, PILL_RECTS, PILL_RECTS, PILL_RECTS,
  ];

  let heroModuleIdx = 0;
  let currentModuleIdx = -1;

  function applyHotspotRects(buttons, rects, activeIdx) {
    buttons.forEach((btn, i) => {
      const r = rects[i];
      btn.style.left = `${r.l}%`;
      btn.style.top = `${r.t}%`;
      btn.style.width = `${r.w}%`;
      btn.style.height = `${r.h}%`;
      btn.classList.toggle('is-active', i === activeIdx);
    });
  }

  let heroPauseTimer = null;
  let stagePauseTimer = null;
  let programmaticJumpTarget = null;
  let programmaticJumpTimer = null;

  // Cancel programmatic jump lock immediately if the user manually scrolls or touches
  const cancelJumpLock = () => {
    if (programmaticJumpTarget !== null) {
      programmaticJumpTarget = null;
      if (programmaticJumpTimer) {
        clearTimeout(programmaticJumpTimer);
        programmaticJumpTimer = null;
      }
    }
  };
  window.addEventListener('wheel', cancelJumpLock, { passive: true });
  window.addEventListener('touchstart', cancelJumpLock, { passive: true });

  // Switches the Hero VST live in place (zero scrolling!) like operating the real plugin
  function activateHeroModule(idx, updateColors = true) {
    idx = clamp(idx, 0, MODULES.length - 1);
    heroModuleIdx = idx;

    const targetVid = heroVideos[idx];
    if (targetVid && targetVid.paused) {
      targetVid.play().catch(() => {});
    }

    heroVideos.forEach((vid, i) => {
      vid.classList.toggle('is-active', i === idx);
    });

    if (heroPauseTimer) clearTimeout(heroPauseTimer);
    heroPauseTimer = setTimeout(() => {
      heroVideos.forEach((vid, i) => {
        if (i !== heroModuleIdx && !vid.paused) vid.pause();
      });
    }, 260);

    applyHotspotRects(heroHotspots, HERO_RECTS[idx], idx);

    if (updateColors) {
      const mod = MODULES[idx];
      setCssAccent(mod);
      aurora.setTargetPalette(mod.primary, mod.mid, mod.pale);
    }
  }

  function alignStageHotspots(idx) {
    applyHotspotRects(stageHotspots, MODULES[idx].rects, idx);
  }

  function syncActiveVideo(idx) {
    const targetVid = stageVideos[idx];
    if (targetVid && targetVid.paused) {
      targetVid.play().catch(() => {});
    }

    stageVideos.forEach((vid, i) => {
      vid.classList.toggle('is-active', i === idx);
    });

    if (stagePauseTimer) clearTimeout(stagePauseTimer);
    stagePauseTimer = setTimeout(() => {
      stageVideos.forEach((vid, i) => {
        if (i !== currentModuleIdx && !vid.paused) vid.pause();
      });
    }, 260);
  }

  function activateModule(idx, updateColors = true) {
    idx = clamp(idx, 0, MODULES.length - 1);
    const changed = idx !== currentModuleIdx;
    if (changed) {
      players.stopAll(false);
      currentModuleIdx = idx;
    }

    tabBtns.forEach((b, i) => b.classList.toggle('is-active', i === idx));
    modPanels.forEach((p, i) => p.classList.toggle('is-active', i === idx));
    alignStageHotspots(idx);
    syncActiveVideo(idx);

    if (changed) {
      requestAnimationFrame(() => players.resizeAll());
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

    // While smoothly jumping straight to a clicked module, don't flash intermediate modules!
    if (programmaticJumpTarget !== null) {
      return;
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
  }

  let showcaseTrigger = null;

  function setupScrollAnimations() {
    if (!hasGSAP) return;
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    gsap.from('.hero__title, .hero__subtitle, .hero__actions', {
      y: 22,
      opacity: 0,
      duration: 0.85,
      stagger: 0.08,
      ease: 'power3.out',
      clearProps: 'transform',
    });

    const mm = gsap.matchMedia();
    mm.add('(min-width: 981px)', () => {
      // Smooth velvet entrance on inner children (keeps sticky #showcase-viewport 100% transform-free!)
      gsap.fromTo('#showcase-viewport .showcase__nav, #showcase-viewport .showcase__grid',
        { opacity: 0.25, y: 28 },
        {
          opacity: 1,
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '#showcase-pin',
            start: 'top 92%',
            end: 'top 14%',
            scrub: true,
          },
        }
      );

      // Native CSS position: sticky handles pinning with ZERO DOM jump;
      // ScrollTrigger purely tracks scroll progress 0 -> 1 across the 560vh container!
      showcaseTrigger = ScrollTrigger.create({
        trigger: '#showcase-pin',
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => updateShowcaseByProgress(self.progress),
        onLeaveBack: () => {
          const heroMod = MODULES[heroModuleIdx];
          aurora.setTargetPalette(heroMod.primary, heroMod.mid, heroMod.pale);
          setCssAccent(heroMod);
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
        y: 24,
        opacity: 0,
        duration: 0.78,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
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
    idx = clamp(idx, 0, MODULES.length - 1);
    if (window.innerWidth >= 981) {
      const pinEl = document.getElementById('showcase-pin');
      if (pinEl) {
        const start = pinEl.getBoundingClientRect().top + window.scrollY;
        const span = Math.max(1, pinEl.offsetHeight - window.innerHeight);
        const frac = (idx + 0.5) / MODULES.length;
        const targetY = Math.round(start + frac * span);

        programmaticJumpTarget = idx;
        if (programmaticJumpTimer) clearTimeout(programmaticJumpTimer);
        activateModule(idx, true);
        if (progressBar) {
          progressBar.style.width = `${(frac * 100).toFixed(2)}%`;
        }

        if (lenis) {
          lenis.scrollTo(targetY, {
            duration: 0.55,
            onComplete: () => {
              programmaticJumpTarget = null;
            },
          });
        } else {
          window.scrollTo({ top: targetY, behavior: 'smooth' });
        }

        programmaticJumpTimer = setTimeout(() => {
          programmaticJumpTarget = null;
        }, 680);
        return;
      }
    }

    activateModule(idx, true);
    const el = document.getElementById('showcase-pin');
    if (el) {
      const top = el.getBoundingClientRect().top + window.scrollY - 68;
      if (Math.abs(window.scrollY - top) > 120) {
        smoothScrollTo(top);
      }
    }
  }

  // Top switcher pills
  tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.blur();
      jumpToModule(Number(btn.dataset.moduleTab));
    });
  });

  // Hero VST tabs: switch the live Hero plugin view right in place (NO scrolling!)
  heroHotspots.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.blur();
      activateHeroModule(Number(btn.dataset.heroTab), true);
    });
  });

  // Showcase Stage VST tabs: switch module directly inside the showcase
  stageHotspots.forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.blur();
      jumpToModule(Number(btn.dataset.pluginTab));
    });
  });

  activateHeroModule(0, true);
  activateModule(0, false);
  setupScrollAnimations();

  window.addEventListener('load', () => {
    if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    players.resizeAll();
  });
})();
