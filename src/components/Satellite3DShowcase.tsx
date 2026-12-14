import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Globe,
  Satellite,
  Radio,
  RotateCcw,
  Activity,
  Pause,
  Play,
} from 'lucide-react';
import { useReducedMotion } from '../hooks/useReducedMotion';

export type ModelVariant = 'earth' | 'satellite' | 'terminal';

interface ModelSpec {
  id: ModelVariant;
  label: string;
  subtitle: string;
  icon: typeof Globe;
  telemetry: {
    altitude: string;
    signalGain: string;
    activeLinks: string;
    latency: string;
  };
}

const MODEL_SPECS: ModelSpec[] = [
  {
    id: 'earth',
    label: '2K Earth & LEO Mesh',
    subtitle: 'Photorealistic 2K globe with live orbital crosslinks & ground beams',
    icon: Globe,
    telemetry: {
      altitude: '1,080 km LEO',
      signalGain: '+20 dB (100×)',
      activeLinks: '18 Live Beams',
      latency: '3.6 ms RF',
    },
  },
  {
    id: 'satellite',
    label: 'NavLink Block-II',
    subtitle: 'Carbon-gold bus, dual solar wings & phased-array L/C-band emitter',
    icon: Satellite,
    telemetry: {
      altitude: '55° Inclination',
      signalGain: '42 dBW EIRP',
      activeLinks: '4 Optical Crosslinks',
      latency: '< 10 ns Holdover',
    },
  },
  {
    id: 'terminal',
    label: 'NavLink Terminal',
    subtitle: 'Phased-array ground receiver locking onto overhead LEO passes',
    icon: Radio,
    telemetry: {
      altitude: 'Ground Station',
      signalGain: '58 dB-Hz C/N0',
      activeLinks: '6 Satellites Locked',
      latency: '< 2 cm RTK Fix',
    },
  },
];

function createSatelliteMesh(): THREE.Group {
  const sat = new THREE.Group();

  // Core carbon-fiber bus
  const busGeo = new THREE.BoxGeometry(0.95, 0.72, 1.15);
  const busMat = new THREE.MeshStandardMaterial({
    color: 0x181f2c,
    metalness: 0.75,
    roughness: 0.35,
  });
  const bus = new THREE.Mesh(busGeo, busMat);
  sat.add(bus);

  // Gold Kapton thermal foil panels
  const foilGeo = new THREE.BoxGeometry(0.98, 0.56, 0.72);
  const foilMat = new THREE.MeshStandardMaterial({
    color: 0xd4a243,
    metalness: 0.88,
    roughness: 0.28,
  });
  const foil = new THREE.Mesh(foilGeo, foilMat);
  sat.add(foil);

  // Phased array antenna dish (bottom)
  const dishGeo = new THREE.CylinderGeometry(0.42, 0.48, 0.14, 24);
  const dishMat = new THREE.MeshStandardMaterial({
    color: 0x0f172a,
    metalness: 0.6,
    roughness: 0.3,
    emissive: 0x004d5a,
    emissiveIntensity: 0.5,
  });
  const dish = new THREE.Mesh(dishGeo, dishMat);
  dish.position.y = -0.44;
  sat.add(dish);

  // Cyan emitter ring
  const ringGeo = new THREE.TorusGeometry(0.36, 0.03, 12, 36);
  const ringMat = new THREE.MeshBasicMaterial({ color: 0x00e5ff });
  const ring = new THREE.Mesh(ringGeo, ringMat);
  ring.rotation.x = Math.PI / 2;
  ring.position.y = -0.52;
  sat.add(ring);

  // Twin Solar Array Wings
  const wingMat = new THREE.MeshStandardMaterial({
    color: 0x0a2540,
    metalness: 0.85,
    roughness: 0.2,
    emissive: 0x00334e,
    emissiveIntensity: 0.4,
  });
  const frameMat = new THREE.MeshStandardMaterial({
    color: 0x64748b,
    metalness: 0.8,
    roughness: 0.3,
  });

  [-1, 1].forEach((side) => {
    const wingGroup = new THREE.Group();
    const panel = new THREE.Mesh(
      new THREE.BoxGeometry(2.3, 0.04, 0.76),
      wingMat
    );
    const strut = new THREE.Mesh(
      new THREE.CylinderGeometry(0.035, 0.035, 0.45, 8),
      frameMat
    );
    strut.rotation.z = Math.PI / 2;
    strut.position.x = -side * 1.15;

    const trim = new THREE.Mesh(
      new THREE.BoxGeometry(2.34, 0.055, 0.8),
      new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        wireframe: true,
        transparent: true,
        opacity: 0.25,
      })
    );

    wingGroup.add(panel, strut, trim);
    wingGroup.position.x = side * 1.75;
    sat.add(wingGroup);
  });

  // Optical crosslink turret (top)
  const turret = new THREE.Mesh(
    new THREE.SphereGeometry(0.18, 16, 16),
    new THREE.MeshStandardMaterial({
      color: 0xe2e8f0,
      metalness: 0.9,
      roughness: 0.15,
    })
  );
  turret.position.set(0, 0.48, 0.25);
  sat.add(turret);

  return sat;
}

