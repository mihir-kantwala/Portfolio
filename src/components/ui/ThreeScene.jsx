"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

const ACCENT = 0xff5c1a;
const PARTICLE_COUNT = 120;
const SPREAD = 100; // cube half-extent
const LINE_DIST = 28; // max distance to draw a line between particles
const MAX_LINES = 300;

// Floating particle network on a transparent WebGL canvas.
// Particles drift slowly, nearby ones are joined by thin lines,
// and the mouse tilts the camera slightly for a parallax feel.
export default function ThreeScene() {
  const mountRef = useRef(null);

  useEffect(() => {
    const mount = mountRef.current;

    // ── Scene / Camera / Renderer ──
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      60,
      mount.clientWidth / mount.clientHeight,
      0.1,
      1000,
    );
    camera.position.z = 80;

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(mount.clientWidth, mount.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    mount.appendChild(renderer.domElement);

    // ── Particles ──
    const rand = (range) => (Math.random() - 0.5) * range;

    const positions = Array.from(
      { length: PARTICLE_COUNT },
      () => new THREE.Vector3(rand(SPREAD * 2), rand(SPREAD * 2), rand(SPREAD * 2)),
    );
    const velocities = positions.map(
      () => new THREE.Vector3(rand(0.04), rand(0.04), rand(0.04)),
    );

    const pointsGeom = new THREE.BufferGeometry();
    pointsGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(PARTICLE_COUNT * 3), 3),
    );
    const points = new THREE.Points(
      pointsGeom,
      new THREE.PointsMaterial({
        color: ACCENT,
        size: 0.7,
        sizeAttenuation: true,
        transparent: true,
        opacity: 0.85,
      }),
    );
    scene.add(points);

    // ── Connection lines (rebuilt every frame) ──
    const lineGeom = new THREE.BufferGeometry();
    lineGeom.setAttribute(
      "position",
      new THREE.BufferAttribute(new Float32Array(MAX_LINES * 2 * 3), 3),
    );
    const lines = new THREE.LineSegments(
      lineGeom,
      new THREE.LineBasicMaterial({ color: ACCENT, transparent: true, opacity: 0.12 }),
    );
    scene.add(lines);

    // ── Mouse + resize ──
    let mouseX = 0;
    let mouseY = 0;
    const onMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const onResize = () => {
      camera.aspect = mount.clientWidth / mount.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(mount.clientWidth, mount.clientHeight);
    };
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("resize", onResize);

    // ── Animation loop ──
    const clock = new THREE.Clock();
    let animationId;

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Move particles, wrapping around the edges
      const pointPos = pointsGeom.attributes.position;
      positions.forEach((p, i) => {
        p.add(velocities[i]);
        for (const axis of ["x", "y", "z"]) {
          if (p[axis] > SPREAD) p[axis] = -SPREAD;
          if (p[axis] < -SPREAD) p[axis] = SPREAD;
        }
        pointPos.setXYZ(i, p.x, p.y, p.z);
      });
      pointPos.needsUpdate = true;

      // Connect nearby particles
      const linePos = lineGeom.attributes.position;
      let lineCount = 0;
      for (let i = 0; i < PARTICLE_COUNT && lineCount < MAX_LINES; i++) {
        for (let j = i + 1; j < PARTICLE_COUNT && lineCount < MAX_LINES; j++) {
          if (positions[i].distanceTo(positions[j]) < LINE_DIST) {
            linePos.setXYZ(lineCount * 2, positions[i].x, positions[i].y, positions[i].z);
            linePos.setXYZ(lineCount * 2 + 1, positions[j].x, positions[j].y, positions[j].z);
            lineCount++;
          }
        }
      }
      linePos.needsUpdate = true;
      lineGeom.setDrawRange(0, lineCount * 2);

      // Slow rotation
      for (const obj of [points, lines]) {
        obj.rotation.y = t * 0.04;
        obj.rotation.x = t * 0.02;
      }

      // Mouse parallax
      camera.position.x += (mouseX * 8 - camera.position.x) * 0.02;
      camera.position.y += (-mouseY * 8 - camera.position.y) * 0.02;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };
    animate();

    // ── Cleanup ──
    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("resize", onResize);
      renderer.dispose();
      pointsGeom.dispose();
      lineGeom.dispose();
      if (mount.contains(renderer.domElement)) {
        mount.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 pointer-events-none"
      aria-hidden="true"
    />
  );
}
