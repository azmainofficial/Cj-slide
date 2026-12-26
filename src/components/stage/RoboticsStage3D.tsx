"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import type { CameraPreset } from "@/data/slides";

interface RoboticsStage3DProps {
  slideIndex: number;
  cameraPreset: CameraPreset;
  onWebGLUnavailable?: () => void;
}

function createToyGearGeometry(
  outerRadius: number,
  innerRadius: number,
  holeRadius: number,
  teeth: number,
  depth: number
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const step = (Math.PI * 2) / teeth;

  for (let i = 0; i < teeth; i++) {
    const a0 = i * step;
    const a1 = a0 + step * 0.22;
    const a2 = a0 + step * 0.34;
    const a3 = a0 + step * 0.66;
    const a4 = a0 + step * 0.78;

    const p0x = Math.cos(a0) * innerRadius;
    const p0y = Math.sin(a0) * innerRadius;
    if (i === 0) shape.moveTo(p0x, p0y);
    else shape.lineTo(p0x, p0y);

    shape.lineTo(Math.cos(a1) * innerRadius, Math.sin(a1) * innerRadius);
    shape.lineTo(Math.cos(a2) * outerRadius, Math.sin(a2) * outerRadius);
    shape.lineTo(Math.cos(a3) * outerRadius, Math.sin(a3) * outerRadius);
    shape.lineTo(Math.cos(a4) * innerRadius, Math.sin(a4) * innerRadius);
  }
  shape.closePath();

  const hole = new THREE.Path();
  hole.absarc(0, 0, holeRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.06,
    bevelSize: 0.05,
    bevelSegments: 2,
    curveSegments: 14,
  });
  geo.center();
  return geo;
}

/**
 * Restrained daylight Three.js depth backdrop for Creative Juniors.
 * Keeps minimal soft sculptural pieces strictly in the far outer viewport margins
 * so text, headlines, and photography remain 100% unobstructed on 1280x720 projectors.
 */
