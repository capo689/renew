"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroRenewScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current;
    if (!host || matchMedia("(prefers-reduced-motion: reduce)").matches || innerWidth < 960 || navigator.connection?.saveData) return;
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2", { alpha: true, antialias: false });
    if (!gl) return;
    host.appendChild(canvas);
    const renderer = new THREE.WebGLRenderer({ canvas, context: gl, alpha: true, antialias: false });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.35));
    const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(44, 1, 0.1, 50); camera.position.z = 7;
    const positions = new Float32Array(210 * 3);
    for (let i = 0; i < 210; i += 1) { positions[i * 3] = (Math.random() - 0.5) * 7; positions[i * 3 + 1] = (Math.random() - 0.5) * 5; positions[i * 3 + 2] = (Math.random() - 0.5) * 2; }
    const geometry = new THREE.BufferGeometry(); geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const material = new THREE.PointsMaterial({ color: 0xd8bd8a, size: 0.018, transparent: true, opacity: 0.52, depthWrite: false });
    const dust = new THREE.Points(geometry, material); scene.add(dust);
    let frame = 0;
    const resize = () => { const box = host.getBoundingClientRect(); renderer.setSize(box.width, box.height, false); camera.aspect = box.width / Math.max(box.height, 1); camera.updateProjectionMatrix(); };
    const draw = () => { dust.rotation.y += 0.00035; dust.position.y = Math.sin(performance.now() / 6000) * 0.08; renderer.render(scene, camera); frame = requestAnimationFrame(draw); };
    resize(); draw(); addEventListener("resize", resize);
    return () => { cancelAnimationFrame(frame); removeEventListener("resize", resize); geometry.dispose(); material.dispose(); renderer.dispose(); canvas.remove(); };
  }, []);
  return <div className="hero-webgl" ref={ref} aria-hidden="true" data-webgl-draw-calls="1" data-webgl-points="210" data-webgl-dpr-cap="1.35" />;
}
declare global { interface Navigator { connection?: { saveData?: boolean } } }
