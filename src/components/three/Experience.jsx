"use client";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useGLTF } from "@react-three/drei";
import { Suspense, useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { store, useStore } from "@/lib/store";
import Aisle from "./Aisle";
import Cart from "./Cart";
import FeatureWall from "./FeatureWall";
import CameraRig from "./CameraRig";
import { MODEL_URLS } from "./models";

// Start fetching every GLB as soon as this chunk evaluates (during the boot screen).
MODEL_URLS.forEach((u) => useGLTF.preload(u));

// Track loading through three's own manager (outside React render, so no
// "setState while rendering" warnings), deferred to a microtask.
const mgr = THREE.DefaultLoadingManager;
mgr.onProgress = (_url, loaded, total) =>
  queueMicrotask(() => store.set({ loadProgress: Math.max(store.get().loadProgress, total ? loaded / total : 0) }));
mgr.onLoad = () => queueMicrotask(() => store.set({ loadProgress: Math.max(store.get().loadProgress, 0.9) }));

// Marks ready once the Suspense boundary holding the wall has resolved.
function LoadBridge() {
  useEffect(() => {
    queueMicrotask(() => store.set({ sceneReady: true, loadProgress: 1 }));
  }, []);
  return null;
}

// Compile shaders for everything up-front so the first walk frame doesn't hitch.
function Warmup() {
  const { gl, scene, camera } = useThree();
  useEffect(() => {
    gl.compile(scene, camera);
  }, [gl, scene, camera]);
  return null;
}

function Atmosphere() {
  const night = useStore((s) => s.night);
  const { scene } = useThree();
  const fogColor = useMemo(() => new THREE.Color(), []);
  useEffect(() => {
    fogColor.set(night ? "#0b120d" : "#5d6b58");
    scene.fog = new THREE.Fog(fogColor, night ? 5 : 9, night ? 22 : 34);
    scene.background = fogColor;
  }, [night, scene, fogColor]);
  return null;
}

function Lights() {
  const night = useStore((s) => s.night);
  const lightsOff = useStore((s) => s.lightsOff);
  const hemi = useRef();
  const keys = useRef([]);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    // flicker easter egg (press L) + a subtle permanent hum flicker
    let k = 1;
    if (lightsOff) k = Math.random() > 0.55 ? 0.08 : 0.6;
    else if (Math.sin(t * 13.1) > 0.995) k = 0.6;
    if (hemi.current) hemi.current.intensity = (night ? 0.85 : 1.6) * k;
    keys.current.forEach((l, i) => l && (l.intensity = l.userData.base * (i === 1 && Math.sin(t * 7.7) > 0.97 ? 0.3 : k)));
  });
  const warm = night ? "#ffd7a1" : "#fff4e0";
  const cool = night ? "#d6ffd9" : "#f3fff2";
  return (
    <>
      <hemisphereLight ref={hemi} args={[cool, night ? "#1b2a1e" : "#6a6050", 1]} />
      {/* aisle tubes */}
      <pointLight ref={(r) => (keys.current[0] = r)} userData={{ base: night ? 10 : 14 }} position={[0, 3.1, 9]} distance={9} decay={1.6} color={cool} />
      <pointLight ref={(r) => (keys.current[1] = r)} userData={{ base: night ? 9 : 14 }} position={[0, 3.1, 4]} distance={9} decay={1.6} color={cool} />
      {/* feature wall: warmer, cozier */}
      <pointLight ref={(r) => (keys.current[2] = r)} userData={{ base: night ? 16 : 18 }} position={[0.2, 3.0, -2.6]} distance={10} decay={1.5} color={warm} />
      <pointLight ref={(r) => (keys.current[3] = r)} userData={{ base: night ? 7 : 8 }} position={[2.8, 2.2, -3.6]} distance={5} decay={1.6} color={"#ffb7d0"} />
      <pointLight ref={(r) => (keys.current[4] = r)} userData={{ base: night ? 6 : 8 }} position={[-2.6, 2.2, -3.6]} distance={5} decay={1.6} color={"#a8ffbf"} />
    </>
  );
}

// Pause rendering when the store is scrolled out of view (saves battery on the classic site).
function useVisibility(ref) {
  const visible = useRef(true);
  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => (visible.current = e.isIntersecting), { threshold: 0.01 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [ref]);
  return visible;
}

function FrameGate({ visible }) {
  const { invalidate } = useThree();
  useEffect(() => {
    let raf;
    const loop = () => {
      if (visible.current && document.visibilityState === "visible") invalidate();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [invalidate, visible]);
  return null;
}

export default function Experience() {
  const wrap = useRef(null);
  const visible = useVisibility(wrap);
  const lowPower = useMemo(() => {
    if (typeof navigator === "undefined") return false;
    const mobile = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent);
    return mobile || (navigator.hardwareConcurrency || 8) <= 4;
  }, []);
  useEffect(() => store.set({ lowPower }), [lowPower]);

  // Near-native resolution, scaled to the screen's pixel density. Capped so
  // phones (often 3x screens) stay smooth; the store only redraws on change.
  const dpr = useMemo(() => {
    const native = typeof window === "undefined" ? 1 : window.devicePixelRatio || 1;
    return lowPower ? Math.min(1.35, Math.max(0.9, native * 0.6)) : Math.min(1.6, Math.max(1, native * 0.9));
  }, [lowPower]);

  return (
    <div ref={wrap} className="absolute inset-0 pixel-canvas">
      <Canvas
        frameloop="demand"
        dpr={dpr}
        flat
        gl={{ antialias: !lowPower, powerPreference: "high-performance", stencil: false }}
        camera={{ fov: 50, near: 0.05, far: 60, position: [0, 1.55, 13] }}
        onCreated={(state) => {
          state.gl.outputColorSpace = THREE.SRGBColorSpace;
          if (process.env.NODE_ENV !== "production") window.__three = state;
        }}
      >
        <FrameGate visible={visible} />
        <Atmosphere />
        <Lights />
        <Aisle />
        <Cart />
        <Suspense fallback={null}>
          <FeatureWall />
          <Warmup />
          <LoadBridge />
        </Suspense>
        <CameraRig />
      </Canvas>
    </div>
  );
}
