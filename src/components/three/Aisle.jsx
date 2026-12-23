"use client";
import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { PRODUCTS } from "@/lib/content";
import { store, useStore } from "@/lib/store";
import { sfx } from "@/lib/sfx";
import { drawFloor, drawLabel, drawWall, drawAisleSign } from "@/lib/textures";
import { AISLE, CEILING, NOOK, WALL_Z } from "./layout";

export function tex(canvas, repeat = [1, 1]) {
  const t = new THREE.CanvasTexture(canvas);
  t.colorSpace = THREE.SRGBColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(...repeat);
  t.anisotropy = 8;
  return t;
}

function rand(seed) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const LEVELS = [0.12, 0.55, 0.98, 1.41, 1.84];

function Products() {
  const phase = useStore((s) => s.phase);
  const { mats, geos, placements } = useMemo(() => {
    const mats = PRODUCTS.map((p) => new THREE.MeshLambertMaterial({ map: tex(drawLabel(p)) }));
    const dims = [
      [0.2, 0.3, 0.16],
      [0.16, 0.22, 0.16],
      [0.24, 0.18, 0.18],
      [0.14, 0.26, 0.14],
    ];
    const geos = PRODUCTS.map((_, i) => {
      const d = dims[i % dims.length];
      if (i % 5 === 2) return new THREE.CylinderGeometry(d[0] * 0.45, d[0] * 0.45, d[1], 10);
      return new THREE.BoxGeometry(...d);
    });
    // deterministic fill of shelves on both sides
    const r = rand(42);
    const placements = PRODUCTS.map(() => []);
    for (const side of [-1, 1]) {
      const x = side * (AISLE.halfWidth - 0.05);
      LEVELS.forEach((y, li) => {
        let z = AISLE.end + 0.15;
        let run = Math.floor(r() * PRODUCTS.length);
        let runLeft = 3 + Math.floor(r() * 6);
        while (z < AISLE.start - 0.15) {
          if (runLeft-- <= 0) {
            run = Math.floor(r() * PRODUCTS.length);
            runLeft = 3 + Math.floor(r() * 6);
            if (r() < 0.12) {
              z += 0.4; // empty gap on the shelf, a little eerie
              continue;
            }
          }
          const d = dims[run % dims.length];
          const h = run % 5 === 2 ? d[1] : d[1];
          placements[run].push([x + (r() - 0.5) * 0.04 - side * 0.12, y + 0.02 + h / 2, z, (r() - 0.5) * 0.12 + (side < 0 ? Math.PI / 2 : -Math.PI / 2)]);
          z += (run % 5 === 2 ? d[0] : d[0]) + 0.015;
        }
        void li;
      });
    }
    return { mats, geos, placements };
  }, []);

  const refs = useRef([]);
  useEffect(() => {
    const m = new THREE.Matrix4();
    const q = new THREE.Quaternion();
    const e = new THREE.Euler();
    const one = new THREE.Vector3(1, 1, 1);
    refs.current.forEach((mesh, i) => {
      if (!mesh) return;
      placements[i].forEach(([x, y, z, ry], j) => {
        e.set(0, ry, 0);
        q.setFromEuler(e);
        m.compose(new THREE.Vector3(x, y, z), q, one);
        mesh.setMatrixAt(j, m);
      });
      mesh.instanceMatrix.needsUpdate = true;
      mesh.computeBoundingSphere();
    });
  }, [placements]);

  const over = (i) => (e) => {
    if (store.get().phase !== "walk" && store.get().phase !== "explore") return;
    e.stopPropagation();
    const p = PRODUCTS[i];
    sfx.hover();
    store.set({ hovered: { id: "product", label: p.name, line: p.line } });
  };
  const out = () => store.set({ hovered: null });

  return PRODUCTS.map((p, i) => (
    <instancedMesh
      key={p.name}
      ref={(r) => (refs.current[i] = r)}
      args={[geos[i], mats[i], placements[i].length]}
      onPointerOver={phase === "walk" ? over(i) : undefined}
      onPointerOut={phase === "walk" ? out : undefined}
    />
  ));
}

function ShelfSide({ side, mat, tagMat, backMat }) {
  const len = AISLE.start - AISLE.end;
  const cz = (AISLE.start + AISLE.end) / 2;
  const x = side * AISLE.halfWidth;
  const backX = x + side * (AISLE.shelfDepth / 2);
  return (
    <group>
      {/* back panel with pegboard look */}
      <mesh position={[backX, AISLE.height / 2, cz]} material={backMat}>
        <boxGeometry args={[0.04, AISLE.height, len]} />
      </mesh>
      {/* shelf boards + price strips */}
      {LEVELS.map((y) => (
        <group key={y}>
          <mesh position={[x + side * 0.02, y, cz]} material={mat}>
            <boxGeometry args={[AISLE.shelfDepth - 0.04, 0.035, len]} />
          </mesh>
          <mesh position={[x - side * (AISLE.shelfDepth / 2 - 0.02), y - 0.01, cz]} material={tagMat}>
            <boxGeometry args={[0.012, 0.055, len]} />
          </mesh>
        </group>
      ))}
      {/* base kick */}
      <mesh position={[x, 0.05, cz]} material={mat}>
        <boxGeometry args={[AISLE.shelfDepth, 0.1, len]} />
      </mesh>
      {/* end caps */}
      {[AISLE.start, AISLE.end].map((z) => (
        <mesh key={z} position={[x + side * 0.0, AISLE.height / 2, z]} material={mat}>
          <boxGeometry args={[AISLE.shelfDepth, AISLE.height, 0.04]} />
        </mesh>
      ))}
    </group>
  );
}

