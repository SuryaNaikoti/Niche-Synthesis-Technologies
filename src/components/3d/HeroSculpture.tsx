import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { RectAreaLightUniformsLib } from 'three/examples/jsm/lights/RectAreaLightUniformsLib.js';

// Pre-allocated scratch helpers to keep the render loop allocation-free
const _targetRot = new THREE.Vector2();
const _currentRot = new THREE.Vector2();

function detectSoftwareGl(): boolean {
  const probeCanvas = document.createElement('canvas');
  const gl = probeCanvas.getContext('webgl2') || probeCanvas.getContext('webgl');
  if (!gl) return true;
  const ext = gl.getExtension('WEBGL_debug_renderer_info');
  const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
  const gpu = String(gl.getParameter(param) || '');
  gl.getExtension('WEBGL_lose_context')?.loseContext();
  return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
}

/**
 * Custom procedural abstract metallic sculpture for the hero section.
 * Built as a multi-part THREE.Group with studio PMREM reflections,
 * subtle pointer interaction, and software-WebGL pacing.
 */
export function HeroSculpture() {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio || 1, 2));
    renderer.setClearColor(0x000000, 0);

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 560;
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    // Procedural studio environment so high-metalness chrome gleams realistically
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 100);
    camera.position.set(0, 0.15, 7.2);

    // Balanced studio lighting rig with cool/cobalt architectural mood
    const hemiLight = new THREE.HemisphereLight(0xdbe8ff, 0x0b0f18, 1.1);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf5f8ff, 2.6);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const blueRim = new THREE.DirectionalLight(0x2864ff, 3.4);
    blueRim.position.set(-5, -2.5, -3.5);
    scene.add(blueRim);

    const cyanAccent = new THREE.PointLight(0x48dfff, 12, 18, 1.6);
    cyanAccent.position.set(3.2, 2.6, 2.8);
    scene.add(cyanAccent);

    if (!isSoftwareGl) {
      RectAreaLightUniformsLib.init();
      const softbox = new THREE.RectAreaLight(0xffffff, 4.5, 4, 1.6);
      softbox.position.set(0, 4.2, 3.8);
      softbox.lookAt(0, 0, 0);
      scene.add(softbox);
    }

    // Disposable resource registry
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    // Multi-part PBR Materials with strong roughness/metalness contrast
    const chromeMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0xdde3ed,
        metalness: 0.96,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.08,
        envMapIntensity: 1.35,
      }),
    );

    const darkTitaniumMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x1d2330,
        metalness: 0.86,
        roughness: 0.4,
        envMapIntensity: 0.95,
      }),
    );

    const obsidianCoreMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x0b0f17,
        metalness: 0.35,
        roughness: 0.09,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        iridescence: 0.45,
        iridescenceIOR: 1.3,
        envMapIntensity: 1.2,
      }),
    );

    const cobaltEdgeMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x2864ff,
        emissive: 0x1c4ed8,
        emissiveIntensity: 0.95,
        metalness: 0.65,
        roughness: 0.28,
      }),
    );

    const cyanWireMat = trackMat(
      new THREE.MeshBasicMaterial({
        color: 0x48dfff,
        wireframe: true,
        transparent: true,
        opacity: 0.22,
      }),
    );

    // Master sculpture group
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // 1. Primary silhouette: sculpted chrome trefoil knot
    const knotMesh = new THREE.Mesh(
      trackGeo(new THREE.TorusKnotGeometry(1.12, 0.21, 180, 28, 2, 3)),
      chromeMat,
    );
    sculpture.add(knotMesh);

    // 2. Secondary architectural outer gimbal ring (dark brushed titanium)
    const outerRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(2.08, 0.036, 18, 96)),
      darkTitaniumMat,
    );
    outerRing.rotation.set(Math.PI * 0.34, Math.PI * 0.12, 0);
    sculpture.add(outerRing);

    // 3. Precision electric-blue inner accent orbit ring
    const accentRing = new THREE.Mesh(
      trackGeo(new THREE.TorusGeometry(1.74, 0.015, 12, 96)),
      cobaltEdgeMat,
    );
    accentRing.rotation.set(-Math.PI * 0.28, Math.PI * 0.22, 0.3);
    sculpture.add(accentRing);

    // 4. Inner faceted obsidian core + delicate cyan wireframe cage
    const coreGroup = new THREE.Group();
    const coreMesh = new THREE.Mesh(
      trackGeo(new THREE.IcosahedronGeometry(0.62, 1)),
      obsidianCoreMat,
    );
    const wireCage = new THREE.Mesh(
      trackGeo(new THREE.IcosahedronGeometry(0.76, 1)),
      cyanWireMat,
    );
    coreGroup.add(coreMesh, wireCage);
    sculpture.add(coreGroup);

    // 5. Machined metallic node pins mounted around the outer gimbal (InstancedMesh)
    const pinCount = 24;
    const pinGeo = trackGeo(new THREE.CylinderGeometry(0.018, 0.018, 0.14, 8));
    const pins = new THREE.InstancedMesh(pinGeo, chromeMat, pinCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < pinCount; i++) {
      const angle = (i / pinCount) * Math.PI * 2;
      const r = 2.08;
      dummy.position.set(Math.cos(angle) * r, Math.sin(angle) * r, 0);
      dummy.rotation.set(0, 0, angle + Math.PI / 2);
      const scale = i % 6 === 0 ? 1.55 : 0.85;
      dummy.scale.set(1, scale, 1);
      dummy.updateMatrix();
      pins.setMatrixAt(i, dummy.matrix);
    }
    pins.instanceMatrix.needsUpdate = true;
    pins.computeBoundingSphere();
    outerRing.add(pins);

    // 6. Subtle orbital nodes on accent ring
    const nodeGeo = trackGeo(new THREE.OctahedronGeometry(0.065, 0));
    const nodePositions: Array<[number, number, number]> = [
      [1.74, 0, 0],
      [-1.74, 0, 0],
      [0, 1.74, 0],
    ];
    nodePositions.forEach(([nx, ny, nz]) => {
      const node = new THREE.Mesh(nodeGeo, chromeMat);
      node.position.set(nx, ny, nz);
      accentRing.add(node);
    });

    // 7. Restrained atmospheric particles
    const particleCount = 110;
    const positions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.6 + Math.random() * 2.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.78;
      positions[i * 3 + 2] = radius * Math.cos(phi) - 1.2;
    }
    const particleGeo = trackGeo(new THREE.BufferGeometry());
    particleGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    const particleMat = trackMat(
      new THREE.PointsMaterial({
        color: 0x92b4ff,
        size: 0.028,
        transparent: true,
        opacity: 0.48,
        sizeAttenuation: true,
        depthWrite: false,
      }),
    );
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
      _targetRot.set(
        THREE.MathUtils.clamp(ny * 0.28, -0.35, 0.35),
        THREE.MathUtils.clamp(nx * 0.42, -0.45, 0.45),
      );
    };

    const onPointerLeave = () => {
      _targetRot.set(0, 0);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      const scale = w < 480 ? 0.84 : w < 768 ? 0.94 : 1;
      sculpture.scale.setScalar(scale);
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    handleResize();

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    let frameId = 0;
    let disposed = false;
    let lastTime = performance.now();
    let elapsed = 0;

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 8);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 8);
      } else {
        frameId = window.setTimeout(cb, 90);
      }
    }

    function renderFrame(now: number) {
      if (disposed) return;
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!prefersReduced) {
        elapsed += dt;
        knotMesh.rotation.y = elapsed * 0.14;
        knotMesh.rotation.x = Math.sin(elapsed * 0.18) * 0.18;

        outerRing.rotation.z = elapsed * 0.07;
        accentRing.rotation.y = -elapsed * 0.16;
        coreGroup.rotation.y = -elapsed * 0.24;
        coreGroup.rotation.x = elapsed * 0.12;

        sculpture.position.y = Math.sin(elapsed * 0.65) * 0.12;
        particles.rotation.y = elapsed * 0.025;
      }

      _currentRot.x = THREE.MathUtils.damp(_currentRot.x, _targetRot.x, 3.2, dt);
      _currentRot.y = THREE.MathUtils.damp(_currentRot.y, _targetRot.y, 3.2, dt);
      sculpture.rotation.x = _currentRot.x;
      sculpture.rotation.y = _currentRot.y;

      renderer.render(scene, camera);

      if (prefersReduced) {
        return;
      }

      if (isSoftwareGl) {
        afterDraw(() => renderFrame(performance.now()));
      } else {
        frameId = window.requestAnimationFrame(renderFrame);
      }
    }

    renderFrame(performance.now());

    return () => {
      disposed = true;
      window.cancelAnimationFrame(frameId);
      window.clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
      resizeObserver.disconnect();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="h-full w-full min-h-[340px] sm:min-h-[420px] lg:min-h-[540px]"
      aria-label="Interactive 3D chrome geometric sculpture"
      role="img"
    />
  );
}
