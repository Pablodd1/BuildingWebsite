'use client';

import { useState, useEffect, useRef } from 'react';
import * as THREE from 'three';
import americasCountries from '../../static_data/americas_countries.json';
import { useLanguage } from '../../utils/LanguageContext';

const COUNTRY_PINS = [
  {
    id: 'us',
    iso: 'US',
    es: 'Estados Unidos',
    en: 'United States',
    cityLabel: 'Doral, Miami (HQ)',
    roleEs: 'Sede & Showroom · Doral, Miami',
    roleEn: 'Headquarters & Showroom · Doral, Miami',
    coordsLabel: '25.81° N · 80.32° W',
    lat: 25.81,
    lon: -80.32,
    highlight: 'hq',
  },
  {
    id: 'mx',
    iso: 'MX',
    es: 'México',
    en: 'Mexico',
    cityLabel: 'México',
    roleEs: 'Red Comercial Activa',
    roleEn: 'Active Distribution Network',
    coordsLabel: '19.43° N · 99.13° W',
    lat: 19.43,
    lon: -99.13,
  },
  {
    id: 'gt',
    iso: 'GT',
    es: 'Guatemala',
    en: 'Guatemala',
    cityLabel: 'Guatemala',
    roleEs: 'Distribución & Proyectos',
    roleEn: 'Distribution & Projects',
    coordsLabel: '14.63° N · 90.51° W',
    lat: 14.63,
    lon: -90.51,
  },
  {
    id: 'sv',
    iso: 'SV',
    es: 'El Salvador',
    en: 'El Salvador',
    cityLabel: 'El Salvador',
    roleEs: 'Distribución & Proyectos',
    roleEn: 'Distribution & Projects',
    coordsLabel: '13.69° N · 89.22° W',
    lat: 13.69,
    lon: -89.22,
  },
  {
    id: 'hn',
    iso: 'HN',
    es: 'Honduras',
    en: 'Honduras',
    cityLabel: 'Honduras',
    roleEs: 'Distribución & Proyectos',
    roleEn: 'Distribution & Projects',
    coordsLabel: '14.07° N · 87.19° W',
    lat: 14.07,
    lon: -87.19,
  },
  {
    id: 'do',
    iso: 'DO',
    es: 'República Dominicana',
    en: 'Dominican Republic',
    cityLabel: 'Rep. Dominicana',
    roleEs: 'Hub Caribe',
    roleEn: 'Caribbean Trade Hub',
    coordsLabel: '18.49° N · 69.93° W',
    lat: 18.49,
    lon: -69.93,
  },
  {
    id: 'co',
    iso: 'CO',
    es: 'Colombia',
    en: 'Colombia',
    cityLabel: 'Medellín (Showroom)',
    roleEs: 'Showroom Aliado · Medellín',
    roleEn: 'Partner Showroom · Medellín',
    coordsLabel: '6.24° N · 75.58° W',
    lat: 6.24,
    lon: -75.58,
    highlight: 'showroom',
  },
  {
    id: 've',
    iso: 'VE',
    es: 'Venezuela',
    en: 'Venezuela',
    cityLabel: 'Venezuela',
    roleEs: 'Red Comercial Activa',
    roleEn: 'Active Distribution Network',
    coordsLabel: '10.48° N · 66.90° W',
    lat: 10.48,
    lon: -66.9,
  },
  {
    id: 'ec',
    iso: 'EC',
    es: 'Ecuador',
    en: 'Ecuador',
    cityLabel: 'Ecuador',
    roleEs: 'Distribución & Proyectos',
    roleEn: 'Distribution & Projects',
    coordsLabel: '0.18° S · 78.47° W',
    lat: -0.18,
    lon: -78.47,
  },
  {
    id: 'pe',
    iso: 'PE',
    es: 'Perú',
    en: 'Peru',
    cityLabel: 'Perú',
    roleEs: 'Distribución & Proyectos',
    roleEn: 'Distribution & Projects',
    coordsLabel: '12.05° S · 77.04° W',
    lat: -12.05,
    lon: -77.04,
  },
];

