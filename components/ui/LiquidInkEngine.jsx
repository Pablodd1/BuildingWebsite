'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import { usePathname } from 'next/navigation';
import {
  Moon,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Sun,
  X,
} from 'lucide-react';
import { useLanguage } from '../../utils/LanguageContext';

export const INK_MODES = [
  { id: 'sumi', index: 0, labelEs: 'Sumi', labelEn: 'Sumi', tabEs: 'Inicio', tabEn: 'Home' },
  { id: 'vortex', index: 1, labelEs: 'Vortex', labelEn: 'Vortex', tabEs: 'Unidades', tabEn: 'Units' },
  { id: 'watercolor', index: 2, labelEs: 'Acuarela', labelEn: 'Watercolor', tabEs: 'Blog', tabEn: 'Blog' },
  { id: 'burst', index: 3, labelEs: 'Estallido', labelEn: 'Burst', tabEs: 'Contacto', tabEn: 'Contact' },
];

const MODE_INDEX_BY_ID = {
  sumi: 0,
  vortex: 1,
  watercolor: 2,
  burst: 3,
};

const DEFAULT_PARAMS = {
  duration: 1150,
  tendrils: 2.4,
  noiseScale: 2.2,
  edgeSoftness: 1.4,
  driftSpeed: 0.9,
};

const STORAGE_THEME_KEY = 'bi_ink_theme';

