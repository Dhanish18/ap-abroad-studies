import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { DESTINATIONS } from '../../data/studyData';
import { afterDraw, createGlobeTextures, detectSoftwareGl, latLonToVec3 } from './webglUtils';

interface HeroGlobe3DProps {
  selectedDestinationId?: string;
  scrollProgress?: number;
}

/**
 * Builds a multi-part 3D graduation cap (mortarboard, skullcap crown, button,
 * cord, and hanging tassel) matching Reference Image #4.
 */
function createGraduationCap(goldMat: THREE.MeshPhysicalMaterial, brightGoldMat: THREE.MeshStandardMaterial): THREE.Group {
  const cap = new THREE.Group();

  // 1. Beveled diamond mortarboard
  const boardGeo = new THREE.BoxGeometry(0.28, 0.022, 0.28);
  const board = new THREE.Mesh(boardGeo, goldMat);
  board.position.y = 0.068;
  board.rotation.y = Math.PI / 4;
  cap.add(board);

  // 2. Inner recessed rim beneath board
  const trimGeo = new THREE.BoxGeometry(0.23, 0.012, 0.23);
  const trim = new THREE.Mesh(trimGeo, brightGoldMat);
  trim.position.y = 0.053;
  trim.rotation.y = Math.PI / 4;
  cap.add(trim);

  // 3. Fitted skullcap cylinder
  const crownGeo = new THREE.CylinderGeometry(0.088, 0.098, 0.078, 16);
  const crown = new THREE.Mesh(crownGeo, goldMat);
  crown.position.y = 0.018;
  cap.add(crown);

  // 4. Top center button
  const btnGeo = new THREE.CylinderGeometry(0.022, 0.024, 0.016, 12);
  const btn = new THREE.Mesh(btnGeo, brightGoldMat);
  btn.position.y = 0.084;
  cap.add(btn);

  // 5. Draped tassel cord along board edge
  const cordCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 0.088, 0),
    new THREE.Vector3(0.085, 0.086, 0.015),
    new THREE.Vector3(0.155, 0.074, 0.028),
    new THREE.Vector3(0.168, 0.005, 0.03),
  ]);
  const cordGeo = new THREE.TubeGeometry(cordCurve, 14, 0.007, 8, false);
  const cord = new THREE.Mesh(cordGeo, brightGoldMat);
  cap.add(cord);

  // 6. Hanging tassel bell
  const tasselGeo = new THREE.ConeGeometry(0.024, 0.072, 10);
  const tassel = new THREE.Mesh(tasselGeo, brightGoldMat);
  tassel.position.set(0.168, -0.028, 0.03);
  cap.add(tassel);

  return cap;
}

const _vecA = new THREE.Vector3();
const _vecB = new THREE.Vector3();
const _mid = new THREE.Vector3();
const _dummy = new THREE.Object3D();

