import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { afterDraw, createCompassDialTexture, createGlobeTextures, detectSoftwareGl } from './webglUtils';

interface Compass3DProps {
  targetBearingDeg?: number;
}

export default function Compass3D({ targetBearingDeg = 318 }: Compass3DProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const bearingRef = useRef(targetBearingDeg);
  bearingRef.current = targetBearingDeg;

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 460;

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 0.25, 6.1);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isSoftwareGl,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTex = pmremGenerator.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    pmremGenerator.dispose();

    // Warm key + cool sky hemisphere fill + rim sparkle
    scene.add(new THREE.HemisphereLight(0x9bc8ff, 0x0f1f3d, 0.9));

    const keyLight = new THREE.DirectionalLight(0xfff1cf, 2.5);
    keyLight.position.set(4.5, 5, 5.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0x5ea2ff, 1.3);
    fillLight.position.set(-4, 1.5, 3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xf6da8a, 2.2, 12);
    rimLight.position.set(-2.2, 2.8, 3.2);
    scene.add(rimLight);

    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    const dialTex = createCompassDialTexture(maxAniso);
    const miniGlobeTex = createGlobeTextures(maxAniso);

    // Metallic brass/gold PBR finishes
    const brushedGold = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#dfbc66'),
      metalness: 0.94,
      roughness: 0.2,
      clearcoat: 0.55,
      clearcoatRoughness: 0.18,
    });

    const satinGold = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#c89f42'),
      metalness: 0.88,
      roughness: 0.34,
    });

    const polishedGold = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#f7e4a8'),
      metalness: 0.96,
      roughness: 0.12,
    });

    const steelMat = new THREE.MeshStandardMaterial({
      color: new THREE.Color('#b6c8e0'),
      metalness: 0.9,
      roughness: 0.24,
    });

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    // Tilt compass slightly toward viewer like Reference Image #2
    const compassGroup = new THREE.Group();
    compassGroup.rotation.set(Math.PI / 2 - 0.16, 0, -0.06);
    rootGroup.add(compassGroup);

    // 1. Sculpted Lathe-turned brass casing profile
    const profile: THREE.Vector2[] = [
      new THREE.Vector2(0.0, -0.34),
      new THREE.Vector2(1.42, -0.34),
      new THREE.Vector2(1.58, -0.26),
      new THREE.Vector2(1.66, -0.08),
      new THREE.Vector2(1.68, 0.16),
      new THREE.Vector2(1.61, 0.26),
      new THREE.Vector2(1.52, 0.28),
      new THREE.Vector2(1.44, 0.22),
      new THREE.Vector2(1.41, 0.04),
      new THREE.Vector2(0.0, 0.04),
    ];
    const bodyGeo = new THREE.LatheGeometry(profile, 72);
    const bodyMesh = new THREE.Mesh(bodyGeo, brushedGold);
    compassGroup.add(bodyMesh);

    // 2. Stepped outer bezel rim & inner chapter collar
    const bezelGeo = new THREE.TorusGeometry(1.56, 0.078, 20, 96);
    const bezelMesh = new THREE.Mesh(bezelGeo, polishedGold);
    bezelMesh.rotation.x = Math.PI / 2;
    bezelMesh.position.y = 0.22;
    compassGroup.add(bezelMesh);

    const innerBezelGeo = new THREE.TorusGeometry(1.38, 0.036, 16, 96);
    const innerBezel = new THREE.Mesh(innerBezelGeo, satinGold);
    innerBezel.rotation.x = Math.PI / 2;
    innerBezel.position.y = 0.12;
    compassGroup.add(innerBezel);

    // 3. Top pocket-watch crown stem & bail ring
    const crownStemGeo = new THREE.CylinderGeometry(0.18, 0.22, 0.28, 24);
    const crownStem = new THREE.Mesh(crownStemGeo, satinGold);
    crownStem.position.set(0, -0.02, -1.78);
    crownStem.rotation.x = Math.PI / 2;
    compassGroup.add(crownStem);

    const crownKnobGeo = new THREE.CylinderGeometry(0.24, 0.24, 0.14, 24);
    const crownKnob = new THREE.Mesh(crownKnobGeo, polishedGold);
    crownKnob.position.set(0, -0.02, -1.94);
    crownKnob.rotation.x = Math.PI / 2;
    compassGroup.add(crownKnob);

    const bailGeo = new THREE.TorusGeometry(0.36, 0.055, 16, 48);
    const bailRing = new THREE.Mesh(bailGeo, polishedGold);
    bailRing.position.set(0, -0.02, -2.26);
    bailRing.rotation.x = Math.PI / 2;
    compassGroup.add(bailRing);

    // 4. Deep Royal Navy Compass Dial Face
    const dialGeo = new THREE.CircleGeometry(1.4, 72);
    const dialMat = new THREE.MeshStandardMaterial({
      map: dialTex,
      roughness: 0.42,
      metalness: 0.18,
      emissive: new THREE.Color('#0c214a'),
      emissiveIntensity: 0.35,
    });
    const dialMesh = new THREE.Mesh(dialGeo, dialMat);
    dialMesh.rotation.x = -Math.PI / 2;
    dialMesh.position.y = 0.06;
    compassGroup.add(dialMesh);

    // 5. Sculpted 3D Faceted Diamond Compass Needle
    const needleGroup = new THREE.Group();
    needleGroup.position.y = 0.14;
    compassGroup.add(needleGroup);

    const northGeo = new THREE.ConeGeometry(0.16, 1.18, 4);
    northGeo.scale(1, 1, 0.38);
    northGeo.rotateX(-Math.PI / 2);
    northGeo.translate(0, 0, -0.59);
    const northNeedle = new THREE.Mesh(northGeo, polishedGold);
    needleGroup.add(northNeedle);

    const southGeo = new THREE.ConeGeometry(0.15, 1.02, 4);
    southGeo.scale(1, 1, 0.38);
    southGeo.rotateX(Math.PI / 2);
    southGeo.translate(0, 0, 0.51);
    const southNeedle = new THREE.Mesh(southGeo, steelMat);
    needleGroup.add(southNeedle);

    // Center pivot pin cap
    const capGeo = new THREE.CylinderGeometry(0.12, 0.15, 0.09, 24);
    const capMesh = new THREE.Mesh(capGeo, brushedGold);
    capMesh.position.y = 0.025;
    needleGroup.add(capMesh);

    const jewelGeo = new THREE.SphereGeometry(0.065, 16, 12);
    const jewelMesh = new THREE.Mesh(jewelGeo, polishedGold);
    jewelMesh.position.y = 0.065;
    needleGroup.add(jewelMesh);

    // 6. Optical Domed Sapphire Glass Crystal (non-transmissive fallback on software GL)
    const glassGeo = new THREE.SphereGeometry(1.44, 48, 24, 0, Math.PI * 2, 0, Math.PI * 0.28);
    glassGeo.scale(1, 0.32, 1);
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color('#dceaff'),
      roughness: 0.06,
      metalness: 0.05,
      transparent: true,
      opacity: isSoftwareGl ? 0.18 : 0.22,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      depthWrite: false,
    });
    const glassMesh = new THREE.Mesh(glassGeo, glassMat);
    glassMesh.position.y = 0.04;
    glassMesh.renderOrder = 3;
    compassGroup.add(glassMesh);

    // 7. Sweeping Golden Orbital Rings & 3 Orbiting Miniature Globes (Ref #2!)
    const outerOrbit = new THREE.Group();
    outerOrbit.rotation.set(0.32, -0.22, -0.28);
    const orbitTubeGeo = new THREE.TorusGeometry(2.38, 0.011, 10, 128);
    const orbitLineMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#efd383'),
      transparent: true,
      opacity: 0.72,
    });
    const orbitTube = new THREE.Mesh(orbitTubeGeo, orbitLineMat);
    orbitTube.rotation.x = Math.PI / 2;
    outerOrbit.add(orbitTube);
    rootGroup.add(outerOrbit);

    const secondaryOrbit = new THREE.Group();
    secondaryOrbit.rotation.set(-0.42, 0.35, 0.34);
    const orbitTube2 = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.007, 8, 128), orbitLineMat);
    orbitTube2.rotation.x = Math.PI / 2;
    secondaryOrbit.add(orbitTube2);
    rootGroup.add(secondaryOrbit);

    const miniMat = new THREE.MeshStandardMaterial({
      map: miniGlobeTex.colorMap,
      emissiveMap: miniGlobeTex.emissiveMap,
      emissive: new THREE.Color('#e8c872'),
      emissiveIntensity: 0.35,
      roughness: 0.42,
      metalness: 0.22,
    });

    const miniGlobes = [
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.24, 24, 20), miniMat), parent: outerOrbit, radius: 2.38, speed: 0.32, phase: 0.4 },
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.17, 24, 20), miniMat), parent: outerOrbit, radius: 2.38, speed: 0.32, phase: 3.4 },
      { mesh: new THREE.Mesh(new THREE.SphereGeometry(0.2, 24, 20), miniMat), parent: secondaryOrbit, radius: 2.15, speed: -0.26, phase: 1.9 },
    ];
    miniGlobes.forEach((m) => m.parent.add(m.mesh));

    // Track pointer subtly for immersive depth
    let pointerX = 0;
    let pointerY = 0;
    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (rect.width === 0) return;
      pointerX = THREE.MathUtils.clamp(((e.clientX - rect.left) / rect.width - 0.5) * 2, -1.2, 1.2);
      pointerY = THREE.MathUtils.clamp(((e.clientY - rect.top) / rect.height - 0.5) * 2, -1.2, 1.2);
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 480;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;
    let disposed = false;
    let currentNeedleAngle = 0;
    let needleVelocity = 0;

    const setTimer = (id: number) => {
      frameId = id;
    };

    const tick = () => {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      // Gentle float & mouse-parallax tilt on compass body
      rootGroup.position.y = Math.sin(elapsed * 1.1) * 0.07;
      compassGroup.rotation.x = THREE.MathUtils.damp(
        compassGroup.rotation.x,
        Math.PI / 2 - 0.14 + pointerY * 0.12,
        4.2,
        delta,
      );
      compassGroup.rotation.z = THREE.MathUtils.damp(
        compassGroup.rotation.z,
        -0.08 - pointerX * 0.18,
        4.2,
        delta,
      );

      // Spring-damper compass needle smoothly homing toward destination bearing
      const targetRad = -THREE.MathUtils.degToRad(bearingRef.current) + Math.sin(elapsed * 1.9) * 0.035;
      const stiffness = 18;
      const damping = 5.2;
      let diff = targetRad - currentNeedleAngle;
      // Shortest angular wrap
      diff = ((diff + Math.PI) % (Math.PI * 2)) - Math.PI;
      if (diff < -Math.PI) diff += Math.PI * 2;
      const accel = diff * stiffness - needleVelocity * damping;
      needleVelocity += accel * delta;
      currentNeedleAngle += needleVelocity * delta;
      needleGroup.rotation.y = currentNeedleAngle;

      // Orbit mini satellite globes
      for (let i = 0; i < miniGlobes.length; i++) {
        const g = miniGlobes[i];
        const a = g.phase + elapsed * g.speed;
        g.mesh.position.set(Math.cos(a) * g.radius, 0, Math.sin(a) * g.radius);
        g.mesh.rotation.y = elapsed * 0.55 + i;
      }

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
      window.removeEventListener('pointermove', onPointerMove);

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
      dialTex.dispose();
      miniGlobeTex.colorMap.dispose();
      miniGlobeTex.roughnessMap.dispose();
      miniGlobeTex.emissiveMap.dispose();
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
      className="relative h-[340px] w-full sm:h-[420px] lg:h-[480px] select-none"
      aria-label="Interactive 3D golden compass pointing toward your selected study destination"
    />
  );
}