const VERTEX_SHADER_SRC = `#version 300 es
precision highp float;
void main() {
  vec2 pos = vec2(
    (gl_VertexID == 1) ? 3.0 : -1.0,
    (gl_VertexID == 2) ? 3.0 : -1.0
  );
  gl_Position = vec4(pos, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER_SRC = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform vec2 uOrigin;
uniform float uProgress;
uniform float uTime;
uniform int uMode;
uniform float uTendrils;
uniform float uNoiseScale;
uniform float uEdgeSoftness;
uniform float uDriftSpeed;
uniform int uPass;

out vec4 fragColor;

vec3 permute(vec3 x) {
  return mod(((x * 34.0) + 1.0) * x, 289.0);
}

float snoise(vec2 v) {
  const vec4 C = vec4(
    0.211324865405187,
    0.366025403784439,
   -0.577350269189626,
    0.024390243902439
  );
  vec2 i = floor(v + dot(v, C.yy));
  vec2 x0 = v - i + dot(i, C.xx);
  vec2 i1 = (x0.x > x0.y) ? vec2(1.0, 0.0) : vec2(0.0, 1.0);
  vec4 x12 = x0.xyxy + C.xxzz;
  x12.xy -= i1;
  i = mod(i, 289.0);
  vec3 p = permute(
    permute(i.y + vec3(0.0, i1.y, 1.0)) + i.x + vec3(0.0, i1.x, 1.0)
  );
  vec3 m = max(
    0.5 - vec3(dot(x0, x0), dot(x12.xy, x12.xy), dot(x12.zw, x12.zw)),
    0.0
  );
  m = m * m;
  m = m * m;
  vec3 x = 2.0 * fract(p * C.www) - 1.0;
  vec3 h = abs(x) - 0.5;
  vec3 ox = floor(x + 0.5);
  vec3 a0 = x - ox;
  m *= 1.79284291400159 - 0.85373472095314 * (a0 * a0 + h * h);
  vec3 g;
  g.x = a0.x * x0.x + h.x * x0.y;
  g.yz = a0.yz * x12.xz + h.yz * x12.yw;
  return 130.0 * dot(m, g);
}

float fbm(vec2 p) {
  float sum = 0.0;
  float amp = 0.5;
  const mat2 rot = mat2(0.80, -0.60, 0.60, 0.80);
  for (int i = 0; i < 4; i++) {
    sum += amp * snoise(p);
    p = rot * p * 2.04 + vec2(1.7, 9.2);
    amp *= 0.5;
  }
  return sum;
}

void main() {
  if (uProgress <= 0.0) {
    float ink0 = 0.0;
    fragColor = vec4((uPass == 0) ? vec3(1.0 - ink0) : vec3(ink0), 1.0);
    return;
  }
  if (uProgress >= 1.0) {
    float ink1 = 1.0;
    fragColor = vec4((uPass == 0) ? vec3(1.0 - ink1) : vec3(ink1), 1.0);
    return;
  }

  float minDim = max(min(uResolution.x, uResolution.y), 1.0);
  vec2 delta = gl_FragCoord.xy - uOrigin;
  float dist = length(delta);

  float d00 = length(uOrigin - vec2(0.0, 0.0));
  float d10 = length(uOrigin - vec2(uResolution.x, 0.0));
  float d01 = length(uOrigin - vec2(0.0, uResolution.y));
  float d11 = length(uOrigin - vec2(uResolution.x, uResolution.y));
  float maxDist = max(max(d00, d10), max(d01, d11));

  vec2 isoP = delta / minDim;
  float isoLen = length(isoP);
  vec2 sp = isoP * uNoiseScale;

  if (uMode == 1) {
    // Vortex spiral swirl around click origin
    float swirl = (0.7 + 0.55 * uTendrils) * exp(-isoLen * 1.15) * (1.2 - 0.5 * uProgress);
    float c = cos(swirl);
    float s = sin(swirl);
    sp = mat2(c, -s, s, c) * sp;
  }

  // Inigo Quilez 2-stage domain-warped 2D Simplex FBM
  vec2 drift = vec2(uTime * uDriftSpeed * 0.42, -uTime * uDriftSpeed * 0.34);
  vec2 q = vec2(
    fbm(sp),
    fbm(sp + vec2(5.2, 1.3))
  );
  vec2 r = vec2(
    fbm(sp + uTendrils * q + drift + vec2(1.7, 9.2)),
    fbm(sp + uTendrils * q + drift + vec2(8.3, 2.8))
  );
  float flow = fbm(sp + uTendrils * r);

  // Differentiable ridged calligraphy veins: 1.0 - sqrt(n*n + 0.012)
  float nVein = fbm(sp * 1.85 + uTendrils * 0.65 * r + drift * 0.55);
  float ridge = 1.0 - sqrt(nVein * nVein + 0.012);
  float veinMask = pow(clamp(ridge, 0.0, 1.0), 2.4);

  float dispIso = flow * (0.24 + 0.075 * uTendrils) + (veinMask - 0.35) * 0.09;

  if (uMode == 1) {
    // Vortex secondary spiral ribbons
    float spiralRibbon = sin(atan(delta.y, delta.x) * 4.0 + isoLen * 9.0 - flow * 3.0) * 0.045;
    dispIso += flow * 0.06 + spiralRibbon;
  } else if (uMode == 2) {
    // Watercolor wet-on-wet pigment granulation & softer dispersion
    float gran = fbm(sp * 3.2 - r * 1.1);
    dispIso = dispIso * 0.85 + gran * 0.09;
  } else if (uMode == 3) {
    // Burst radial architectural calligraphy spikes
    float angle = atan(delta.y, delta.x);
    vec2 rayCoord = vec2(cos(angle) * 2.8, sin(angle) * 2.8) + q * (0.35 * uTendrils);
    float rays = abs(fbm(rayCoord * 2.2));
    float burstSpikes = pow(clamp(1.0 - rays * 1.15, 0.0, 1.0), 1.6);
    dispIso = dispIso * 0.55 + burstSpikes * (0.26 + 0.06 * uTendrils);
  }

  float dispPx = dispIso * minDim;
  float marginPx = (0.14 + 0.04 * uTendrils + (uMode == 3 ? 0.10 : 0.0)) * minDim + max(uEdgeSoftness * 4.0, 12.0);
  float sweepR = mix(-marginPx, maxDist + marginPx, uProgress);
  float signedField = (dist - (sweepR + dispPx)) / minDim;

  float fw = max(fwidth(signedField), 1.0 / minDim);
  float softnessScale = (uMode == 2) ? (uEdgeSoftness * 2.35) : uEdgeSoftness;
  float aa = max(fw * softnessScale, 1e-4);

  float coreInk = 1.0 - smoothstep(-aa, aa, signedField);

  // Smoky frontier wash & capillary bleed
  float washSpread = max(aa * (uMode == 2 ? 26.0 : 14.0), uMode == 2 ? 0.075 : 0.038);
  float normEdge = abs(signedField) / washSpread;
  float smokyFrontier = exp(-normEdge * normEdge * 2.2)
    * clamp(0.42 + 0.58 * (flow * 0.5 + 0.5), 0.0, 1.0)
    * (uMode == 2 ? 0.58 : 0.34);

  float veinEdge = veinMask * exp(-normEdge * 1.6) * 0.36;

  float ink = clamp(max(coreInk, smokyFrontier + veinEdge * 0.5), 0.0, 1.0);
  float envIn = smoothstep(0.0, 0.035, uProgress);
  float envOut = smoothstep(0.955, 1.0, uProgress);
  ink = clamp(mix(ink * envIn, 1.0, envOut), 0.0, 1.0);

  vec3 color = (uPass == 0) ? vec3(1.0 - ink) : vec3(ink);
  fragColor = vec4(color, 1.0);
}
`;

