"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export function HeroRenewScene() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const host = ref.current; if (!host || matchMedia("(prefers-reduced-motion: reduce)").matches || innerWidth < 900 || navigator.connection?.saveData) return;
    const canvas = document.createElement("canvas"); const gl = canvas.getContext("webgl2"); if (!gl) return; host.appendChild(canvas);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true }); renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
    const scene = new THREE.Scene(); const camera = new THREE.PerspectiveCamera(42,1,.1,100); camera.position.set(0,0,8);
    const group = new THREE.Group(); scene.add(group);
    const geometry = new THREE.BoxGeometry(.16,.62,.12); const material = new THREE.MeshStandardMaterial({ color: 0xb87438, roughness: .82 });
    for(let i=0;i<96;i++){ const mesh=new THREE.Mesh(geometry,material); const a=i*.71; mesh.position.set(Math.sin(a)*(1.1+(i%7)*.09),Math.cos(a*1.3)*1.4,(i%9)*.04); mesh.rotation.set(a,a*.25,a*.4); group.add(mesh); }
    scene.add(new THREE.HemisphereLight(0xffddaa,0x082a46,3)); const key=new THREE.DirectionalLight(0xffb36b,4);key.position.set(4,5,6);scene.add(key);
    let frame=0; const resize=()=>{const box=host.getBoundingClientRect();renderer.setSize(box.width,box.height,false);camera.aspect=box.width/box.height;camera.updateProjectionMatrix()};resize();
    const draw=()=>{group.rotation.y+=.0015;group.rotation.x=Math.sin(Date.now()/4000)*.04;renderer.render(scene,camera);frame=requestAnimationFrame(draw)};draw();addEventListener("resize",resize);
    return()=>{cancelAnimationFrame(frame);removeEventListener("resize",resize);geometry.dispose();material.dispose();renderer.dispose();canvas.remove()};
  },[]);
  return <div className="hero-webgl" ref={ref} aria-hidden="true"/>;
}

declare global { interface Navigator { connection?: { saveData?: boolean } } }