function createGroundTerminalMesh(): THREE.Group {
  const terminal = new THREE.Group();

  // Base pedestal
  const base = new THREE.Mesh(
    new THREE.CylinderGeometry(1.05, 1.3, 0.32, 32),
    new THREE.MeshStandardMaterial({
      color: 0x111723,
      metalness: 0.7,
      roughness: 0.4,
    })
  );
  base.position.y = -1.25;
  terminal.add(base);

  // Cyan status ring on base
  const statusRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.08, 0.025, 12, 48),
    new THREE.MeshBasicMaterial({ color: 0x00e5ff })
  );
  statusRing.rotation.x = Math.PI / 2;
  statusRing.position.y = -1.08;
  terminal.add(statusRing);

  // Mast
  const mast = new THREE.Mesh(
    new THREE.CylinderGeometry(0.18, 0.24, 1.1, 16),
    new THREE.MeshStandardMaterial({
      color: 0x334155,
      metalness: 0.8,
      roughness: 0.3,
    })
  );
  mast.position.y = -0.58;
  terminal.add(mast);

  // Phased array dome
  const dome = new THREE.Mesh(
    new THREE.SphereGeometry(0.82, 32, 20, 0, Math.PI * 2, 0, Math.PI * 0.55),
    new THREE.MeshStandardMaterial({
      color: 0xeef2f8,
      metalness: 0.25,
      roughness: 0.35,
      transparent: true,
      opacity: 0.92,
    })
  );
  dome.position.y = -0.15;
  terminal.add(dome);

  // Inner phased-array grid core
  const core = new THREE.Mesh(
    new THREE.CylinderGeometry(0.64, 0.64, 0.12, 24),
    new THREE.MeshStandardMaterial({
      color: 0x00e5ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.7,
      metalness: 0.9,
      roughness: 0.2,
    })
  );
  core.position.y = -0.05;
  terminal.add(core);

  return terminal;
}