function routeToInkMode(pathname) {
  const clean = (pathname || '/').replace(/^\/(es|en)(?=\/|$)/, '') || '/';
  if (clean.startsWith('/blog')) return 'watercolor';
  if (
    clean.startsWith('/unidades') ||
    clean.startsWith('/business-units') ||
    clean.startsWith('/catalogo') ||
    clean.startsWith('/catalog')
  ) {
    return 'vortex';
  }
  if (
    clean.startsWith('/contacto') ||
    clean.startsWith('/contact') ||
    clean.startsWith('/policies') ||
    clean.startsWith('/terms')
  ) {
    return 'burst';
  }
  return 'sumi';
}

function compileProgram(gl) {
  const vs = gl.createShader(gl.VERTEX_SHADER);
  gl.shaderSource(vs, VERTEX_SHADER_SRC);
  gl.compileShader(vs);
  if (!gl.getShaderParameter(vs, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(vs) || 'VS compile failed');
  }

  const fs = gl.createShader(gl.FRAGMENT_SHADER);
  gl.shaderSource(fs, FRAGMENT_SHADER_SRC);
  gl.compileShader(fs);
  if (!gl.getShaderParameter(fs, gl.COMPILE_STATUS)) {
    throw new Error(gl.getShaderInfoLog(fs) || 'FS compile failed');
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    throw new Error(gl.getProgramInfoLog(prog) || 'Program link failed');
  }

  gl.deleteShader(vs);
  gl.deleteShader(fs);

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  gl.useProgram(prog);

  return {
    prog,
    vao,
    uResolution: gl.getUniformLocation(prog, 'uResolution'),
    uOrigin: gl.getUniformLocation(prog, 'uOrigin'),
    uProgress: gl.getUniformLocation(prog, 'uProgress'),
    uTime: gl.getUniformLocation(prog, 'uTime'),
    uMode: gl.getUniformLocation(prog, 'uMode'),
    uTendrils: gl.getUniformLocation(prog, 'uTendrils'),
    uNoiseScale: gl.getUniformLocation(prog, 'uNoiseScale'),
    uEdgeSoftness: gl.getUniformLocation(prog, 'uEdgeSoftness'),
    uDriftSpeed: gl.getUniformLocation(prog, 'uDriftSpeed'),
    uPass: gl.getUniformLocation(prog, 'uPass'),
  };
}

