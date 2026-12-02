'use client';

import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import { useLanguage } from '../../utils/LanguageContext';

const COUNTRY_PINS = [
  {
    id: 'us',
    es: 'Estados Unidos',
    en: 'United States',
    roleEs: 'Sede & Showroom · Doral, Miami',
    roleEn: 'Headquarters & Showroom · Doral, Miami',
    coordsLabel: '25.81° N · 80.32° W',
    lat: 25.81,
    lon: -80.32,
    highlight: 'hq',
  },
  {
    id: 'mx',
    es: 'México',
    en: 'Mexico',
    roleEs: 'Red Comercial Activa',
    roleEn: 'Active Distribution Network',
    coordsLabel: '19.43° N · 99.13° W',
    lat: 19.43,
    lon: -99.13,
  },
  {
    id: 'gt',
    es: 'Guatemala',
    en: 'Guatemala',
    roleEs: 'Distribución & Proyectos',
    roleEn: 'Distribution & Projects',
    coordsLabel: '14.63° N · 90.51° W',
    lat: 14.63,
    lon: -90.51,
  },
  {
    id: 'sv',
    es: 'El Salvador',
    en: 'El Salvador',
    roleEs: 'Distribución & Proyectos',
    roleEn: 'Distribution & Projects',
    coordsLabel: '13.69° N · 89.22° W',
    lat: 13.69,
    lon: -89.22,
  },
  {
    id: 'hn',
    es: 'Honduras',
    en: 'Honduras',
    roleEs: 'Distribución & Proyectos',
    roleEn: 'Distribution & Projects',
    coordsLabel: '14.07° N · 87.19° W',
    lat: 14.07,
    lon: -87.19,
  },
  {
    id: 'do',
    es: 'República Dominicana',
    en: 'Dominican Republic',
    roleEs: 'Hub Caribe',
    roleEn: 'Caribbean Trade Hub',
    coordsLabel: '18.49° N · 69.93° W',
    lat: 18.49,
    lon: -69.93,
  },
  {
    id: 'co',
    es: 'Colombia',
    en: 'Colombia',
    roleEs: 'Showroom Aliado · Medellín',
    roleEn: 'Partner Showroom · Medellín',
    coordsLabel: '6.24° N · 75.58° W',
    lat: 6.24,
    lon: -75.58,
    highlight: 'showroom',
  },
  {
    id: 've',
    es: 'Venezuela',
    en: 'Venezuela',
    roleEs: 'Red Comercial Activa',
    roleEn: 'Active Distribution Network',
    coordsLabel: '10.48° N · 66.90° W',
    lat: 10.48,
    lon: -66.9,
  },
  {
    id: 'ec',
    es: 'Ecuador',
    en: 'Ecuador',
    roleEs: 'Distribución & Proyectos',
    roleEn: 'Distribution & Projects',
    coordsLabel: '0.18° S · 78.47° W',
    lat: -0.18,
    lon: -78.47,
  },
  {
    id: 'pe',
    es: 'Perú',
    en: 'Peru',
    roleEs: 'Distribución & Proyectos',
    roleEn: 'Distribution & Projects',
    coordsLabel: '12.05° S · 77.04° W',
    lat: -12.05,
    lon: -77.04,
  },
];

// Stylized Americas continent polygons [lon, lat] for crisp architectural dot-matrix projection
const AMERICAS_POLYS = [
  // North America + Mexico + Central America
  [
    [-165, 65], [-135, 70], [-95, 70], [-60, 52], [-66, 44], [-75, 36],
    [-80, 25], [-83, 29], [-90, 29], [-97, 26], [-96, 19], [-90, 21],
    [-87, 21], [-88, 16], [-83, 15], [-83, 10], [-78, 8], [-82, 8],
    [-85, 11], [-92, 14], [-105, 19], [-110, 24], [-115, 31], [-124, 40],
    [-125, 49], [-140, 59], [-165, 62],
  ],
  // Caribbean (Cuba / Hispaniola / DR footprint)
  [[-84, 22], [-74, 20], [-68, 18.2], [-72, 19.6], [-80, 23]],
  // South America
  [
    [-78, 9], [-72, 12], [-62, 10.5], [-50, 1], [-35, -6], [-39, -18],
    [-46, -24], [-53, -33], [-64, -42], [-68, -54], [-74, -52], [-73, -38],
    [-71, -20], [-77, -12], [-81, -5], [-79, 2], [-78, 9],
  ],
];

