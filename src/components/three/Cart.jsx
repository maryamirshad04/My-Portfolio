"use client";
import { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { store, useStore, openPanel } from "@/lib/store";
import Hotspot from "./Hotspot";
import { PRODUCTS } from "@/lib/content";

// A wire shopping cart. In the walk it rides with the camera (you are pushing it);
// at the wall it parks bottom-right and fills up as you inspect things.
export default function Cart() {
  const { camera } = useThree();
  const group = useRef();
  const basket = useStore((s) => s.basket);
  const mats = useMemo(
    () => ({
      wire: new THREE.MeshBasicMaterial({ color: "#9aa59b", wireframe: true, transparent: true, opacity: 0.75 }),
      metal: new THREE.MeshLambertMaterial({ color: "#8d978e" }),
      grip: new THREE.MeshLambertMaterial({ color: "#c8402f", emissive: "#2a0804" }),
      wheel: new THREE.MeshLambertMaterial({ color: "#151815" }),
    }),
    []
  );
  const tmp = useMemo(() => ({ v: new THREE.Vector3(), q: new THREE.Quaternion(), park: new THREE.Vector3(0.95, 0, -1.05) }), []);

  useFrame(({ clock }, dt) => {
    const g = group.current;
    if (!g) return;
    const s = store.get();
    if (s.phase === "walk" || s.phase === "boot") {
      // in front of the camera, slightly low: handle near the bottom of the frame
      tmp.v.set(0, -1.02, -1.2).applyQuaternion(camera.quaternion).add(camera.position);
      tmp.v.y = 0;
      g.position.copy(tmp.v);
      g.rotation.set(0, 0, 0);
      g.position.y = Math.sin(clock.elapsedTime * 9) * 0.004 * (s.progress < 1 ? 1 : 0);
    } else {
      // roll to the parking spot
      g.position.x = THREE.MathUtils.damp(g.position.x, tmp.park.x, 2.5, dt);
      g.position.z = THREE.MathUtils.damp(g.position.z, tmp.park.z, 2.5, dt);
      g.position.y = 0;
      g.rotation.y = THREE.MathUtils.damp(g.rotation.y, -0.5, 2.5, dt);
    }
  });

  return (
    <group ref={group} position={[0, 0, 12]}>
      <Hotspot
        id="cart"
        tip={{ label: `Your cart · ${basket.length} item${basket.length === 1 ? "" : "s"}`, line: "Everything you inspect lands here. Click for the receipt." }}
        lift={0.02}
        tilt={0.06}
        onSelect={() => openPanel("basket", null, null)}
      >
      {/* basket: subdivided box rendered as wireframe = instant wire mesh */}
      <mesh position={[0, 0.72, -0.1]} material={mats.wire}>
        <boxGeometry args={[0.56, 0.34, 0.78, 7, 4, 9]} />
      </mesh>
      {/* handle */}
      <mesh position={[0, 0.98, 0.36]} rotation-z={Math.PI / 2} material={mats.grip}>
        <cylinderGeometry args={[0.022, 0.022, 0.6, 8]} />
      </mesh>
      {[-0.28, 0.28].map((x) => (
        <mesh key={x} position={[x, 0.86, 0.31]} rotation-x={0.45} material={mats.metal}>
          <cylinderGeometry args={[0.012, 0.012, 0.3, 6]} />
        </mesh>
      ))}
      {/* frame legs + wheels */}
      {[[-0.24, 0.3], [0.24, 0.3], [-0.24, -0.45], [0.24, -0.45]].map(([x, z]) => (
        <group key={`${x}${z}`}>
          <mesh position={[x, 0.3, z]} material={mats.metal}>
            <cylinderGeometry args={[0.01, 0.01, 0.55, 5]} />
          </mesh>
          <mesh position={[x, 0.045, z]} rotation-z={Math.PI / 2} material={mats.wheel}>
            <cylinderGeometry args={[0.045, 0.045, 0.03, 10]} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 0.16, -0.08]} material={mats.wire}>
        <boxGeometry args={[0.5, 0.02, 0.7, 5, 1, 7]} />
      </mesh>
      {/* inspected items fill the basket */}
      {basket.slice(0, 12).map((id, i) => {
        const p = PRODUCTS[(id.length * 7 + i * 5) % PRODUCTS.length];
        return (
          <mesh key={id} position={[-0.17 + (i % 3) * 0.17, 0.62 + Math.floor(i / 6) * 0.13, -0.38 + (Math.floor(i / 3) % 2) * 0.3]} rotation-y={i * 0.7}>
            <boxGeometry args={[0.12, 0.13 + (i % 2) * 0.05, 0.1]} />
            <meshLambertMaterial color={p.color} />
          </mesh>
        );
      })}
      </Hotspot>
    </group>
  );
}