function createSnapshotClone(rootEl, themeValue, scrollX, scrollY) {
  const clone = rootEl.cloneNode(true);
  clone.removeAttribute('id');
  clone.setAttribute('data-ink-root', 'true');
  clone.setAttribute('data-theme', themeValue);
  clone.setAttribute('data-ink-clone', themeValue);
  clone.setAttribute('aria-hidden', 'true');
  clone.querySelectorAll('[data-ink-stage], [data-ink-panel]').forEach((el) => el.remove());

  // Sync live form control state (.value / .checked / .selectedIndex)
  const origInputs = rootEl.querySelectorAll('input, textarea, select');
  const cloneInputs = clone.querySelectorAll('input, textarea, select');
  origInputs.forEach((orig, idx) => {
    const target = cloneInputs[idx];
    if (!target) return;
    if (orig.tagName === 'SELECT') {
      target.selectedIndex = orig.selectedIndex;
    } else if (orig.type === 'checkbox' || orig.type === 'radio') {
      target.checked = orig.checked;
    } else {
      target.value = orig.value;
    }
  });

  // Paint live WebGL/2D canvases (e.g. 3D Americas Globe) into cloned canvases
  const origCanvases = rootEl.querySelectorAll('canvas');
  const cloneCanvases = clone.querySelectorAll('canvas');
  origCanvases.forEach((origC, idx) => {
    const destC = cloneCanvases[idx];
    if (!destC || !origC.width || !origC.height) return;
    try {
      destC.width = origC.width;
      destC.height = origC.height;
      const ctx = destC.getContext('2d');
      if (ctx) ctx.drawImage(origC, 0, 0);
    } catch {
      // Ignore tainted canvas gracefully
    }
  });

  // Replace playing hero <video> nodes inside clone with static frame snapshot so both theme clones start frame-locked
  const origVideos = rootEl.querySelectorAll('video');
  const cloneVideos = clone.querySelectorAll('video');
  origVideos.forEach((origV, idx) => {
    const destV = cloneVideos[idx];
    if (!destV || !destV.parentNode) return;
    try {
      if (origV.readyState >= 2 && origV.videoWidth > 0 && origV.videoHeight > 0) {
        const snap = document.createElement('canvas');
        snap.width = origV.videoWidth;
        snap.height = origV.videoHeight;
        snap.className = destV.className;
        const ctx = snap.getContext('2d');
        if (ctx) {
          ctx.drawImage(origV, 0, 0, snap.width, snap.height);
          destV.parentNode.replaceChild(snap, destV);
          return;
        }
      }
      const poster = destV.getAttribute('poster');
      if (poster) {
        const img = document.createElement('img');
        img.src = poster;
        img.alt = '';
        img.className = destV.className;
        destV.parentNode.replaceChild(img, destV);
      }
    } catch {
      // Fallback leaves video intact
    }
  });

  const scrollWrap = document.createElement('div');
  scrollWrap.className = 'bi-ink-scroll-wrap';
  scrollWrap.style.cssText =
    'position:absolute;inset:0;z-index:1;overflow-y:scroll;overflow-x:hidden;transform:translateZ(0);contain:layout paint;isolation:isolate;scrollbar-width:none;-ms-overflow-style:none;pointer-events:none;';
  scrollWrap.appendChild(clone);

  return {
    scrollWrap,
    syncScroll: () => {
      scrollWrap.scrollTop = scrollY;
      scrollWrap.scrollLeft = scrollX;
    },
  };
}

const InkContext = createContext({
  theme: 'light',
  mode: 'sumi',
  panelOpen: false,
  isTransitioning: false,
  params: DEFAULT_PARAMS,
  setMode: () => {},
  setPanelOpen: () => {},
  setParams: () => {},
  triggerToggle: () => {},
  replayLast: () => {},
});

export function useInkEngine() {
  return useContext(InkContext);
}