function Tubes() {
  const mat = useMemo(() => new THREE.MeshBasicMaterial({ color: "#e9fff0" }), []);
  const bad = useMemo(() => new THREE.MeshBasicMaterial({ color: "#e9fff0" }), []);
  const housing = useMemo(() => new THREE.MeshLambertMaterial({ color: "#2a302a" }), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const s = store.get();
    const flick = s.lightsOff ? Math.random() > 0.5 : Math.sin(t * 9.3) * Math.sin(t * 2.1) > 0.92;
    bad.color.set(flick ? "#26302a" : "#e9fff0");
    mat.color.set(s.lightsOff && Math.random() > 0.6 ? "#26302a" : s.night ? "#e9fff0" : "#fffdf3");
  });
  const zs = [];
  for (let z = AISLE.start - 1; z > WALL_Z + 0.8; z -= 2.6) zs.push(z);
  return zs.map((z, i) => (
    <group key={z} position={[0, CEILING - 0.12, z]}>
      <mesh material={housing}>
        <boxGeometry args={[0.32, 0.06, 1.5]} />
      </mesh>
      <mesh position={[-0.07, -0.04, 0]} material={i === 2 ? bad : mat}>
        <boxGeometry args={[0.05, 0.03, 1.4]} />
      </mesh>
      <mesh position={[0.07, -0.04, 0]} material={mat}>
        <boxGeometry args={[0.05, 0.03, 1.4]} />
      </mesh>
    </group>
  ));
}

function HangingSign({ z, num, label }) {
  const t = useMemo(() => tex(drawAisleSign(num, label)), [num, label]);
  const ref = useRef();
  useFrame(({ clock }) => {
    if (ref.current) ref.current.rotation.z = Math.sin(clock.elapsedTime * 0.7 + z) * 0.015;
  });
  return (
    <group ref={ref} position={[0, CEILING - 0.55, z]}>
      {[-0.6, 0.6].map((x) => (
        <mesh key={x} position={[x, 0.3, 0]}>
          <cylinderGeometry args={[0.004, 0.004, 0.5, 4]} />
          <meshBasicMaterial color="#111" />
        </mesh>
      ))}
      <mesh>
        <boxGeometry args={[1.6, 0.5, 0.02]} />
        <meshLambertMaterial attach="material-0" color="#cfd6c8" />
        <meshLambertMaterial attach="material-1" color="#cfd6c8" />
        <meshLambertMaterial attach="material-2" color="#cfd6c8" />
        <meshLambertMaterial attach="material-3" color="#cfd6c8" />
        <meshLambertMaterial attach="material-4" map={t} />
        <meshLambertMaterial attach="material-5" map={t} />
      </mesh>
    </group>
  );
}

export default function Aisle() {
  const night = useStore((s) => s.night);
  const { floorMat, wallMat, ceilMat, shelfMat, tagMat, backMat } = useMemo(() => {
    const floor = tex(drawFloor(), [NOOK.halfWidth, 12]);
    const wall = tex(drawWall(), [6, 1.2]);
    return {
      floorMat: new THREE.MeshLambertMaterial({ map: floor }),
      wallMat: new THREE.MeshLambertMaterial({ map: wall, color: "#b5c2ab" }),
      ceilMat: new THREE.MeshLambertMaterial({ color: "#3a413a" }),
      shelfMat: new THREE.MeshLambertMaterial({ color: "#2b302c" }),
      tagMat: new THREE.MeshLambertMaterial({ color: "#e6f5df", emissive: "#2a3a2a" }),
      backMat: new THREE.MeshLambertMaterial({ color: "#1e231f" }),
    };
  }, []);
  useEffect(() => {
    wallMat.color.set(night ? "#b5c2ab" : "#e6e0d0");
  }, [night, wallMat]);

  const len = AISLE.start + 3 - WALL_Z;
  const cz = (AISLE.start + 3 + WALL_Z) / 2;

  return (
    <group>
      <mesh rotation-x={-Math.PI / 2} position={[0, 0, cz]} material={floorMat}>
        <planeGeometry args={[NOOK.halfWidth * 2, len]} />
      </mesh>
      <mesh rotation-x={Math.PI / 2} position={[0, CEILING, cz]} material={ceilMat}>
        <planeGeometry args={[NOOK.halfWidth * 2, len]} />
      </mesh>
      {[-1, 1].map((s) => (
        <mesh key={s} rotation-y={-s * Math.PI / 2} position={[s * NOOK.halfWidth, CEILING / 2, cz]} material={wallMat}>
          <planeGeometry args={[len, CEILING]} />
        </mesh>
      ))}
      {/* wall behind the start (never quite seen, closes the box) */}
      <mesh position={[0, CEILING / 2, AISLE.start + 3]} rotation-y={Math.PI} material={wallMat}>
        <planeGeometry args={[NOOK.halfWidth * 2, CEILING]} />
      </mesh>
      <ShelfSide side={-1} mat={shelfMat} tagMat={tagMat} backMat={backMat} />
      <ShelfSide side={1} mat={shelfMat} tagMat={tagMat} backMat={backMat} />
      <Products />
      <Tubes />
      <HangingSign z={10.5} num="04" label="DESIGN SUPPLIES" />
      <HangingSign z={5.2} num="05" label="SNACKS & SEMICOLONS" />
    </group>
  );
}