const ACTIVE_ISO_SET = new Set(COUNTRY_PINS.map((p) => p.iso));

function pointInRing(lon, lat, ring) {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    if (yi > lat !== yj > lat && lon < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-12) + xi) {
      inside = !inside;
    }
  }
  return inside;
}

function findAmericasCountryAt(lon, lat) {
  for (const feat of americasCountries) {
    if (feat.iso === 'GL') continue;
    const polys = feat.type === 'Polygon' ? [feat.coordinates] : feat.coordinates;
    for (const poly of polys) {
      if (pointInRing(lon, lat, poly[0])) {
        let inHole = false;
        for (let h = 1; h < poly.length; h++) {
          if (pointInRing(lon, lat, poly[h])) {
            inHole = true;
            break;
          }
        }
        if (!inHole) return feat.iso;
      }
    }
  }
  return null;
}

/**
 * Exact spherical projection centered on (lat=0, lon=0) facing +Z:
 *   x = R * cos(lat) * sin(lon)
 *   y = R * sin(lat)
 *   z = R * cos(lat) * cos(lon)
 * Nested groups: spinGroup.rotation.y = -lonRad inside tiltGroup.rotation.x = +latRad
 * brings ANY (lat, lon) dead-center to +Z with North straight up (+Y).
 */
function latLonToVec3(lat, lon, radius) {
  const latR = THREE.MathUtils.degToRad(lat);
  const lonR = THREE.MathUtils.degToRad(lon);
  const cosLat = Math.cos(latR);
  return new THREE.Vector3(
    radius * cosLat * Math.sin(lonR),
    radius * Math.sin(latR),
    radius * cosLat * Math.cos(lonR)
  );
}