export function LiquidInkProvider({ children }) {
  const pathname = usePathname();
  const [theme, setTheme] = useState('light');
  const [mode, setMode] = useState(() => routeToInkMode(pathname));
  const [panelOpen, setPanelOpen] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [params, setParams] = useState(DEFAULT_PARAMS);

  const themeRef = useRef(theme);
  const modeRef = useRef(mode);
  const paramsRef = useRef(params);
  const cleanupRef = useRef(null);
  const lastTransitionRef = useRef({
    clientX: null,
    clientY: null,
    fromTheme: 'light',
    toTheme: 'dark',
  });

  themeRef.current = theme;
  modeRef.current = mode;
  paramsRef.current = params;

  // Hydrate persisted theme safely on client mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_THEME_KEY);
      if (saved === 'dark' || saved === 'light') {
        setTheme(saved);
        themeRef.current = saved;
        document.documentElement.setAttribute('data-theme', saved);
      } else {
        document.documentElement.setAttribute('data-theme', 'light');
      }
    } catch {
      document.documentElement.setAttribute('data-theme', 'light');
    }
  }, []);

  // Automatically sync shader mode to the active Navigation Tab route
  useEffect(() => {
    setMode(routeToInkMode(pathname));
  }, [pathname]);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const rootEl = document.getElementById('page-root');
    if (rootEl) rootEl.setAttribute('data-theme', theme);
  }, [theme]);

  const abortActiveStage = useCallback(() => {
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }
  }, []);

  const runBleedTransition = useCallback(
    ({ fromTheme, toTheme, clientX, clientY }) => {
      if (typeof window === 'undefined') return;
      abortActiveStage();

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const originX = typeof clientX === 'number' ? clientX : vw * 0.5;
      const originY = typeof clientY === 'number' ? clientY : vh * 0.5;

      lastTransitionRef.current = {
        clientX: originX,
        clientY: originY,
        fromTheme,
        toTheme,
      };

      const rootEl = document.getElementById('page-root');
      if (!rootEl) {
        setTheme(toTheme);
        return;
      }

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const fbW = Math.max(1, Math.round(vw * dpr));
      const fbH = Math.max(1, Math.round(vh * dpr));
      const originGlX = originX * dpr;
      const originGlY = (vh - originY) * dpr;

      const stage = document.createElement('div');
      stage.setAttribute('data-ink-stage', 'true');
      stage.style.cssText =
        'position:fixed;inset:0;z-index:2147483640;isolation:isolate;background:#000;pointer-events:none;overflow:hidden;';

      const sx = window.scrollX;
      const sy = window.scrollY;

      const oldSnapshot = createSnapshotClone(rootEl, fromTheme, sx, sy);
      const newSnapshot = createSnapshotClone(rootEl, toTheme, sx, sy);

      const oldGroup = document.createElement('div');
      oldGroup.style.cssText = 'position:absolute;inset:0;overflow:hidden;isolation:isolate;';
      const canvasOld = document.createElement('canvas');
      canvasOld.width = fbW;
      canvasOld.height = fbH;
      canvasOld.style.cssText =
        'position:absolute;inset:0;z-index:10;width:100%;height:100%;pointer-events:none;mix-blend-mode:multiply;';
      oldGroup.appendChild(oldSnapshot.scrollWrap);
      oldGroup.appendChild(canvasOld);

      const newGroup = document.createElement('div');
      newGroup.style.cssText =
        'position:absolute;inset:0;overflow:hidden;isolation:isolate;mix-blend-mode:plus-lighter;';
      const canvasNew = document.createElement('canvas');
      canvasNew.width = fbW;
      canvasNew.height = fbH;
      canvasNew.style.cssText =
        'position:absolute;inset:0;z-index:10;width:100%;height:100%;pointer-events:none;mix-blend-mode:multiply;';
      newGroup.appendChild(newSnapshot.scrollWrap);
      newGroup.appendChild(canvasNew);

      stage.appendChild(oldGroup);
      stage.appendChild(newGroup);
      document.body.appendChild(stage);

      oldSnapshot.syncScroll();
      newSnapshot.syncScroll();

      let glOld = null;
      let glNew = null;
      let progOld = null;
      let progNew = null;

      try {
        const glOpts = {
          alpha: false,
          antialias: false,
          depth: false,
          stencil: false,
          powerPreference: 'high-performance',
        };
        glOld = canvasOld.getContext('webgl2', glOpts);
        glNew = canvasNew.getContext('webgl2', glOpts);
        if (!glOld || !glNew) throw new Error('WebGL2 unavailable');
        progOld = compileProgram(glOld);
        progNew = compileProgram(glNew);
      } catch {
        stage.remove();
        setTheme(toTheme);
        themeRef.current = toTheme;
        try {
          window.localStorage.setItem(STORAGE_THEME_KEY, toTheme);
        } catch {}
        return;
      }

      // Commit the real theme immediately underneath the compositing stage
      setTheme(toTheme);
      themeRef.current = toTheme;
      document.documentElement.setAttribute('data-theme', toTheme);
      rootEl.setAttribute('data-theme', toTheme);
      try {
        window.localStorage.setItem(STORAGE_THEME_KEY, toTheme);
      } catch {}

      setIsTransitioning(true);

      const drawPass = (gl, loc, passIdx, progress, elapsedSec) => {
        const cfg = paramsRef.current;
        const mIdx = MODE_INDEX_BY_ID[modeRef.current] ?? 0;
        gl.viewport(0, 0, fbW, fbH);
        gl.useProgram(loc.prog);
        gl.bindVertexArray(loc.vao);
        gl.uniform2f(loc.uResolution, fbW, fbH);
        gl.uniform2f(loc.uOrigin, originGlX, originGlY);
        gl.uniform1f(loc.uProgress, progress);
        gl.uniform1f(loc.uTime, elapsedSec);
        gl.uniform1i(loc.uMode, mIdx);
        gl.uniform1f(loc.uTendrils, cfg.tendrils);
        gl.uniform1f(loc.uNoiseScale, cfg.noiseScale);
        gl.uniform1f(loc.uEdgeSoftness, cfg.edgeSoftness);
        gl.uniform1f(loc.uDriftSpeed, cfg.driftSpeed);
        gl.uniform1i(loc.uPass, passIdx);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      // Initial t = 0 frame strictly clamped to 0.0 before first increment
      drawPass(glOld, progOld, 0, 0.0, 0.0);
      drawPass(glNew, progNew, 1, 0.0, 0.0);

      let rafId = 0;
      let startTs = null;
      let stopped = false;

      const teardown = () => {
        if (stopped) return;
        stopped = true;
        if (rafId) cancelAnimationFrame(rafId);
        try {
          glOld?.getExtension('WEBGL_lose_context')?.loseContext();
          glNew?.getExtension('WEBGL_lose_context')?.loseContext();
        } catch {}
        if (stage.parentNode) stage.parentNode.removeChild(stage);
        setIsTransitioning(false);
        if (cleanupRef.current === teardown) cleanupRef.current = null;
      };

      cleanupRef.current = teardown;

      const step = (now) => {
        if (stopped) return;
        if (startTs === null) startTs = now;
        const durationMs = Math.max(250, paramsRef.current.duration);
        const rawT = Math.min(1.0, Math.max(0.0, (now - startTs) / durationMs));
        // Smooth organic cubic ease-in-out clamped strictly to [0, 1]
        const progress =
          rawT <= 0.0
            ? 0.0
            : rawT >= 1.0
            ? 1.0
            : rawT < 0.5
            ? 4.0 * rawT * rawT * rawT
            : 1.0 - Math.pow(-2.0 * rawT + 2.0, 3) / 2.0;

        const clamped = rawT >= 1.0 ? 1.0 : Math.min(1.0, Math.max(0.0, progress));
        const elapsedSec = (now - startTs) * 0.001;

        drawPass(glOld, progOld, 0, clamped, elapsedSec);
        drawPass(glNew, progNew, 1, clamped, elapsedSec);

        if (clamped >= 1.0) {
          teardown();
          return;
        }
        rafId = requestAnimationFrame(step);
      };

      rafId = requestAnimationFrame(step);
    },
    [abortActiveStage]
  );

  const getToggleOrigin = useCallback(() => {
    const btn = document.querySelector('[data-ink-toggle]');
    if (btn) {
      const rect = btn.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        return {
          clientX: rect.left + rect.width * 0.5,
          clientY: rect.top + rect.height * 0.5,
        };
      }
    }
    return {
      clientX: window.innerWidth * 0.5,
      clientY: window.innerHeight * 0.5,
    };
  }, []);

  const triggerToggle = useCallback(
    (eventOrCoords) => {
      const fromTheme = themeRef.current;
      const toTheme = fromTheme === 'dark' ? 'light' : 'dark';
      let clientX = eventOrCoords?.clientX;
      let clientY = eventOrCoords?.clientY;

      if (typeof clientX !== 'number' || typeof clientY !== 'number' || (clientX === 0 && clientY === 0)) {
        const target = eventOrCoords?.currentTarget;
        if (target && typeof target.getBoundingClientRect === 'function') {
          const r = target.getBoundingClientRect();
          clientX = r.left + r.width * 0.5;
          clientY = r.top + r.height * 0.5;
        } else {
          const fallback = getToggleOrigin();
          clientX = fallback.clientX;
          clientY = fallback.clientY;
        }
      }

      runBleedTransition({ fromTheme, toTheme, clientX, clientY });
    },
    [getToggleOrigin, runBleedTransition]
  );

  const replayLast = useCallback(() => {
    const last = lastTransitionRef.current;
    const fallback = getToggleOrigin();
    const current = themeRef.current;
    const fromTheme = last.fromTheme || (current === 'dark' ? 'light' : 'dark');
    const toTheme = last.toTheme || current;

    runBleedTransition({
      fromTheme: fromTheme === toTheme ? (toTheme === 'dark' ? 'light' : 'dark') : fromTheme,
      toTheme,
      clientX: last.clientX ?? fallback.clientX,
      clientY: last.clientY ?? fallback.clientY,
    });
  }, [getToggleOrigin, runBleedTransition]);

  // Global [data-ink-toggle] delegated listener + Keyboard shortcuts (T, R, D)
  useEffect(() => {
    const onDocumentClick = (e) => {
      const toggleEl = e.target?.closest?.('[data-ink-toggle]');
      if (!toggleEl) return;
      // Ignore if click came from clone
      if (toggleEl.closest('[data-ink-clone]')) return;
      e.preventDefault();
      triggerToggle({
        clientX: e.clientX,
        clientY: e.clientY,
        currentTarget: toggleEl,
      });
    };

    const onKeyDown = (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const tag = e.target?.tagName;
      if (
        tag === 'INPUT' ||
        tag === 'TEXTAREA' ||
        tag === 'SELECT' ||
        e.target?.isContentEditable
      ) {
        return;
      }
      const key = e.key.toLowerCase();
      if (key === 't') {
        e.preventDefault();
        triggerToggle();
      } else if (key === 'r') {
        e.preventDefault();
        replayLast();
      } else if (key === 'd') {
        e.preventDefault();
        setPanelOpen((prev) => !prev);
      }
    };

    document.addEventListener('click', onDocumentClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('click', onDocumentClick);
      window.removeEventListener('keydown', onKeyDown);
      abortActiveStage();
    };
  }, [triggerToggle, replayLast, abortActiveStage]);

  return (
    <InkContext.Provider
      value={{
        theme,
        mode,
        panelOpen,
        isTransitioning,
        params,
        setMode,
        setPanelOpen,
        setParams,
        triggerToggle,
        replayLast,
      }}
    >
      {children}
      <InkTuningDrawer />
    </InkContext.Provider>
  );
}

