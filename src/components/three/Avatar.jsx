"use client";
import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { store } from "@/lib/store";

// Stylised, chunky low-poly avatar (Pixar-ish proportions: big head, small body).
// Colours live here so they're easy to tweak to match you.
export const AVATAR_COLORS = {
  skin: "#d9a07e",
  hijab: "#231d22", // matches the photo; change freely
  top: "#b7798f", // dusty-pink cardigan
  shirt: "#efe6d8",
  pants: "#2a2f45",
  shoes: "#1a1a1a",
  mug: "#f2efe6",
};

const damp = THREE.MathUtils.damp;

export default function Avatar(props) {
  const root = useRef();
  const body = useRef();
  const head = useRef();
  const armL = useRef();
  const armR = useRef();
  const foreR = useRef();
  const mats = useMemo(() => {
    const m = {};
    for (const [k, v] of Object.entries(AVATAR_COLORS)) m[k] = new THREE.MeshLambertMaterial({ color: v, side: k === "hijab" ? THREE.DoubleSide : THREE.FrontSide });
    m.eye = new THREE.MeshBasicMaterial({ color: "#120c0c" });
    m.blush = new THREE.MeshBasicMaterial({ color: "#e48d93", transparent: true, opacity: 0.55 });
    m.coffee = new THREE.MeshLambertMaterial({ color: "#4a2a17" });
    return m;
  }, []);

  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    const s = store.get();
    const waving = s.hovered?.id === "mirror";
    const cycle = t % 14;
    // targets
    let headY = Math.sin(t * 0.7) * 0.5;
    let headX = Math.sin(t * 0.9) * 0.05;
    let armRX = 0.05, armRZ = -0.08, foreX = -0.25;
    let armLX = 0.05, armLZ = 0.08;
    let bodyY = 0, rootX = Math.sin(t * 0.25) * 0.25;
    let rootRY = Math.sin(t * 0.25 + 1.2) * 0.25;

    if (waving) {
      armRZ = -2.6 + Math.sin(t * 10) * 0.25;
      armRX = -0.2;
      foreX = -0.3 + Math.sin(t * 10 + 1) * 0.2;
      headY = 0;
      headX = -0.05;
      rootRY = 0;
    } else if (cycle < 3.5) {
      // sip coffee
      armRX = -1.3;
      foreX = -1.6;
      headX = cycle > 1 && cycle < 2.8 ? -0.25 : -0.05;
      headY = 0.1;
    } else if (cycle < 7.5) {
      // tidy the shelf: turn and reach
      rootRY = 1.1;
      armLX = -2.2 + Math.sin(t * 3) * 0.15;
      armLZ = 0.2;
      headY = 0.4;
      headX = -0.2;
    } else if (cycle < 10) {
      // look around, a little suspicious of the camera
      headY = Math.sin(t * 1.6) * 0.8;
    }

    const k = 5;
    if (root.current) {
      root.current.position.x = damp(root.current.position.x, rootX, 1.5, dt);
      root.current.rotation.y = damp(root.current.rotation.y, rootRY, 3, dt);
    }
    if (body.current) body.current.position.y = bodyY + Math.sin(t * 2.2) * 0.008; // breathing
    if (head.current) {
      head.current.rotation.y = damp(head.current.rotation.y, headY, k, dt);
      head.current.rotation.x = damp(head.current.rotation.x, headX, k, dt);
    }
    if (armR.current) {
      armR.current.rotation.x = damp(armR.current.rotation.x, armRX, k, dt);
      armR.current.rotation.z = damp(armR.current.rotation.z, armRZ, k, dt);
    }
    if (foreR.current) foreR.current.rotation.x = damp(foreR.current.rotation.x, foreX, k, dt);
    if (armL.current) {
      armL.current.rotation.x = damp(armL.current.rotation.x, armLX, k, dt);
      armL.current.rotation.z = damp(armL.current.rotation.z, armLZ, k, dt);
    }
  });

  return (
    <group ref={root} {...props}>
      {/* legs */}
      {[-0.085, 0.085].map((x) => (
        <group key={x}>
          <mesh position={[x, 0.36, 0]} material={mats.pants}>
            <capsuleGeometry args={[0.07, 0.5, 4, 8]} />
          </mesh>
          <mesh position={[x, 0.05, 0.04]} material={mats.shoes}>
            <boxGeometry args={[0.12, 0.08, 0.2]} />
          </mesh>
        </group>
      ))}
      <group ref={body}>
        {/* torso: shirt + open cardigan */}
        <mesh position={[0, 0.98, 0]} material={mats.top}>
          <capsuleGeometry args={[0.19, 0.36, 4, 12]} />
        </mesh>
        <mesh position={[0, 1.0, 0.12]} material={mats.shirt}>
          <boxGeometry args={[0.13, 0.42, 0.1]} />
        </mesh>
        {/* head */}
        <group ref={head} position={[0, 1.3, 0]}>
          <mesh position={[0, 0.05, 0]} material={mats.skin}>
            <cylinderGeometry args={[0.04, 0.05, 0.1, 8]} />
          </mesh>
          <mesh position={[0, 0.23, 0]} material={mats.skin}>
            <sphereGeometry args={[0.17, 20, 16]} />
          </mesh>
          {/* hijab: wraps the head with a face opening, cap on top, drape over the shoulders */}
          <mesh position={[0, 0.23, -0.005]} material={mats.hijab}>
            <sphereGeometry args={[0.188, 22, 16, Math.PI / 2 + 0.62, Math.PI * 2 - 1.24, 0, Math.PI * 0.9]} />
          </mesh>
          <mesh position={[0, 0.23, -0.005]} material={mats.hijab}>
            <sphereGeometry args={[0.19, 22, 6, 0, Math.PI * 2, 0, 0.72]} />
          </mesh>
          <mesh position={[0, -0.02, -0.01]} material={mats.hijab}>
            <coneGeometry args={[0.27, 0.36, 20, 1, true]} />
          </mesh>
          {/* face */}
          {[-0.06, 0.06].map((x) => (
            <group key={x}>
              <mesh position={[x, 0.24, 0.155]} material={mats.eye}>
                <sphereGeometry args={[0.022, 8, 8]} />
              </mesh>
              <mesh position={[x * 1.45, 0.18, 0.145]} material={mats.blush}>
                <circleGeometry args={[0.025, 10]} />
              </mesh>
            </group>
          ))}
        </group>
        {/* arms: pivot at shoulder */}
        <group ref={armL} position={[-0.23, 1.17, 0]}>
          <mesh position={[0, -0.2, 0]} material={mats.top}>
            <capsuleGeometry args={[0.055, 0.32, 4, 8]} />
          </mesh>
          <mesh position={[0, -0.43, 0]} material={mats.skin}>
            <sphereGeometry args={[0.05, 8, 8]} />
          </mesh>
        </group>
        <group ref={armR} position={[0.23, 1.17, 0]}>
          <mesh position={[0, -0.12, 0]} material={mats.top}>
            <capsuleGeometry args={[0.055, 0.16, 4, 8]} />
          </mesh>
          <group ref={foreR} position={[0, -0.24, 0]}>
            <mesh position={[0, -0.1, 0]} material={mats.top}>
              <capsuleGeometry args={[0.05, 0.14, 4, 8]} />
            </mesh>
            <group position={[0, -0.22, 0.03]}>
              <mesh material={mats.skin}>
                <sphereGeometry args={[0.05, 8, 8]} />
              </mesh>
              {/* coffee mug */}
              <group position={[0, 0.02, 0.07]}>
                <mesh material={mats.mug}>
                  <cylinderGeometry args={[0.045, 0.04, 0.1, 12]} />
                </mesh>
                <mesh position={[0, 0.045, 0]} rotation-x={-Math.PI / 2} material={mats.coffee}>
                  <circleGeometry args={[0.04, 12]} />
                </mesh>
                <mesh position={[0.05, 0, 0]} rotation-y={Math.PI / 2} material={mats.mug}>
                  <torusGeometry args={[0.025, 0.008, 6, 12]} />
                </mesh>
              </group>
            </group>
          </group>
        </group>
      </group>
    </group>
  );
}