export default function AmericasMap() {
  const { isEs, bi } = useLanguage();
  const [selectedId, setSelectedId] = useState('us');
  const [isDragging, setIsDragging] = useState(false);

  const canvasWrapRef = useRef(null);
  const hqLabelRef = useRef(null);
  const showroomLabelRef = useRef(null);
  const activeLabelRef = useRef(null);

  const selectedIdRef = useRef('us');
  selectedIdRef.current = selectedId;

  const activePin = COUNTRY_PINS.find((c) => c.id === selectedId) || COUNTRY_PINS[0];

  useEffect(() => {
    const container = canvasWrapRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    const width = container.clientWidth || 560;
    const height = container.clientHeight || 450;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.1);

    const tiltGroup = new THREE.Group();
    const spinGroup = new THREE.Group();
    tiltGroup.add(spinGroup);
    scene.add(tiltGroup);

    const GLOBE_R = 1.68;

    // 1. Matte Architectural Midnight-Slate Globe Sphere
    const sphereGeo = new THREE.SphereGeometry(GLOBE_R, 64, 64);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x0d1f2c,
      transparent: true,
      opacity: 0.98,
    });
    spinGroup.add(new THREE.Mesh(sphereGeo, sphereMat));

    // Rim Aura
    const haloGeo = new THREE.SphereGeometry(GLOBE_R * 1.032, 48, 48);
    const haloMat = new THREE.MeshBasicMaterial({
      color: 0xd68a50,
      transparent: true,
      opacity: 0.08,
      side: THREE.BackSide,
    });
    spinGroup.add(new THREE.Mesh(haloGeo, haloMat));

    // 2. Subtle Architectural Graticule restricted to Americas Meridians (-170°W to -30°W)
    const gratMat = new THREE.LineBasicMaterial({
      color: 0x5c8fa8,
      transparent: true,
      opacity: 0.14,
    });
    for (let lat = -50; lat <= 70; lat += 20) {
      const pts = [];
      for (let lon = -165; lon <= -30; lon += 4) {
        pts.push(latLonToVec3(lat, lon, GLOBE_R * 1.003));
      }
      spinGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gratMat));
    }
    for (let lon = -150; lon <= -30; lon += 20) {
      const pts = [];
      for (let lat = -56; lat <= 72; lat += 4) {
        pts.push(latLonToVec3(lat, lon, GLOBE_R * 1.003));
      }
      spinGroup.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), gratMat));
    }

    // 3. Truthful Natural Earth 110m Country Borders (Americas ONLY — no other continents!)
    const countryBorderGroups = {};
    const contextBorderMat = new THREE.LineBasicMaterial({
      color: 0x527a92,
      transparent: true,
      opacity: 0.42,
    });

    americasCountries.forEach((feat) => {
      if (feat.iso === 'GL') return; // Keep focus tightly on Americas corridor
      const isTarget = ACTIVE_ISO_SET.has(feat.iso);
      const mat = isTarget
        ? new THREE.LineBasicMaterial({
            color: 0xe3be96,
            transparent: true,
            opacity: 0.78,
          })
        : contextBorderMat;

      const polys = feat.type === 'Polygon' ? [feat.coordinates] : feat.coordinates;
      polys.forEach((poly) => {
        const ring = poly[0];
        if (!ring || ring.length < 3) return;
        // Skip extreme far-east wrap fragments (> +160 lon)
        if (ring.some(([lon]) => lon > 0)) return;
        const pts = ring.map(([lon, lat]) =>
          latLonToVec3(lat, lon, GLOBE_R * (isTarget ? 1.008 : 1.004))
        );
        const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), mat);
        spinGroup.add(line);
      });

      if (isTarget) {
        countryBorderGroups[feat.iso] = mat;
      }
    });

    // 4. High-Density Equal-Area Spherical Dot Matrix Strictly Inside Real Americas Polygons
    const americasPtsPos = [];
    const activePtsByIso = {};
    COUNTRY_PINS.forEach((p) => {
      activePtsByIso[p.iso] = [];
    });

    const addSample = (lat, lon, activeOnly = false) => {
      const hitIso = findAmericasCountryAt(lon, lat);
      if (!hitIso) return;
      const isTarget = ACTIVE_ISO_SET.has(hitIso);
      if (activeOnly && !isTarget) return;
      const vec = latLonToVec3(lat, lon, GLOBE_R * (isTarget ? 1.009 : 1.005));
      if (isTarget) {
        activePtsByIso[hitIso].push(vec.x, vec.y, vec.z);
      } else {
        americasPtsPos.push(vec.x, vec.y, vec.z);
      }
    };

    for (let lat = -56; lat <= 72; lat += 1.15) {
      const stepLon = 1.15 / Math.max(0.22, Math.cos((lat * Math.PI) / 180));
      for (let lon = -168; lon <= -34; lon += stepLon) {
        addSample(lat, lon, false);
      }
    }

    // Extra precision fill inside Central America & Caribbean so GT, SV, HN, DO render crisply
    for (let lat = 12; lat <= 21; lat += 0.38) {
      for (let lon = -93; lon <= -68; lon += 0.38) {
        addSample(lat, lon, true);
      }
    }

    // Non-target Americas landmass dots (e.g. Canada, Brazil, Argentina, etc.)
    const contextDotGeo = new THREE.BufferGeometry();
    contextDotGeo.setAttribute('position', new THREE.Float32BufferAttribute(americasPtsPos, 3));
    spinGroup.add(
      new THREE.Points(
        contextDotGeo,
        new THREE.PointsMaterial({
          size: 0.017,
          color: 0x3b637c,
          transparent: true,
          opacity: 0.65,
        })
      )
    );

    // Individual Points layers per active country so the hovered/selected country highlights dynamically
    const countryDotMats = {};
    Object.entries(activePtsByIso).forEach(([iso, arr]) => {
      if (arr.length === 0) return;
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.Float32BufferAttribute(arr, 3));
      const mat = new THREE.PointsMaterial({
        size: 0.022,
        color: 0xd9b896,
        transparent: true,
        opacity: 0.85,
      });
      spinGroup.add(new THREE.Points(geo, mat));
      countryDotMats[iso] = mat;
    });

    // 5. Truthful City/Country Beacons + Elevated 3D Copper Logistics Arcs from Miami HQ
    const hqPin = COUNTRY_PINS[0];
    const hqPos = latLonToVec3(hqPin.lat, hqPin.lon, GLOBE_R * 1.018);
    const pinMeshes = {};
    const clickableTargets = [];
    const arcPackets = [];

    COUNTRY_PINS.forEach((pin) => {
      const pos = latLonToVec3(pin.lat, pin.lon, GLOBE_R * 1.022);
      const beaconGeo = new THREE.SphereGeometry(pin.highlight ? 0.032 : 0.023, 18, 18);
      const beaconMat = new THREE.MeshBasicMaterial({
        color: pin.highlight === 'hq' ? 0xd68a50 : 0xffffff,
      });
      const beacon = new THREE.Mesh(beaconGeo, beaconMat);
      beacon.position.copy(pos);
      beacon.userData = { pinId: pin.id };
      spinGroup.add(beacon);
      clickableTargets.push(beacon);

      // Subtle architectural surface reticle ring
      const ringGeo = new THREE.RingGeometry(0.04, 0.052, 28);
      const ringMat = new THREE.MeshBasicMaterial({
        color: pin.highlight === 'hq' ? 0xd68a50 : 0xe7c7a4,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: pin.highlight ? 0.88 : 0.45,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.position.copy(pos);
      ring.lookAt(pos.clone().multiplyScalar(2));
      spinGroup.add(ring);

      pinMeshes[pin.id] = { beacon, ring, pos, pin };

      if (pin.id !== 'us') {
        const mid = hqPos.clone().add(pos).multiplyScalar(0.5);
        const dist = hqPos.distanceTo(pos);
        mid.normalize().multiplyScalar(GLOBE_R + 0.1 + dist * 0.22);
        const curve = new THREE.QuadraticBezierCurve3(hqPos, mid, pos);
        const arcGeo = new THREE.BufferGeometry().setFromPoints(curve.getPoints(40));
        const arcMat = new THREE.LineBasicMaterial({
          color: pin.highlight === 'showroom' ? 0xd68a50 : 0x6ea0ba,
          transparent: true,
          opacity: pin.highlight === 'showroom' ? 0.72 : 0.26,
        });
        spinGroup.add(new THREE.Line(arcGeo, arcMat));

        const pulseGeo = new THREE.SphereGeometry(0.015, 10, 10);
        const pulseMat = new THREE.MeshBasicMaterial({
          color: 0xe7a570,
          transparent: true,
          opacity: 0.92,
        });
        const pulse = new THREE.Mesh(pulseGeo, pulseMat);
        spinGroup.add(pulse);
        arcPackets.push({
          curve,
          pulse,
          speed: 0.2 + (pin.id.charCodeAt(0) % 4) * 0.04,
          t: Math.random(),
          arcMat,
          id: pin.id,
        });
      }
    });

    // Exact target orientation centering selected country (slightly blended toward Americas hub -80°W, 14°N so continent stays framed!)
    const getTargetAngles = (pin) => {
      const targetLon = pin.lon * 0.65 + -80 * 0.35;
      const targetLat = pin.lat * 0.65 + 12 * 0.35;
      return {
        spinY: -THREE.MathUtils.degToRad(targetLon),
        tiltX: THREE.MathUtils.degToRad(targetLat),
      };
    };

    const startAngles = getTargetAngles(hqPin);
    spinGroup.rotation.y = startAngles.spinY;
    tiltGroup.rotation.x = startAngles.tiltX;

    // Interactive Pointer Drag + Click-to-Select Raycasting
    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();
    let pointerDown = false;
    let movedDist = 0;
    let lastX = 0;
    let lastY = 0;
    let dragSpinOffset = 0;
    let dragTiltOffset = 0;

    const el = renderer.domElement;
    const onDown = (e) => {
      pointerDown = true;
      movedDist = 0;
      setIsDragging(true);
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onMove = (e) => {
      if (!pointerDown) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      movedDist += Math.hypot(dx, dy);
      lastX = e.clientX;
      lastY = e.clientY;
      dragSpinOffset += dx * 0.006;
      dragTiltOffset = THREE.MathUtils.clamp(dragTiltOffset + dy * 0.005, -0.65, 0.65);
    };
    const onUp = (e) => {
      if (!pointerDown) return;
      pointerDown = false;
      setIsDragging(false);

      // Clean tap/click without drag -> raycast 3D pins on globe
      if (movedDist < 6) {
        const rect = el.getBoundingClientRect();
        pointerNdc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNdc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(clickableTargets, false);
        if (hits.length > 0 && hits[0].object.userData?.pinId) {
          dragSpinOffset = 0;
          dragTiltOffset = 0;
          setSelectedId(hits[0].object.userData.pinId);
        }
      }
    };

    el.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 450;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    const projectLabel = (pinObj, domEl) => {
      if (!domEl || !pinObj) return;
      const worldPos = pinObj.pos.clone().applyMatrix4(spinGroup.matrixWorld);
      const facingCamera = worldPos.z > 0.25;
      if (!facingCamera) {
        domEl.style.opacity = '0';
        return;
      }
      const ndc = worldPos.project(camera);
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 450;
      const px = (ndc.x * 0.5 + 0.5) * w;
      const py = (-ndc.y * 0.5 + 0.5) * h;
      domEl.style.transform = `translate(${px}px, ${py}px) translate(10px, -50%)`;
      domEl.style.opacity = '1';
    };

    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      const dt = Math.min(clock.getDelta(), 0.05);

      const sel = COUNTRY_PINS.find((p) => p.id === selectedIdRef.current) || hqPin;
      const base = getTargetAngles(sel);
      const sway = pointerDown ? 0 : Math.sin(elapsed * 0.3) * 0.035;

      if (!pointerDown) {
        dragSpinOffset = THREE.MathUtils.lerp(dragSpinOffset, 0, 0.015);
        dragTiltOffset = THREE.MathUtils.lerp(dragTiltOffset, 0, 0.015);
      }

      spinGroup.rotation.y = THREE.MathUtils.lerp(
        spinGroup.rotation.y,
        base.spinY + dragSpinOffset + sway,
        0.08
      );
      tiltGroup.rotation.x = THREE.MathUtils.lerp(
        tiltGroup.rotation.x,
        base.tiltX + dragTiltOffset,
        0.08
      );

      // Update country polygon highlight brightness
      Object.entries(countryBorderGroups).forEach(([iso, mat]) => {
        const isSel = iso === sel.iso;
        mat.color.setHex(isSel ? 0xd68a50 : 0xe3be96);
        mat.opacity = isSel ? 0.98 : 0.48;
      });
      Object.entries(countryDotMats).forEach(([iso, mat]) => {
        const isSel = iso === sel.iso;
        mat.color.setHex(isSel ? 0xf2b578 : 0xbad0dd);
        mat.size = isSel ? 0.026 : 0.019;
        mat.opacity = isSel ? 0.96 : 0.72;
      });

      // Pulse beacons
      Object.values(pinMeshes).forEach(({ beacon, ring, pin }) => {
        const isActive = pin.id === sel.id;
        const scale = isActive ? 1.45 + Math.sin(elapsed * 4) * 0.2 : pin.highlight ? 1.15 : 0.95;
        beacon.scale.setScalar(scale);
        beacon.material.color.setHex(
          isActive ? 0xd68a50 : pin.highlight === 'hq' ? 0xe7a570 : 0xffffff
        );
        ring.scale.setScalar(isActive ? 1.55 + Math.sin(elapsed * 3.5) * 0.2 : 1);
        ring.material.opacity = isActive ? 0.95 : pin.highlight ? 0.55 : 0.25;
      });

      // Animate cargo/trade route packets
      arcPackets.forEach((pkt) => {
        const activeArc = pkt.id === sel.id;
        pkt.t = (pkt.t + (dt || 0.016) * (activeArc ? 0.48 : pkt.speed)) % 1;
        pkt.pulse.position.copy(pkt.curve.getPoint(pkt.t));
        pkt.pulse.scale.setScalar(activeArc ? 1.55 : 0.9);
        pkt.arcMat.opacity = activeArc ? 0.9 : pkt.id === 'co' ? 0.52 : 0.22;
        pkt.arcMat.color.setHex(activeArc ? 0xd68a50 : pkt.id === 'co' ? 0xe7a570 : 0x5c8fa8);
      });

      spinGroup.updateMatrixWorld(true);
      projectLabel(pinMeshes.us, hqLabelRef.current);
      projectLabel(pinMeshes.co, showroomLabelRef.current);
      if (sel.id !== 'us' && sel.id !== 'co') {
        projectLabel(pinMeshes[sel.id], activeLabelRef.current);
      } else if (activeLabelRef.current) {
        activeLabelRef.current.style.opacity = '0';
      }

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      el.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
    };
  }, []);

  return (
    <div className="rounded-[28px] bg-[#101f29] border border-white/10 p-4 sm:p-6 shadow-[0_28px_70px_rgba(10,22,30,0.28)] text-white">
      <div className="grid grid-cols-1 lg:grid-cols-[1.24fr_0.76fr] gap-6 items-stretch">
        {/* Interactive 3D Architectural Americas Globe Stage */}
        <div
          className="relative min-h-[400px] sm:min-h-[460px] rounded-[22px] overflow-hidden border border-white/10 flex flex-col justify-between"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, #163245 0%, #0d1d28 68%, #09141c 100%)',
          }}
        >
          {/* Minimalist Architectural Top Telemetry HUD */}
          <div className="relative z-20 flex items-center justify-between gap-3 px-5 pt-4 pointer-events-none">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono uppercase tracking-[0.18em] text-[#e7a570]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#d68a50] animate-pulse" />
              <span>{isEs ? 'América · 10 Países' : 'The Americas · 10 Countries'}</span>
            </div>
            <span className="text-[11px] font-mono text-[#9cb0bc]">{activePin.coordsLabel}</span>
          </div>

          {/* WebGL 3D Canvas */}
          <div
            ref={canvasWrapRef}
            className={`absolute inset-0 w-full h-full touch-none select-none ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
            aria-label={isEs ? 'Globo 3D interactivo de América' : 'Interactive 3D Globe of the Americas'}
          />

          {/* Dynamic Screen-Projected Architectural Pin Tags */}
          <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
            <div
              ref={hqLabelRef}
              className="absolute top-0 left-0 transition-opacity duration-200 px-2.5 py-1 rounded-full bg-[#d68a50] text-white text-[10px] font-bold whitespace-nowrap shadow-md"
              style={{ opacity: 0 }}
            >
              Doral, Miami (HQ)
            </div>
            <div
              ref={showroomLabelRef}
              className="absolute top-0 left-0 transition-opacity duration-200 px-2.5 py-1 rounded-full bg-white text-[#142d3d] text-[10px] font-bold whitespace-nowrap shadow-md"
              style={{ opacity: 0 }}
            >
              Medellín (Showroom)
            </div>
            <div
              ref={activeLabelRef}
              className="absolute top-0 left-0 transition-opacity duration-200 px-2.5 py-1 rounded-full bg-[#142d3d]/95 border border-[#d68a50] text-[#e7a570] text-[10px] font-bold whitespace-nowrap shadow-md"
              style={{ opacity: 0 }}
            >
              {isEs ? activePin.es : activePin.en}
            </div>
          </div>

          {/* Bottom Floating Active Country Detail */}
          <div className="relative z-20 flex flex-wrap items-end justify-between gap-3 px-5 pb-4 pointer-events-none">
            <div className="rounded-2xl bg-[#0a1720]/85 backdrop-blur-md border border-white/12 px-4 py-2.5">
              <p className="text-[10px] font-mono uppercase tracking-[0.16em] text-[#d68a50]">
                {isEs ? activePin.roleEs : activePin.roleEn}
              </p>
              <p className="font-heading font-bold text-base text-white mt-0.5">
                {isEs ? activePin.es : activePin.en}
              </p>
            </div>
            <span className="text-[10px] uppercase tracking-[0.18em] text-[#8aa1af] font-semibold bg-[#0a1720]/65 px-3 py-1.5 rounded-full border border-white/10">
              {isEs ? 'Arrastra o haz clic en un pin' : 'Drag or click any 3D pin'}
            </span>
          </div>
        </div>

        {/* Right Side: 10 Country Matrix + HQ & Showroom Cards */}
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