export default function RoboticsStage3D({
  slideIndex,
  cameraPreset,
  onWebGLUnavailable,
}: RoboticsStage3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const targetCamPosRef = useRef(new THREE.Vector3(...cameraPreset.position));
  const targetLookAtRef = useRef(new THREE.Vector3(...cameraPreset.lookAt));
  const targetAccentRef = useRef(new THREE.Color(cameraPreset.accentHex));
  const slideIndexRef = useRef(slideIndex);

  useEffect(() => {
    targetCamPosRef.current.set(
      cameraPreset.position[0] * 0.22,
      cameraPreset.position[1] * 0.22,
      11.6 + (cameraPreset.position[2] - 8.2) * 0.18
    );
    targetLookAtRef.current.set(
      cameraPreset.lookAt[0] * 0.15,
      cameraPreset.lookAt[1] * 0.15,
      0
    );
    targetAccentRef.current.set(cameraPreset.accentHex);
    slideIndexRef.current = slideIndex;
  }, [cameraPreset, slideIndex]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLUnavailable?.();
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.copy(targetCamPosRef.current);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    container.appendChild(renderer.domElement);

    const hemiLight = new THREE.HemisphereLight(0xffffff, 0xf3f2fc, 1.7);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfffdf8, 1.0);
    sunLight.position.set(6, 9, 10);
    scene.add(sunLight);

    // Whisper-soft daylight pastel ceramic materials
    const softVioletMat = new THREE.MeshStandardMaterial({
      color: 0xd8d3ff,
      roughness: 0.65,
      metalness: 0.02,
    });
    const softYellowMat = new THREE.MeshStandardMaterial({
      color: 0xffe4a1,
      roughness: 0.65,
      metalness: 0.02,
    });
    const softMintMat = new THREE.MeshStandardMaterial({
      color: 0xc8f4e2,
      roughness: 0.65,
      metalness: 0.02,
    });
    const softCoralMat = new THREE.MeshStandardMaterial({
      color: 0xffc2cd,
      roughness: 0.65,
      metalness: 0.02,
    });
    const softSkyMat = new THREE.MeshStandardMaterial({
      color: 0xccecff,
      roughness: 0.65,
      metalness: 0.02,
    });

    const gearGeo = createToyGearGeometry(0.95, 0.72, 0.3, 9, 0.24);
    const torusGeo = new THREE.TorusGeometry(0.74, 0.2, 18, 44);
    const capsuleGeo = new THREE.CapsuleGeometry(0.2, 0.55, 8, 16);
    const beadGeo = new THREE.SphereGeometry(0.18, 16, 16);

    const disposables: { dispose: () => void }[] = [
      softVioletMat,
      softYellowMat,
      softMintMat,
      softCoralMat,
      softSkyMat,
      gearGeo,
      torusGeo,
      capsuleGeo,
      beadGeo,
    ];

    // Strictly far-corner outer margins so 1280x720 and 1920x1080 headlines stay 100% clear
    const topRightGear = new THREE.Mesh(gearGeo, softYellowMat);
    topRightGear.position.set(10.9, 4.35, -2.8);
    topRightGear.scale.setScalar(0.82);
    topRightGear.rotation.set(0.2, -0.35, 0);
    scene.add(topRightGear);

    const bottomLeftGear = new THREE.Mesh(gearGeo, softCoralMat);
    bottomLeftGear.position.set(-10.9, -4.2, -2.6);
    bottomLeftGear.scale.setScalar(0.72);
    bottomLeftGear.rotation.set(-0.2, 0.35, 0.2);
    scene.add(bottomLeftGear);

    const topLeftRing = new THREE.Mesh(torusGeo, softMintMat);
    topLeftRing.position.set(-11.2, 4.45, -3.0);
    topLeftRing.scale.setScalar(0.78);
    topLeftRing.rotation.set(0.45, 0.3, 0.15);
    scene.add(topLeftRing);

    const bottomRightRing = new THREE.Mesh(torusGeo, softSkyMat);
    bottomRightRing.position.set(11.1, -4.15, -2.8);
    bottomRightRing.scale.setScalar(0.76);
    bottomRightRing.rotation.set(-0.35, -0.4, 0.2);
    scene.add(bottomRightRing);

    const midRightCapsule = new THREE.Mesh(capsuleGeo, softVioletMat);
    midRightCapsule.position.set(11.4, 0.4, -3.2);
    midRightCapsule.rotation.set(0.25, 0.2, 0.6);
    scene.add(midRightCapsule);

    const midLeftBead = new THREE.Mesh(beadGeo, softVioletMat);
    midLeftBead.position.set(-11.3, -0.2, -3.2);
    scene.add(midLeftBead);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      pointer.x = (e.clientX / window.innerWidth - 0.5) * 0.3;
      pointer.y = (e.clientY / window.innerHeight - 0.5) * 0.2;
    };
    window.addEventListener("pointermove", handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const currentLookAt = new THREE.Vector3(...targetLookAtRef.current.toArray());
    const desiredPos = new THREE.Vector3();
    let rafId = 0;
    let lastTime = performance.now();

    const animate = (now: number) => {
      rafId = window.requestAnimationFrame(animate);
      if (document.hidden) {
        lastTime = now;
        return;
      }

      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;
      const elapsed = now * 0.001;

      desiredPos.copy(targetCamPosRef.current);
      desiredPos.x += pointer.x;
      desiredPos.y -= pointer.y;

      const lerpAlpha = 1 - Math.exp(-2.8 * dt);
      camera.position.lerp(desiredPos, lerpAlpha);
      currentLookAt.lerp(targetLookAtRef.current, lerpAlpha);
      camera.lookAt(currentLookAt);

      const slidePhase = slideIndexRef.current * 0.22;
      topRightGear.rotation.z -= dt * 0.22;
      topRightGear.position.y = 4.35 + Math.sin(elapsed * 0.65 + slidePhase) * 0.08;

      bottomLeftGear.rotation.z += dt * 0.26;
      bottomLeftGear.position.y = -4.2 + Math.cos(elapsed * 0.6 + slidePhase) * 0.08;

      topLeftRing.rotation.x += dt * 0.12;
      topLeftRing.rotation.y += dt * 0.16;

      bottomRightRing.rotation.x -= dt * 0.12;
      bottomRightRing.rotation.y += dt * 0.14;

      midRightCapsule.rotation.y += dt * 0.18;
      midLeftBead.position.y = -0.2 + Math.sin(elapsed * 0.75) * 0.12;

      renderer.render(scene, camera);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      resizeObserver.disconnect();
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLUnavailable]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 opacity-85"
    />
  );
}
