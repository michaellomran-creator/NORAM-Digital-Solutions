import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '@/hooks/useReducedMotion';

export function HeroCanvas() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const prefersReducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x0b132b, 0.055);

    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.2, isMobile ? 11.5 : 9.2);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 1.75));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const rootGroup = new THREE.Group();
    rootGroup.position.set(isMobile ? 0 : 2.1, isMobile ? 0.5 : -0.1, 0);
    scene.add(rootGroup);

    // Core architectural wireframe lattice (Sky Blue)
    const icosaGeo = new THREE.IcosahedronGeometry(2.35, 1);
    const wireGeo = new THREE.WireframeGeometry(icosaGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x5bc0de,
      transparent: true,
      opacity: 0.28,
    });
    const latticeMesh = new THREE.LineSegments(wireGeo, wireMat);
    rootGroup.add(latticeMesh);

    // Inner nested octahedral core (Warm Cream)
    const innerGeo = new THREE.OctahedronGeometry(1.25, 0);
    const innerWire = new THREE.WireframeGeometry(innerGeo);
    const innerMat = new THREE.LineBasicMaterial({
      color: 0xf4d6b0,
      transparent: true,
      opacity: 0.36,
    });
    const innerCore = new THREE.LineSegments(innerWire, innerMat);
    rootGroup.add(innerCore);

    // Precision orbital rings (Sky Blue & Slate Blue)
    const ringGeo1 = new THREE.RingGeometry(3.05, 3.07, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x5bc0de,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.22,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI / 2.6, 0.35, 0);
    rootGroup.add(ring1);

    const ringGeo2 = new THREE.RingGeometry(3.6, 3.615, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x3a506b,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.35,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI / 3.2, -0.45, 0.2);
    rootGroup.add(ring2);

    // Vertex nodes extracted from icosahedron (Amber Orange)
    const posAttr = icosaGeo.attributes.position;
    const nodePositions: number[] = [];
    const seen = new Set<string>();
    for (let i = 0; i < posAttr.count; i++) {
      const x = posAttr.getX(i);
      const y = posAttr.getY(i);
      const z = posAttr.getZ(i);
      const key = `${x.toFixed(2)},${y.toFixed(2)},${z.toFixed(2)}`;
      if (!seen.has(key)) {
        seen.add(key);
        nodePositions.push(x, y, z);
      }
    }

    const nodeGeo = new THREE.BufferGeometry();
    nodeGeo.setAttribute('position', new THREE.Float32BufferAttribute(nodePositions, 3));
    const nodeMat = new THREE.PointsMaterial({
      color: 0xd97706,
      size: 0.11,
      transparent: true,
      opacity: 0.92,
    });
    const vertexNodes = new THREE.Points(nodeGeo, nodeMat);
    rootGroup.add(vertexNodes);

    // Subtle ambient spatial field particles (Sky Blue)
    const fieldCount = isMobile ? 90 : 180;
    const fieldCoords = new Float32Array(fieldCount * 3);
    for (let i = 0; i < fieldCount; i++) {
      const radius = 3.2 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      fieldCoords[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      fieldCoords[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      fieldCoords[i * 3 + 2] = radius * Math.cos(phi);
    }
    const fieldGeo = new THREE.BufferGeometry();
    fieldGeo.setAttribute('position', new THREE.BufferAttribute(fieldCoords, 3));
    const fieldMat = new THREE.PointsMaterial({
      color: 0x5bc0de,
      size: 0.045,
      transparent: true,
      opacity: 0.44,
    });
    const fieldPoints = new THREE.Points(fieldGeo, fieldMat);
    rootGroup.add(fieldPoints);

    // Pointer tracking with smooth damping
    const targetPointer = { x: 0, y: 0 };
    const currentPointer = { x: 0, y: 0 };

    const handlePointerMove = (e: PointerEvent) => {
      if (prefersReducedMotion || e.pointerType !== 'mouse') return;
      targetPointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      targetPointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    let rafId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      currentPointer.x += (targetPointer.x - currentPointer.x) * 0.045;
      currentPointer.y += (targetPointer.y - currentPointer.y) * 0.045;

      if (!prefersReducedMotion) {
        latticeMesh.rotation.y = elapsed * 0.09 + currentPointer.x * 0.32;
        latticeMesh.rotation.x = elapsed * 0.05 + currentPointer.y * 0.22;

        vertexNodes.rotation.copy(latticeMesh.rotation);

        innerCore.rotation.y = -elapsed * 0.16 + currentPointer.x * 0.45;
        innerCore.rotation.z = elapsed * 0.08;

        ring1.rotation.z = elapsed * 0.05;
        ring2.rotation.z = -elapsed * 0.04;

        fieldPoints.rotation.y = elapsed * 0.025 + currentPointer.x * 0.12;
        fieldPoints.rotation.x = currentPointer.y * 0.1;

        const breath = 1 + Math.sin(elapsed * 0.9) * 0.018;
        innerCore.scale.setScalar(breath);
      }

      renderer.render(scene, camera);

      if (!prefersReducedMotion) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('resize', handleResize);

      icosaGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      innerGeo.dispose();
      innerWire.dispose();
      innerMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      fieldGeo.dispose();
      fieldMat.dispose();
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [prefersReducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-90"
    />
  );
}