export function InkThemeToggleButton({ className = '' }) {
  const { theme } = useInkEngine();
  const { isEs } = useLanguage();
  const isDark = theme === 'dark';

  return (
    <button
      type="button"
      data-ink-toggle="true"
      aria-pressed={isDark}
      aria-label={
        isEs
          ? 'Cambiar tema con tinta líquida (T)'
          : 'Toggle liquid ink theme (T)'
      }
      title={
        isEs
          ? 'Cambiar tema · Liquid Ink (Tecla T · Ajustes D · Repetir R)'
          : 'Switch Theme · Liquid Ink (T toggle · D studio · R replay)'
      }
      className={`bi-ink-toggle-btn inline-flex items-center justify-center w-9 h-9 rounded-full border transition-all cursor-pointer bg-[#f4f1eb]/80 border-[#e5e7e5] text-[#142d3d] hover:border-[#d68a50] hover:text-[#d68a50] ${className}`}
    >
      <Sun className="bi-ink-sun w-4 h-4 hidden" />
      <Moon className="bi-ink-moon w-4 h-4" />
    </button>
  );
}

function InkTuningDrawer() {
  const {
    theme,
    mode,
    panelOpen,
    params,
    setMode,
    setPanelOpen,
    setParams,
    triggerToggle,
    replayLast,
  } = useInkEngine();
  const { isEs } = useLanguage();

  if (!panelOpen) {
    return null;
  }

  return (
    <aside
      data-ink-panel="true"
      aria-label="Liquid Ink Bleed Shader Controls"
      className="fixed top-[94px] right-5 z-[999995] w-[336px] max-w-[calc(100vw-24px)] max-h-[calc(100vh-114px)] overflow-y-auto rounded-[22px] bg-[#0b161e]/95 backdrop-blur-xl border border-[#d68a50]/35 shadow-[0_24px_65px_rgba(0,0,0,0.45)] text-white p-5 space-y-4"
    >
      <div className="flex items-center justify-between gap-2 pb-3 border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="w-7 h-7 rounded-xl bg-[#d68a50]/20 border border-[#d68a50]/40 text-[#e7a570] flex items-center justify-center">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </span>
          <div>
            <p className="font-heading font-extrabold text-xs tracking-wider uppercase text-white">
              {isEs ? 'Estudio Tinta WebGL2' : 'Liquid Ink Engine'}
            </p>
            <p className="text-[10px] text-[#9cb0bc] font-mono">
              T toggle · R replay · D panel
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setPanelOpen(false)}
          aria-label="Close shader tuning panel"
          className="w-7 h-7 rounded-full bg-white/10 hover:bg-[#d68a50] text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4 Shader Mode Tabs */}
      <div>
        <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-[#e7a570] mb-2">
          <span>{isEs ? 'Modo Shader' : 'Shader Mode'}</span>
          <span className="font-mono text-[#9cb0bc]">{theme.toUpperCase()}</span>
        </div>
        <div className="grid grid-cols-4 gap-1 bg-white/5 p-1 rounded-xl border border-white/10">
          {INK_MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => setMode(m.id)}
                className={`py-1.5 px-1 rounded-lg text-[10px] font-bold transition-all cursor-pointer flex flex-col items-center leading-tight ${
                  active
                    ? 'bg-[#d68a50] text-white shadow'
                    : 'text-[#b7c5ce] hover:text-white hover:bg-white/5'
                }`}
              >
                <span>{isEs ? m.labelEs : m.labelEn}</span>
                <span className="text-[8px] opacity-70 font-normal">
                  {isEs ? m.tabEs : m.tabEn}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Live Uniform Sliders */}
      <div className="space-y-3 text-xs">
        <SliderRow
          label={isEs ? 'Duración' : 'Duration'}
          valueLabel={`${params.duration} ms`}
          min={400}
          max={2400}
          step={50}
          value={params.duration}
          onChange={(v) => setParams((p) => ({ ...p, duration: v }))}
        />
        <SliderRow
          label={isEs ? 'Zarcillos (Tendrils)' : 'Tendrils'}
          valueLabel={params.tendrils.toFixed(1)}
          min={0.5}
          max={5.5}
          step={0.1}
          value={params.tendrils}
          onChange={(v) => setParams((p) => ({ ...p, tendrils: v }))}
        />
        <SliderRow
          label={isEs ? 'Escala Ruido' : 'Noise Scale'}
          valueLabel={params.noiseScale.toFixed(1)}
          min={1.0}
          max={7.0}
          step={0.1}
          value={params.noiseScale}
          onChange={(v) => setParams((p) => ({ ...p, noiseScale: v }))}
        />
        <SliderRow
          label={isEs ? 'Suavidad Borde' : 'Edge Softness'}
          valueLabel={`${params.edgeSoftness.toFixed(1)} px`}
          min={0.5}
          max={6.0}
          step={0.1}
          value={params.edgeSoftness}
          onChange={(v) => setParams((p) => ({ ...p, edgeSoftness: v }))}
        />
        <SliderRow
          label={isEs ? 'Velocidad Deriva' : 'Drift Speed'}
          valueLabel={params.driftSpeed.toFixed(2)}
          min={0.0}
          max={3.0}
          step={0.05}
          value={params.driftSpeed}
          onChange={(v) => setParams((p) => ({ ...p, driftSpeed: v }))}
        />
      </div>

      <div className="grid grid-cols-2 gap-2 pt-1">
        <button
          type="button"
          onClick={triggerToggle}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#d68a50] hover:bg-[#c27941] text-white text-xs font-bold transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>{isEs ? 'Cambiar (T)' : 'Bleed (T)'}</span>
        </button>
        <button
          type="button"
          onClick={replayLast}
          className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>{isEs ? 'Repetir (R)' : 'Replay (R)'}</span>
        </button>
      </div>
    </aside>
  );
}

function SliderRow({ label, valueLabel, min, max, step, value, onChange }) {
  return (
    <label className="block space-y-1">
      <div className="flex items-center justify-between text-[11px]">
        <span className="text-[#d4dce1] font-medium">{label}</span>
        <span className="font-mono text-[#e7a570] font-bold">{valueLabel}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 accent-[#d68a50] cursor-pointer rounded-lg bg-white/15"
      />
    </label>
  );
}
