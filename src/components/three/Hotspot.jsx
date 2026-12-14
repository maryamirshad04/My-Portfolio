"use client";
import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { store } from "@/lib/store";
import { sfx } from "@/lib/sfx";
import { TOOLTIPS } from "@/lib/content";

// Wraps any 3D object: hover lifts/tilts it and shows the tooltip, click selects.
export default function Hotspot({ id, tip, onSelect, children, lift = 0.035, tilt = 0.12, spin = false, ...props }) {
  const inner = useRef();
  const [hov, setHov] = useState(false);

  useFrame(({ clock }, dt) => {
    const g = inner.current;
    if (!g) return;
    g.position.y = THREE.MathUtils.damp(g.position.y, hov ? lift : 0, 10, dt);
    g.position.z = THREE.MathUtils.damp(g.position.z, hov ? lift * 0.8 : 0, 10, dt);
    const ry = spin && hov ? Math.sin(clock.elapsedTime * 2) * 0.35 : hov ? tilt : 0;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, ry, 8, dt);
    g.rotation.z = THREE.MathUtils.damp(g.rotation.z, hov ? -tilt * 0.3 : 0, 8, dt);
  });

  const allowed = () => store.get().phase === "explore";

  return (
    <group {...props}>
      <group
        ref={inner}
        onPointerOver={(e) => {
          if (!allowed()) return;
          e.stopPropagation();
          setHov(true);
          sfx.hover();
          document.body.style.cursor = "pointer";
          store.set({ hovered: { id, ...(tip || TOOLTIPS[id] || { label: id, line: "" }) } });
        }}
        onPointerOut={() => {
          setHov(false);
          document.body.style.cursor = "";
          if (store.get().hovered?.id === id) store.set({ hovered: null });
        }}
        onClick={(e) => {
          if (!allowed()) return;
          e.stopPropagation();
          sfx.select();
          setHov(false);
          document.body.style.cursor = "";
          onSelect?.();
        }}
      >
        {children}
      </group>
    </group>
  );
}