function pointInPoly(lon, lat, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const yi = poly[i][1];
    const xj = poly[j][0];
    const yj = poly[j][1];
    const intersect = yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function latLonToVec3(lat, lon, radius) {
  const phi = THREE.MathUtils.degToRad(90 - lat);
  const theta = THREE.MathUtils.degToRad(lon + 180);
  return new THREE.Vector3(
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta)
  );
}

export default function AmericasMap() {
  const { isEs, bi } = useLanguage();
  const [selectedId, setSelectedId] = useState('us');
  const [isDragging, setIsDragging] = useState(false);

  const canvasWrapRef = useRef(null);
  const selectedIdRef = useRef('us');
  selectedIdRef.current = selectedId;

  const activePin = COUNTRY_PINS.find((c) => c.id === selectedId) || COUNTRY_PINS[0];

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 430;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 5.15);

    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    const GLOBE_R = 1.62;

    // 1. Minimalist Obsidian-Navy Matte Globe Core
    const sphereGeo = new THREE.SphereGeometry(GLOBE_R, 64, 64);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x0f212e,
      transparent: true,
      opacity: 0.96,
    });
    const sphereMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(sphereMesh);

    // Subtle Atmospheric Outer Horizon Halo
    const haloGeo = new THREE.SphereGeometry(GLOBE_R * 1.035, 48, 48);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xd68a50,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    });
    globeGroup.add(new THREE.Mesh(haloGeo, haloMat));

    // 2. Ultra-fine Architectural Latitude/Longitude Graticule
    const gratMat = new THREE.LineBasicMaterial({
      color: 0xd68a50,
      transparent: true,
      opacity: 0.12,
    });
    for (let lat = -60; lat <= 60; lat += 30) {
      const pts = [];
      for (let lon = -180; lon <= 180; lon += 6) {
        pts.push(latLonToVec3(lat, lon, GLOBE_R * 1.003));
      }
      globeGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gratMat));
    }
    for (let lon = -180; lon < 180; lon += 30) {
      const pts = [];
      for (let lat = -85; lat <= 85; lat += 5) {
        pts.push(latLonToVec3(lat, lon, GLOBE_R * 1.003));
      }
      globeGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gratMat));
    }

    // 3. Crisp 3D Architectural Dot-Matrix Continents (Americas highlighted in warm champagne/silver)
    const dotPositions = [];
    const dotColors = [];
    const americasColor = new THREE.Color(0xe7c7a4);
    const ambientColor = new THREE.Color(0x28475c);

    const N = 3400;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const y = 1 - (i / (N - 1)) * 2;
      const rAtY = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * rAtY;
      const z = Math.sin(theta) * rAtY;

      const lat = THREE.MathUtils.radToDeg(Math.asin(y));
      const lon = THREE.MathUtils.radToDeg(Math.atan2(z, -x)) - 180;
      const normLon = ((lon + 540) % 360) - 180;

      const isAmericas = AMERICAS_POLYS.some((poly) => pointInPoly(normLon, lat, poly));
      if (!isAmericas && i % 3 !== 0) continue;

      const vec = latLonToVec3(lat, normLon, isAmericas ? GLOBE_R * 1.012 : GLOBE_R * 1.006);
      dotPositions.push(vec.x, vec.y, vec.z);
      const col = isAmericas ? americasColor : ambientColor;
      dotColors.push(col.r, col.g, col.b);
    }

    const dotGeo = new THREE.BufferGeometry();
    dotGeo.setAttribute('position', new THREE.Float32BufferAttribute(dotPositions, 3));
    dotGeo.setAttribute('color', new THREE.Float32BufferAttribute(dotColors, 3));
    const dotMat = new THREE.PointsMaterial({
      size: 0.026,
      vertexColors: true,
      transparent: true,
      opacity: 0.92,
    });
    globeGroup.add(new THREE.Points(dotGeo, dotMat));

    // 4. Country Pin Beacons + Elevated 3D Copper Logistics Arcs from Miami HQ
    const hqPin = COUNTRY_PINS[0];
    const hqPos = latLonToVec3(hqPin.lat, hqPin.lon, GLOBE_R * 1.022);
    const pinMeshes = {};
    const arcPackets = [];

    COUNTRY_PINS.forEach((pin) => {
      const pos = latLonToVec3(pin.lat, pin.lon, GLOBE_R * 1.024);
      const beaconGeo = new THREE.SphereGeometry(pin.highlight ? 0.036 : 0.024, 16, 16);
      const beaconMat = new THREE.MeshBasicMaterial({
        color: pin.highlight === 'hq' ? 0xd68a50 : 0xffffff,
      });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.copy(pos);
      globeGroup.add(beacon);

      // Minimal ring halo around pin
      const ringGeo = new THREE.RingGeometry(0.044, 0.056, 24);
      const ringMat = new THREE.MeshBasicMaterial({
        color: pin.highlight === 'hq' ? 0xd68a50 : 0xe7c7a4,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: pin.highlight ? 0.85 : 0.4,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.lookAt(pos.clone().multiplyScalar(2));
      globeGroup.add(ring);

      pinMeshes[pin.id] = { beacon, ring, pos, pin };

      if (pin.id !== 'us') {
        const mid = hqPos.clone().add(pos).multiplyScalar(0.5);
        const dist = hqPos.distanceTo(pos);
        mid.normalize().multiplyScalar(GLOBE_R + 0.14 + dist * 0.24);
        const curve = new THREE.QuadraticBezierCurve3(hqPos, mid, pos);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(36));
        const arcMat = new THREE.LineBasicMaterial({
          color: pin.highlight === 'showroom' ? 0xd68a50 : 0x6ea0ba,
          transparent: true,
          opacity: pin.highlight === 'showroom' ? 0.72 : 0.24,
        });
        globeGroup.add(new THREE.Line(arcGeo, arcMat));

        const pulseGeo = new THREE.SphereGeometry(0.016, 10, 10);
        const pulseMat = new THREE.MeshBasicMaterial({
          color: 0xe7a570,
          transparent: true,
          opacity: 0.9,
        });
        const pulse = new THREE.Mesh(pulseGeo, pulseMat);
        globeGroup.add(pulse);
        arcPackets.push({ curve, pulse, speed: 0.22 + (pin.id.charCodeAt(0) % 5) * 0.04, t: Math.random(), arcMat, id: pin.id });
      }
    });

    // Helper: compute target Euler rotation so selected country faces viewer smoothly
    const getTargetRot = (pin) => {
      // Because latLonToVec3 puts lon=-180 at +X, center Americas cleanly toward +Z:
      const targetRotY = THREE.MathUtils.degToRad(-pin.lon - 90);
      const targetRotX = THREE.MathUtils.degToRad(pin.lat * 0.45);
      return { x: targetRotX, y: targetRotY };
    };

    const initialTarget = getTargetRot(hqPin);
    globeGroup.rotation.set(initialTarget.x, initialTarget.y, 0);

    // Interactive pointer drag state (no scroll hijack)
    let pointerDown = false;
    let lastX = 0;
    let lastY = 0;
    let dragOffsetX = 0;
    let dragOffsetY = 0;
    let dragTimeout = null;

    const el = renderer.domElement;
    const onDown = (e) => {
      pointerDown = true;
      setIsDragging(true);
      lastX = e.clientX;
      lastY = e.clientY;
      if (dragTimeout) clearTimeout(dragTimeout);
    };
    const onMove = (e) => {
      if (!pointerDown) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      dragOffsetY += dx * 0.006;
      dragOffsetX = THREE.MathUtils.clamp(dragOffsetX + dy * 0.005, -0.55, 0.55);
    };
    const onUp = () => {
      if (!pointerDown) return;
      pointerDown = false;
      setIsDragging(false);
      dragTimeout = setTimeout(() => {
        dragOffsetX *= 0.2;
        dragOffsetY *= 0.2;
      }, 2800);
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 430;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const dt = Math.min(clock.getDelta(), 0.05);

      const sel = COUNTRY_PINS.find((p) => p.id === selectedIdRef.current) || hqPin;
      const baseRot = getTargetRot(sel);
      const idleSway = pointerDown ? 0 : Math.sin(elapsed * 0.35) * 0.06;

      if (!pointerDown) {
        dragOffsetX = THREE.MathUtils.lerp(dragOffsetX, 0, 0.02);
        dragOffsetY = THREE.MathUtils.lerp(dragOffsetY, 0, 0.02);
      }

      globeGroup.rotation.y = THREE.MathUtils.lerp(
        globeGroup.rotation.y,
        baseRot.y + dragOffsetY + idleSway,
        0.075
      );
      globeGroup.rotation.x = THREE.MathUtils.lerp(
        globeGroup.rotation.x,
        baseRot.x + dragOffsetX,
        0.075
      );

      // Pulse active country pin & ring
      Object.values(pinMeshes).forEach(({ beacon, ring, pin }) => {
        const isActive = pin.id === sel.id;
        const scale = isActive ? 1.45 + Math.sin(elapsed * 4) * 0.2 : pin.highlight ? 1.15 : 0.95;
        beacon.scale.setScalar(scale);
        beacon.material.color.setHex(
          isActive ? 0xd68a50 : pin.highlight === 'hq' ? 0xe7a570 : 0xffffff
        );
        ring.scale.setScalar(isActive ? 1.55 + Math.sin(elapsed * 3.5) * 0.22 : 1);
        ring.material.opacity = isActive ? 0.95 : pin.highlight ? 0.55 : 0.22;
      });

      // Animate glowing cargo/trade packets along 3D arcs
      arcPackets.forEach((pkt) => {
        const activeArc = pkt.id === sel.id;
        pkt.t = (pkt.t + (dt || 0.016) * (activeArc ? 0.45 : pkt.speed)) % 1;
        pkt.pulse.position.copy(pkt.curve.getPoint(pkt.t));
        pkt.pulse.scale.setScalar(activeArc ? 1.55 : 0.9);
        pkt.arcMat.opacity = activeArc ? 0.88 : pkt.id === 'co' ? 0.55 : 0.2;
        pkt.arcMat.color.setHex(activeArc ? 0xd68a50 : pkt.id === 'co' ? 0xe7a570 : 0x5c8fa8);
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      if (dragTimeout) clearTimeout(dragTimeout);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="rounded-[28px] bg-[#101f29] border border-white/10 p-4 sm:p-6 shadow-[0_28px_70px_rgba(10,22,30,0.28)] text-white">
      <div className="grid grid-cols-1 lg:grid-cols-[1.22fr_0.78fr] gap-6 items-stretch">
        {/* Interactive 3D Architectural Globe Stage */}
        <div
          className="relative min-h-[380px] sm:min-h-[450px] rounded-[22px] overflow-hidden border border-white/10 flex flex-col justify-between"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #19364a 0%, #0d1d28 65%, #09141c 100%)',
          }}
        >
          {/* Minimalist Architectural Top Telemetry HUD */}
          <div className="relative z-10 flex items-center justify-between gap-3 px-5 pt-4 pointer-events-none">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono uppercase tracking-[0.18em] text-[#e7a570]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d68a50] animate-pulse" />
              <span>{isEs ? '10 Países · Red 3D' : '10 Countries · 3D Atlas'}</span>
            </div>
            <span className="text-[11px] font-mono text-[#9cb0bc]">{activePin.coordsLabel}</span>
          </div>

          {/* WebGL 3D Canvas */}
          <div
            ref={canvasWrapRef}
            className={`absolute inset-0 w-full h-full touch-none select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            aria-label={isEs ? 'Globo 3D interactivo de las Américas' : 'Interactive 3D Globe of the Americas'}
          />

          {/* Bottom Floating Minimalist Active Location Pill */}
          <div className="relative z-10 flex flex-wrap items-end justify-between gap-3 px-5 pb-4 pointer-events-none">
            <div className="rounded-2xl bg-[#0a1720]/80 backdrop-blur-md border border-white/12 px-4 py-2.5">
              <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#d68a50]">
                {isEs ? activePin.roleEs : activePin.roleEn}
              </p>
              <p className="font-heading font-bold text-base text-white mt-0.5">
                {isEs ? activePin.es : activePin.en}
              </p>
            </div>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#8aa1af] font-semibold bg-[#0a1720]/65 px-3 py-1.5 rounded-full border border-white/10">
              {isEs ? 'Arrastra para rotar en 3D' : 'Drag to orbit 3D'}
            </span>
          </div>
        </div>

        {/* Right Side: Minimalist Country Matrix + HQ & Showroom Cards */}
        <div className="flex flex-col justify-between gap-4">
          <div className="grid grid-cols-2 gap-2">
            {COUNTRY_PINS.map((pin) => {
              const active = pin.id === activePin.id;
              return (
                <button
                  key={pin.id}
                  type="button"
                  onMouseEnter={() => setSelectedId(pin.id)}
                  onClick={() => setSelectedId(pin.id)}
                  className={`text-left px-3.5 py-2.5 rounded-xl border text-xs font-semibold transition-all cursor-pointer flex items-center justify-between gap-2 ${
                    active
                      ? 'bg-[#d68a50] text-white border-[#d68a50] shadow-[0_8px_22px_rgba(214,138,80,0.35)]'
                      : 'bg-white/[0.04] text-[#d4dce1] border-white/10 hover:border-[#d68a50]/60 hover:bg-white/[0.08]'
                  }`}
                >
                  <span className="truncate">{isEs ? pin.es : pin.en}</span>
                  {pin.highlight && (
                    <span
                      className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                        active ? 'bg-white' : 'bg-[#d68a50]'
                      }`}
                    />
                  )}
                </button>
              );
            })}
          </div>

          <div className="space-y-3">
            <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-1">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] font-bold text-[#d68a50]">
                <span>{bi.home.presence.hqLabel}</span>
                <span className="font-mono text-[#8aa1af]">HQ · 01</span>
              </div>
              <p className="font-heading font-bold text-base text-white">
                {bi.home.presence.hqTitle}
              </p>
              <p className="text-xs text-[#9cb0bc] leading-relaxed">
                {bi.home.presence.hqDesc}
              </p>
            </div>

            <div className="rounded-2xl bg-white/[0.05] border border-white/10 p-4 space-y-1">
              <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] font-bold text-[#e7a570]">
                <span>{bi.home.presence.showroomLabel}</span>
                <span className="font-mono text-[#8aa1af]">SR · 02</span>
              </div>
              <p className="font-heading font-bold text-base text-white">
                {bi.home.presence.showroomTitle}
              </p>
              <p className="text-xs text-[#9cb0bc] leading-relaxed">
                {bi.home.presence.showroomDesc}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
