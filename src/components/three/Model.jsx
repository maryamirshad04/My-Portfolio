"use client";
import { useGLTF } from "@react-three/drei";
import { useMemo } from "react";
import * as THREE from "three";
import { clone as cloneSkinned } from "three/examples/jsm/utils/SkeletonUtils.js";

// Loads a GLB, recentres it (x/z centred, sitting on y=0), scales it so that
// `axis` ("x" | "y" | "z" | "max") measures `size` metres, and swaps PBR
// materials for cheap Lambert ones (consistent retro shading, no env map needed).
export function Model({ url, size = 1, axis = "y", hide = [], tint, emissive = 0.0, ...props }) {
  const { scene } = useGLTF(url);
  const obj = useMemo(() => {
    // SkeletonUtils.clone rebinds skinned meshes to the cloned bones; a plain
    // clone leaves them drawn at the original rig position (the kitten bug).
    const s = cloneSkinned(scene);
    s.updateMatrixWorld(true);
    const box = new THREE.Box3();
    s.traverse((o) => {
      if (!o.isMesh) return;
      const name = `${o.name} ${o.material?.name || ""}`;
      if (hide.some((h) => name.includes(h))) {
        o.visible = false;
        return;
      }
      const m = o.material;
      if (m && !m.isMeshBasicMaterial && !m.userData.lambert) {
        const l = new THREE.MeshLambertMaterial({
          map: m.map || null,
          color: m.color ? m.color.clone() : new THREE.Color("#ffffff"),
          transparent: m.transparent,
          opacity: m.opacity,
          alphaTest: m.alphaTest,
          side: m.side,
        });
        if (tint) l.color.multiply(new THREE.Color(tint));
        if (m.emissiveMap || (m.emissive && m.emissive.getHex() !== 0)) {
          l.emissive = m.emissive?.clone() || new THREE.Color("#000");
          l.emissiveMap = m.emissiveMap || null;
        }
        if (emissive && l.map) {
          l.emissive = new THREE.Color("#ffffff").multiplyScalar(emissive);
          l.emissiveMap = l.map;
        }
        l.userData.lambert = true;
        o.material = l;
      }
      box.expandByObject(o);
    });
    const sz = box.getSize(new THREE.Vector3());
    const c = box.getCenter(new THREE.Vector3());
    const ref = axis === "max" ? Math.max(sz.x, sz.y, sz.z) : sz[axis];
    const k = size / (ref || 1);
    const wrap = new THREE.Group();
    s.position.set(-c.x, -box.min.y, -c.z);
    wrap.add(s);
    wrap.scale.setScalar(k);
    wrap.userData.size = sz.multiplyScalar(k);
    return wrap;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene, size, axis]);
  return (
    <group {...props}>
      <primitive object={obj} />
    </group>
  );
}