export default function HeroGlobe3D({ scrollProgress = 0 }: HeroGlobe3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const scrollRef = useRef(scrollProgress);
  scrollRef.current = scrollProgress;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 520;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.35, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    // Procedural studio reflections for gold & glossy ocean
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Balanced warm/cool lighting rig
    const hemiLight = new THREE.HemisphereLight(0x8ec5ff, 0x10213d, 0.95);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xfff1cf, 2.3);
    keyLight.position.set(5, 4, 6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x5da9ff, 1.45);
    rimLight.position.set(-5, 2, -4);
    scene.add(rimLight);

    const goldBounce = new THREE.PointLight(0xe8c872, 1.6, 12);
    goldBounce.position.set(-2.5, -2.5, 3.2);
    scene.add(goldBounce);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const { colorMap, roughnessMap, emissiveMap } = createGlobeTextures(maxAniso);

    // Root turntable group
    const globeAssembly = new THREE.Group();
    scene.add(globeAssembly);

    // Inner spinning planet group
    const planetGroup = new THREE.Group();
    globeAssembly.add(planetGroup);

    // 1. Primary Earth Sphere
    const globeRadius = 1.56;
    const earthGeo = new THREE.SphereGeometry(globeRadius, 64, 48);
    const earthMat = new THREE.MeshStandardMaterial({
      map: colorMap,
      roughnessMap,
      roughness: 0.72,
      metalness: 0.24,
      emissiveMap,
      emissive: new THREE.Color('#f0ce74'),
      emissiveIntensity: 0.58,
      envMapIntensity: 0.85,
    });
    const earthMesh = new THREE.Mesh(earthGeo, earthMat);
    planetGroup.add(earthMesh);

    // 2. Fresnel Atmospheric Halo Shell
    const atmoGeo = new THREE.SphereGeometry(globeRadius * 1.075, 48, 36);
    const atmoMat = new THREE.ShaderMaterial({
      uniforms: {
        uColor: { value: new THREE.Color('#4b97ff') },
        uGold: { value: new THREE.Color('#f1cf74') },
      },
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
          vNormal = normalize(normalMatrix * normal);
          vViewDir = normalize(-mvPos.xyz);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform vec3 uColor;
        uniform vec3 uGold;
        varying vec3 vNormal;
        varying vec3 vViewDir;
        void main() {
          float rim = 1.0 - max(dot(vNormal, vViewDir), 0.0);
          float glow = pow(rim, 2.8) * 0.85;
          vec3 col = mix(uColor, uGold, pow(rim, 4.2) * 0.35);
          gl_FragColor = vec4(col, glow);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.FrontSide,
    });
    const atmoMesh = new THREE.Mesh(atmoGeo, atmoMat);
    globeAssembly.add(atmoMesh);

    // Brushed gold PBR material for rings, arcs, pins, and graduation caps
    const goldMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#e6c268'),
      metalness: 0.92,
      roughness: 0.22,
      clearcoat: 0.45,
      clearcoatRoughness: 0.2,
    });

    const brightGoldMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f7e4a8'),
      emissive: new THREE.Color('#c89d3e'),
      emissiveIntensity: 0.45,
      metalness: 0.82,
      roughness: 0.24,
    });

    const arcMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#f6df99'),
      transparent: true,
      opacity: 0.78,
    });

    // 3. Great-circle Geodesic Arcs & Hub Beacons connecting major study destinations
    const hubCoords = DESTINATIONS.map((d) => d.coords);
    const arcPairs: Array<[number, number]> = [
      [0, 2], // London <-> New York
      [0, 1], // London <-> Paris
      [1, 4], // Paris <-> Sydney
      [2, 3], // New York <-> Toronto
      [5, 6], // Berlin <-> Tokyo
      [0, 7], // London <-> Zurich
      [6, 4], // Tokyo <-> Sydney
    ];

    const beaconGeo = new THREE.SphereGeometry(0.036, 14, 12);
    const beaconRingGeo = new THREE.TorusGeometry(0.068, 0.008, 8, 24);
    const beaconQuat = new THREE.Quaternion();
    const up = new THREE.Vector3(0, 0, 1);

    hubCoords.forEach((coord) => {
      const pos = latLonToVec3(coord.lat, coord.lon, globeRadius + 0.015, _vecA);
      const pin = new THREE.Mesh(beaconGeo, brightGoldMat);
      pin.position.copy(pos);
      planetGroup.add(pin);

      const halo = new THREE.Mesh(beaconRingGeo, arcMat);
      halo.position.copy(pos);
      beaconQuat.setFromUnitVectors(up, pos.clone().normalize());
      halo.quaternion.copy(beaconQuat);
      planetGroup.add(halo);
    });

    arcPairs.forEach(([aIdx, bIdx]) => {
      const a = latLonToVec3(hubCoords[aIdx].lat, hubCoords[aIdx].lon, globeRadius + 0.01, new THREE.Vector3());
      const b = latLonToVec3(hubCoords[bIdx].lat, hubCoords[bIdx].lon, globeRadius + 0.01, new THREE.Vector3());
      const dist = a.distanceTo(b);
      _mid.copy(a).add(b).multiplyScalar(0.5).normalize().multiplyScalar(globeRadius + 0.24 + dist * 0.16);
      const curve = new THREE.QuadraticBezierCurve3(a, _mid, b);
      const tubeGeo = new THREE.TubeGeometry(curve, 36, 0.01, 6, false);
      const arcMesh = new THREE.Mesh(tubeGeo, arcMat);
      planetGroup.add(arcMesh);
    });

    // 4. Sweeping Golden Orbital Rings
    const orbitGroupA = new THREE.Group();
    orbitGroupA.rotation.set(0.32, -0.18, 0.24);
    const ringGeoA = new THREE.TorusGeometry(2.14, 0.016, 12, 128);
    const ringMeshA = new THREE.Mesh(ringGeoA, goldMat);
    ringMeshA.rotation.x = Math.PI / 2;
    orbitGroupA.add(ringMeshA);
    globeAssembly.add(orbitGroupA);

    const orbitGroupB = new THREE.Group();
    orbitGroupB.rotation.set(-0.36, 0.28, -0.22);
    const ringGeoB = new THREE.TorusGeometry(2.42, 0.009, 10, 128);
    const ringMeshB = new THREE.Mesh(ringGeoB, brightGoldMat);
    ringMeshB.rotation.x = Math.PI / 2;
    orbitGroupB.add(ringMeshB);
    globeAssembly.add(orbitGroupB);

    // 5. Composite 3D Graduation Caps orbiting along both golden rings
    const capOrbiters: Array<{ group: THREE.Group; radius: number; speed: number; phase: number; parent: THREE.Group }> = [];
    const capConfigs = [
      { parent: orbitGroupA, radius: 2.14, speed: 0.24, phase: 0.6 },
      { parent: orbitGroupA, radius: 2.14, speed: 0.24, phase: 3.7 },
      { parent: orbitGroupB, radius: 2.42, speed: -0.18, phase: 1.85 },
      { parent: orbitGroupB, radius: 2.42, speed: -0.18, phase: 5.0 },
    ];
    capConfigs.forEach((cfg) => {
      const cap = createGraduationCap(goldMat, brightGoldMat);
      cap.scale.setScalar(1.05);
      cfg.parent.add(cap);
      capOrbiters.push({ group: cap, ...cfg });
    });

    // 6. Instanced golden orbital sparkle dust
    const sparkCount = 96;
    const sparkGeo = new THREE.OctahedronGeometry(0.022, 0);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#faeab4'),
      transparent: true,
      opacity: 0.85,
    });
    const sparkles = new THREE.InstancedMesh(sparkGeo, sparkMat, sparkCount);
    const sparkParams = Array.from({ length: sparkCount }, (_, i) => ({
      radius: 1.9 + ((i * 73) % 100) / 85,
      theta: (i / sparkCount) * Math.PI * 2,
      yOffset: (((i * 37) % 100) / 100 - 0.5) * 1.65,
      scale: 0.4 + ((i * 19) % 100) / 110,
      speed: 0.08 + ((i * 29) % 100) / 700,
    }));
    sparkles.frustumCulled = false;
    globeAssembly.add(sparkles);

    // Orient globe initially so Europe, Africa, and Americas edge are visible (matching Ref #4)
    planetGroup.rotation.y = -0.7;
    planetGroup.rotation.x = 0.22;

    // Interactive pointer drag & parallax without hijacking vertical scroll
    let isDragging = false;
    let lastX = 0;
    let targetDragRotY = 0;
    let currentDragRotY = 0;
    let pointerX = 0;
    let pointerY = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      lastX = e.clientX;
      container.style.cursor = 'grabbing';
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointerX = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      pointerY = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      if (isDragging) {
        const dx = e.clientX - lastX;
        targetDragRotY += dx * 0.008;
        lastX = e.clientX;
      }
    };
    const onPointerUp = () => {
      isDragging = false;
      container.style.cursor = 'grab';
    };

    container.style.cursor = 'grab';
    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('pointerup', onPointerUp, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 560;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;

    const setTimer = (id: number) => {
      frameId = id;
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      currentDragRotY = THREE.MathUtils.damp(currentDragRotY, targetDragRotY, 5.5, delta);
      const scrollTilt = scrollRef.current * 0.35;

      // Gentle auto-rotation + drag + scroll coupling
      planetGroup.rotation.y = -0.68 + elapsed * 0.14 + currentDragRotY + scrollRef.current * 1.1;
      globeAssembly.rotation.x = THREE.MathUtils.damp(
        globeAssembly.rotation.x,
        pointerY * 0.1 + scrollTilt * 0.4,
        4.0,
        delta,
      );
      globeAssembly.rotation.y = THREE.MathUtils.damp(
        globeAssembly.rotation.y,
        pointerX * 0.14,
        4.0,
        delta,
      );

      // Gentle orbital bobbing
      globeAssembly.position.y = Math.sin(elapsed * 0.9) * 0.06 - scrollRef.current * 0.18;

      // Orbit graduation caps along the tilted gold rings
      for (let i = 0; i < capOrbiters.length; i++) {
        const orb = capOrbiters[i];
        const a = orb.phase + elapsed * orb.speed;
        orb.group.position.set(
          Math.cos(a) * orb.radius,
          Math.sin(elapsed * 1.7 + i) * 0.08,
          Math.sin(a) * orb.radius,
        );
        orb.group.rotation.y = -a + Math.PI / 2;
        orb.group.rotation.z = Math.sin(elapsed * 1.3 + i) * 0.18;
      }

      // Orbit instanced golden sparks
      for (let i = 0; i < sparkCount; i++) {
        const p = sparkParams[i];
        const a = p.theta + elapsed * p.speed;
        _vecB.set(
          Math.cos(a) * p.radius,
          p.yOffset + Math.sin(elapsed * 1.4 + i) * 0.06,
          Math.sin(a) * p.radius,
        );
        const pulse = 0.65 + 0.35 * Math.sin(elapsed * 2.4 + i * 1.7);
        _dummy.position.copy(_vecB);
        _dummy.rotation.set(elapsed * 0.8 + i, elapsed * 0.6, 0);
        _dummy.scale.setScalar(p.scale * pulse);
        _dummy.updateMatrix();
        sparkles.setMatrixAt(i, _dummy.matrix);
      }
      sparkles.instanceMatrix.needsUpdate = true;

      renderer.render(scene, camera);
      if (isSoftwareGl) {
        afterDraw(renderer, tick, setTimer);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    };

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      ro.disconnect();
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);

      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      colorMap.dispose();
      roughnessMap.dispose();
      emissiveMap.dispose();
      envTex.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="relative h-[380px] w-full sm:h-[460px] lg:h-[520px] select-none touch-pan-y"
      aria-label="Interactive 3D globe showing global partner university hubs and orbiting graduation caps"
    />
  );
}