export function Satellite3DShowcase() {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [activeModel, setActiveModel] = useState<ModelVariant>('earth');
  const [linksEnabled, setLinksEnabled] = useState(true);
  const [autoRotate, setAutoRotate] = useState(true);
  const [texturesLoaded, setTexturesLoaded] = useState(false);

  const activeModelRef = useRef<ModelVariant>(activeModel);
  const linksEnabledRef = useRef<boolean>(linksEnabled);
  const autoRotateRef = useRef<boolean>(autoRotate);
  const swapProgressRef = useRef<number>(1);
  const resetRotationRef = useRef<boolean>(false);

  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    activeModelRef.current = activeModel;
    swapProgressRef.current = 0;
  }, [activeModel]);

  useEffect(() => {
    linksEnabledRef.current = linksEnabled;
  }, [linksEnabled]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 720;
    const height = container.clientHeight || 480;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.7, 6.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xb8d4ff, 0.65);
    scene.add(ambientLight);

    const sunLight = new THREE.DirectionalLight(0xffffff, 2.4);
    sunLight.position.set(6, 3, 5);
    scene.add(sunLight);

    const cyanRimLight = new THREE.DirectionalLight(0x00e5ff, 1.35);
    cyanRimLight.position.set(-5, -2, -4);
    scene.add(cyanRimLight);

    // Background 3D Starfield
    const starPositions = new Float32Array(450 * 3);
    for (let i = 0; i < 450; i++) {
      const r = 18 + Math.random() * 14;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPositions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      starPositions[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta);
      starPositions[i * 3 + 2] = r * Math.cos(phi);
    }
    const starsGeo = new THREE.BufferGeometry();
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
    const starsMat = new THREE.PointsMaterial({
      color: 0xcbe8ff,
      size: 0.06,
      transparent: true,
      opacity: 0.65,
    });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    // Master Interactive Pivot Group
    const pivotGroup = new THREE.Group();
    scene.add(pivotGroup);

    // ==========================================
    // MODEL 1: 2K Photorealistic Earth & LEO Mesh
    // ==========================================
    const earthGroup = new THREE.Group();
    pivotGroup.add(earthGroup);

    const textureLoader = new THREE.TextureLoader();
    const baseTexPath = '/23-earth_photorealistic_2k/Textures/';
    let loadedCount = 0;
    const onTexLoad = () => {
      loadedCount += 1;
      if (loadedCount >= 2) setTexturesLoaded(true);
    };

    const diffuseMap = textureLoader.load(`${baseTexPath}Diffuse_2K.png`, onTexLoad);
    diffuseMap.colorSpace = THREE.SRGBColorSpace;
    const bumpMap = textureLoader.load(`${baseTexPath}Bump_2K.png`, onTexLoad);
    const oceanMask = textureLoader.load(`${baseTexPath}Ocean_Mask_2K.png`);
    const nightLights = textureLoader.load(`${baseTexPath}Night_lights_2K.png`);
    nightLights.colorSpace = THREE.SRGBColorSpace;
    const cloudsMap = textureLoader.load(`${baseTexPath}Clouds_2K.png`);

    const earthMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.75, 64, 64),
      new THREE.MeshStandardMaterial({
        map: diffuseMap,
        bumpMap: bumpMap,
        bumpScale: 0.03,
        roughnessMap: oceanMask,
        roughness: 0.72,
        metalness: 0.12,
        emissiveMap: nightLights,
        emissive: new THREE.Color(0x38bdf8),
        emissiveIntensity: 0.38,
      })
    );
    earthGroup.add(earthMesh);

    const cloudsMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.78, 48, 48),
      new THREE.MeshStandardMaterial({
        map: cloudsMap,
        transparent: true,
        opacity: 0.42,
        depthWrite: false,
      })
    );
    earthGroup.add(cloudsMesh);

    // Atmospheric cyan rim glow
    const atmosphereMesh = new THREE.Mesh(
      new THREE.SphereGeometry(1.86, 48, 48),
      new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.085,
        side: THREE.BackSide,
      })
    );
    earthGroup.add(atmosphereMesh);

    // 3 Inclined Orbital Planes with Orbiting Satellites + Animated Connection Beams
    const orbitalPlanes = [
      { tiltX: 0.55, tiltZ: 0.2, radius: 2.38, speed: 0.45, phase: 0 },
      { tiltX: -0.6, tiltZ: 0.85, radius: 2.46, speed: 0.38, phase: 2.1 },
      { tiltX: 0.15, tiltZ: -0.75, radius: 2.32, speed: 0.52, phase: 4.2 },
    ];

    const satNodes: Array<{
      mesh: THREE.Group;
      plane: (typeof orbitalPlanes)[number];
      offset: number;
      worldPos: THREE.Vector3;
    }> = [];

    orbitalPlanes.forEach((plane) => {
      const ringGeo = new THREE.TorusGeometry(plane.radius, 0.006, 8, 96);
      const ringMat = new THREE.MeshBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.22,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.set(Math.PI / 2 + plane.tiltX, 0, plane.tiltZ);
      earthGroup.add(ring);

      [0, Math.PI].forEach((offset) => {
        const satNode = createSatelliteMesh();
        satNode.scale.setScalar(0.11);
        earthGroup.add(satNode);
        satNodes.push({
          mesh: satNode,
          plane,
          offset,
          worldPos: new THREE.Vector3(),
        });
      });
    });

    // Ground Station Beacons on Earth's Surface (attach to earthMesh so they rotate with Earth)
    const groundCoords = [
      { lat: 37.5, lon: -122.3 }, // San Mateo
      { lat: 47.3, lon: 8.5 }, // Zurich
      { lat: 35.6, lon: 139.7 }, // Tokyo
      { lat: 1.3, lon: 103.8 }, // Singapore
      { lat: -23.5, lon: -46.6 }, // Sao Paulo
    ];
    const groundBeacons: THREE.Mesh[] = [];
    groundCoords.forEach(({ lat, lon }) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const r = 1.76;
      const beacon = new THREE.Mesh(
        new THREE.SphereGeometry(0.036, 12, 12),
        new THREE.MeshBasicMaterial({ color: 0x00e5ff })
      );
      beacon.position.set(
        -r * Math.sin(phi) * Math.cos(theta),
        r * Math.cos(phi),
        r * Math.sin(phi) * Math.sin(theta)
      );
      earthMesh.add(beacon);
      groundBeacons.push(beacon);
    });

    // Dynamic Link Lines & Traveling Signal Pulses for Earth Mode
    const earthLinksGroup = new THREE.Group();
    earthGroup.add(earthLinksGroup);
    const maxLinks = 8;
    const linkLines: Array<{
      line: THREE.Line;
      pulse: THREE.Mesh;
      positions: Float32Array;
    }> = [];

    for (let i = 0; i < maxLinks; i++) {
      const positions = new Float32Array(6);
      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      const line = new THREE.Line(
        geo,
        new THREE.LineBasicMaterial({
          color: 0x00e5ff,
          transparent: true,
          opacity: 0.68,
        })
      );
      const pulse = new THREE.Mesh(
        new THREE.SphereGeometry(0.032, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xffffff })
      );
      earthLinksGroup.add(line, pulse);
      linkLines.push({ line, pulse, positions });
    }

    // ==========================================
    // MODEL 2: NavLink Block-II Spacecraft
    // ==========================================
    const spacecraftGroup = new THREE.Group();
    const heroSat = createSatelliteMesh();
    heroSat.scale.setScalar(1.05);
    spacecraftGroup.add(heroSat);

    // Animated Downlink Cone + Signal Wave Rings
    const coneGeo = new THREE.ConeGeometry(1.45, 2.5, 32, 1, true);
    const coneMat = new THREE.MeshBasicMaterial({
      color: 0x00e5ff,
      transparent: true,
      opacity: 0.14,
      side: THREE.DoubleSide,
      wireframe: true,
    });
    const downlinkCone = new THREE.Mesh(coneGeo, coneMat);
    downlinkCone.position.y = -1.78;
    spacecraftGroup.add(downlinkCone);

    const satWaveRings: THREE.Mesh[] = [];
    for (let i = 0; i < 3; i++) {
      const wr = new THREE.Mesh(
        new THREE.RingGeometry(0.45, 0.49, 36),
        new THREE.MeshBasicMaterial({
          color: 0x00e5ff,
          transparent: true,
          opacity: 0.65,
          side: THREE.DoubleSide,
        })
      );
      wr.rotation.x = Math.PI / 2;
      spacecraftGroup.add(wr);
      satWaveRings.push(wr);
    }
    spacecraftGroup.visible = false;
    pivotGroup.add(spacecraftGroup);

    // ==========================================
    // MODEL 3: NavLink Ground Terminal + Pass Lock
    // ==========================================
    const terminalGroup = new THREE.Group();
    const terminalMesh = createGroundTerminalMesh();
    terminalGroup.add(terminalMesh);

    const overheadSat = createSatelliteMesh();
    overheadSat.scale.setScalar(0.24);
    terminalGroup.add(overheadSat);

    const terminalBeamPos = new Float32Array(6);
    const terminalBeamGeo = new THREE.BufferGeometry();
    terminalBeamGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(terminalBeamPos, 3)
    );
    const terminalBeam = new THREE.Line(
      terminalBeamGeo,
      new THREE.LineBasicMaterial({
        color: 0x00e5ff,
        transparent: true,
        opacity: 0.9,
      })
    );
    terminalGroup.add(terminalBeam);

    const terminalPulse = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 12, 12),
      new THREE.MeshBasicMaterial({ color: 0xffffff })
    );
    terminalGroup.add(terminalPulse);

    terminalGroup.visible = false;
    pivotGroup.add(terminalGroup);

    // Pointer Drag Orbit Interaction
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let targetRotX = 0.15;
    let targetRotY = 0;

    const handlePointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };
    };
    const handlePointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevPointer.x;
      const dy = e.clientY - prevPointer.y;
      targetRotY += dx * 0.008;
      targetRotX = Math.max(-0.9, Math.min(0.9, targetRotX + dy * 0.006));
      prevPointer = { x: e.clientX, y: e.clientY };
    };
    const handlePointerUp = () => {
      isDragging = false;
    };

    const domEl = renderer.domElement;
    domEl.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);

    // Resize handling
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 720;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Animation Loop
    let rafId = 0;
    const clock = new THREE.Clock();
    const tmpVec = new THREE.Vector3();
    const beaconWorld = new THREE.Vector3();
    const euler = new THREE.Euler();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (resetRotationRef.current) {
        targetRotX = 0.15;
        targetRotY = 0;
        resetRotationRef.current = false;
      }

      if (autoRotateRef.current && !isDragging && !prefersReducedMotion) {
        targetRotY += 0.0028;
      }

      pivotGroup.rotation.x += (targetRotX - pivotGroup.rotation.x) * 0.08;
      pivotGroup.rotation.y += (targetRotY - pivotGroup.rotation.y) * 0.08;

      // Smooth Model Swap Transition Animation
      if (swapProgressRef.current < 1) {
        swapProgressRef.current = Math.min(1, swapProgressRef.current + 0.06);
      }
      const easeOut = 1 - Math.pow(1 - swapProgressRef.current, 3);
      const swapScale = prefersReducedMotion ? 1 : 0.72 + 0.28 * easeOut;

      const currentMode = activeModelRef.current;
      earthGroup.visible = currentMode === 'earth';
      spacecraftGroup.visible = currentMode === 'satellite';
      terminalGroup.visible = currentMode === 'terminal';

      // Earth Mode Animation
      if (currentMode === 'earth') {
        earthGroup.scale.setScalar(swapScale);
        if (!prefersReducedMotion) {
          earthMesh.rotation.y = elapsed * 0.06;
          cloudsMesh.rotation.y = elapsed * 0.082;
        }

        // Update Satellite Orbit Positions
        satNodes.forEach((node) => {
          const angle =
            (prefersReducedMotion ? 0 : elapsed * node.plane.speed) +
            node.plane.phase +
            node.offset;
          const x = Math.cos(angle) * node.plane.radius;
          const z = Math.sin(angle) * node.plane.radius;
          tmpVec.set(x, 0, z);
          euler.set(node.plane.tiltX, 0, node.plane.tiltZ);
          tmpVec.applyEuler(euler);
          node.mesh.position.copy(tmpVec);
          node.mesh.lookAt(0, 0, 0);
          node.worldPos.copy(tmpVec);
        });

        // Update Satellite-to-Ground & Inter-Satellite Link Beams
        earthLinksGroup.visible = linksEnabledRef.current;
        if (linksEnabledRef.current) {
          let linkIdx = 0;
          // Ground-to-Satellite links (nearest satellites)
          earthMesh.updateMatrixWorld();
          for (let g = 0; g < groundBeacons.length && linkIdx < 5; g++) {
            groundBeacons[g].getWorldPosition(beaconWorld);
            // Transform world pos into earthGroup local space
            earthGroup.worldToLocal(beaconWorld);

            let bestSat = satNodes[0];
            let bestDist = Infinity;
            for (const s of satNodes) {
              const d = beaconWorld.distanceTo(s.worldPos);
              if (d < bestDist) {
                bestDist = d;
                bestSat = s;
              }
            }

            const linkObj = linkLines[linkIdx];
            linkObj.positions[0] = beaconWorld.x;
            linkObj.positions[1] = beaconWorld.y;
            linkObj.positions[2] = beaconWorld.z;
            linkObj.positions[3] = bestSat.worldPos.x;
            linkObj.positions[4] = bestSat.worldPos.y;
            linkObj.positions[5] = bestSat.worldPos.z;
            linkObj.line.geometry.attributes.position.needsUpdate = true;
            linkObj.line.visible = true;

            const t = (elapsed * 1.4 + linkIdx * 0.25) % 1;
            linkObj.pulse.position.lerpVectors(beaconWorld, bestSat.worldPos, t);
            linkObj.pulse.visible = !prefersReducedMotion;
            linkIdx += 1;
          }

          // Inter-satellite crosslinks
          for (let s = 0; s < 3 && linkIdx < maxLinks; s++) {
            const a = satNodes[s];
            const b = satNodes[(s + 2) % satNodes.length];
            const linkObj = linkLines[linkIdx];
            linkObj.positions[0] = a.worldPos.x;
            linkObj.positions[1] = a.worldPos.y;
            linkObj.positions[2] = a.worldPos.z;
            linkObj.positions[3] = b.worldPos.x;
            linkObj.positions[4] = b.worldPos.y;
            linkObj.positions[5] = b.worldPos.z;
            linkObj.line.geometry.attributes.position.needsUpdate = true;
            linkObj.line.visible = true;

            const t = (elapsed * 1.9 + linkIdx * 0.3) % 1;
            linkObj.pulse.position.lerpVectors(a.worldPos, b.worldPos, t);
            linkObj.pulse.visible = !prefersReducedMotion;
            linkIdx += 1;
          }
        }
      }

      // Spacecraft Mode Animation
      if (currentMode === 'satellite') {
        spacecraftGroup.scale.setScalar(swapScale);
        spacecraftGroup.position.y = prefersReducedMotion
          ? 0.25
          : 0.25 + Math.sin(elapsed * 1.2) * 0.1;

        downlinkCone.visible = linksEnabledRef.current;
        satWaveRings.forEach((wr, i) => {
          wr.visible = linksEnabledRef.current;
          if (!linksEnabledRef.current) return;
          const phase = ((elapsed * 0.75 + i / 3) % 1);
          wr.position.y = -0.58 - phase * 2.1;
          wr.scale.setScalar(0.5 + phase * 2.2);
          (wr.material as THREE.MeshBasicMaterial).opacity =
            (1 - phase) * 0.65;
        });
      }

      // Ground Terminal Mode Animation
      if (currentMode === 'terminal') {
        terminalGroup.scale.setScalar(swapScale);
        const passAngle = prefersReducedMotion ? 0.5 : Math.sin(elapsed * 0.55) * 1.1;
        overheadSat.position.set(
          Math.sin(passAngle) * 2.2,
          1.75 + Math.cos(passAngle) * 0.35,
          Math.cos(passAngle * 0.6) * 0.7
        );
        overheadSat.lookAt(0, -0.05, 0);

        terminalBeam.visible = linksEnabledRef.current;
        terminalPulse.visible = linksEnabledRef.current && !prefersReducedMotion;
        if (linksEnabledRef.current) {
          terminalBeamPos[0] = 0;
          terminalBeamPos[1] = 0.05;
          terminalBeamPos[2] = 0;
          terminalBeamPos[3] = overheadSat.position.x;
          terminalBeamPos[4] = overheadSat.position.y;
          terminalBeamPos[5] = overheadSat.position.z;
          terminalBeamGeo.attributes.position.needsUpdate = true;

          const t = (elapsed * 1.7) % 1;
          terminalPulse.position.lerpVectors(
            new THREE.Vector3(0, 0.05, 0),
            overheadSat.position,
            t
          );
        }
      }

      stars.rotation.y = elapsed * 0.01;
      renderer.render(scene, camera);
      rafId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      domEl.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
      renderer.dispose();
      if (domEl.parentNode === container) {
        container.removeChild(domEl);
      }
    };
  }, [prefersReducedMotion]);

  const currentSpec =
    MODEL_SPECS.find((m) => m.id === activeModel) ?? MODEL_SPECS[0];

  return (
    <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#080b12]">
      {/* Top Bar: Model Swap Selector */}
      <div className="flex flex-col justify-between gap-4 border-b border-white/10 px-6 py-5 lg:flex-row lg:items-center lg:px-8">
        <div>
          <p className="text-xs font-semibold tracking-[0.2em] text-[#00e5ff] uppercase">
            Interactive 3D Hardware &amp; Link Lab
          </p>
          <p className="mt-1 text-sm text-[#9aa4b2]">
            Drag to orbit in 3D, swap spacecraft models, and inspect live
            satellite-to-ground links.
          </p>
        </div>

        {/* Model Swap Buttons */}
        <div
          role="tablist"
          aria-label="3D model selector"
          className="flex flex-wrap gap-2"
        >
          {MODEL_SPECS.map((spec) => {
            const Icon = spec.icon;
            const isActive = activeModel === spec.id;
            return (
              <button
                key={spec.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveModel(spec.id)}
                className={`relative inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                  isActive
                    ? 'border-[#00e5ff]/60 bg-[#00e5ff]/15 text-[#00e5ff]'
                    : 'border-white/10 bg-white/[0.03] text-[#9aa4b2] hover:border-white/25 hover:text-[#eef2f8]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{spec.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3D Canvas Viewport */}
      <div className="relative h-[420px] w-full bg-[radial-gradient(circle_at_center,rgba(0,229,255,0.09)_0%,#06080d_70%)] sm:h-[520px]">
        <div
          ref={mountRef}
          className="h-full w-full cursor-grab active:cursor-grabbing"
          aria-label={`Interactive 3D view of ${currentSpec.label}`}
        />

        {/* Loading indicator while 2K textures stream */}
        {activeModel === 'earth' && !texturesLoaded && (
          <div className="pointer-events-none absolute top-4 left-6 rounded-full border border-white/10 bg-[#06080d]/80 px-3 py-1 text-xs text-[#9aa4b2] backdrop-blur-md">
            Loading 2K Earth textures...
          </div>
        )}

        {/* Top-Right Quick Controls */}
        <div className="absolute top-4 right-4 flex items-center gap-2 sm:top-6 sm:right-6">
          <button
            type="button"
            onClick={() => setLinksEnabled((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium backdrop-blur-md transition-colors ${
              linksEnabled
                ? 'border-[#00e5ff]/50 bg-[#00e5ff]/15 text-[#00e5ff]'
                : 'border-white/15 bg-[#06080d]/80 text-[#9aa4b2]'
            }`}
          >
            <Activity className="h-3.5 w-3.5" />
            <span>{linksEnabled ? 'Sat Links: ON' : 'Sat Links: OFF'}</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate((prev) => !prev)}
            aria-label={autoRotate ? 'Pause auto rotation' : 'Resume auto rotation'}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#06080d]/80 text-[#eef2f8] backdrop-blur-md transition-colors hover:border-[#00e5ff] hover:text-[#00e5ff]"
          >
            {autoRotate ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              resetRotationRef.current = true;
            }}
            aria-label="Reset camera view"
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-[#06080d]/80 text-[#eef2f8] backdrop-blur-md transition-colors hover:border-[#00e5ff] hover:text-[#00e5ff]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Bottom Animated Telemetry Strip on Swap */}
        <div className="pointer-events-none absolute right-4 bottom-4 left-4 sm:right-6 sm:bottom-6 sm:left-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentSpec.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? undefined : { opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-[#06080d]/85 p-4 backdrop-blur-xl md:flex-row md:items-center md:px-6"
            >
              <div>
                <h3 className="font-display text-base font-semibold text-[#eef2f8]">
                  {currentSpec.label}
                </h3>
                <p className="text-xs text-[#9aa4b2]">{currentSpec.subtitle}</p>
              </div>

              <div className="grid grid-cols-2 gap-4 sm:grid-cols-4 sm:gap-6">
                <div>
                  <p className="text-[10px] tracking-wider text-[#647084] uppercase">
                    Regime
                  </p>
                  <p className="font-display text-xs font-semibold text-[#eef2f8]">
                    {currentSpec.telemetry.altitude}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-wider text-[#647084] uppercase">
                    Signal
                  </p>
                  <p className="font-display text-xs font-semibold text-[#00e5ff]">
                    {currentSpec.telemetry.signalGain}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-wider text-[#647084] uppercase">
                    Topology
                  </p>
                  <p className="font-display text-xs font-semibold text-[#eef2f8]">
                    {currentSpec.telemetry.activeLinks}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] tracking-wider text-[#647084] uppercase">
                    Performance
                  </p>
                  <p className="font-display text-xs font-semibold text-[#eef2f8]">
                    {currentSpec.telemetry.latency}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

