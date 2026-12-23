"use client";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { store } from "@/lib/store";
import { sfx } from "@/lib/sfx";
import { WALK, REST, FOCUS, FOCUS_OF } from "./layout";

const AUTO_SPEED = 0.03; // the cart creeps forward on its own so nobody gets stuck

export default function CameraRig() {
  const { camera, size } = useThree();
  const pos = useMemo(() => new THREE.Vector3(0, WALK.y, WALK.fromZ), []);
  const look = useMemo(() => new THREE.Vector3(0, WALK.y - 0.1, WALK.fromZ - 5), []);
  const goalPos = useMemo(() => new THREE.Vector3(), []);
  const goalLook = useMemo(() => new THREE.Vector3(), []);
  const pointer = useRef({ x: 0, y: 0 });
  const push = useRef(0); // input impulse
  const held = useRef(false);
  const pan = useRef(0); // mobile horizontal pan in explore
  const drag = useRef(null);
  const lastSqueak = useRef(0);

  // ---- input: wheel / keys / touch push the cart ----
  useEffect(() => {
    const onWheel = (e) => {
      const s = store.get();
      if (s.phase === "walk") push.current += Math.max(-40, Math.min(120, e.deltaY)) * 0.0009;
    };
    const onKey = (e, down) => {
      if (["ArrowUp", "w", "W"].includes(e.key)) held.current = down;
    };
    const kd = (e) => onKey(e, true);
    const ku = (e) => onKey(e, false);
    const onMove = (e) => {
      pointer.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    };
    const onTouchStart = (e) => {
      const t = e.touches[0];
      drag.current = { x: t.clientX, y: t.clientY };
    };
    const onTouchMove = (e) => {
      if (!drag.current) return;
      const t = e.touches[0];
      const dx = t.clientX - drag.current.x;
      const dy = t.clientY - drag.current.y;
      drag.current = { x: t.clientX, y: t.clientY };
      const s = store.get();
      if (s.phase === "walk") push.current += Math.max(0, -dy) * 0.002;
      else if (s.phase === "explore" && !s.panel) pan.current = Math.max(-1, Math.min(1, pan.current - dx * 0.005));
    };
    const onTouchEnd = () => (drag.current = null);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", kd);
    window.addEventListener("keyup", ku);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchmove", onTouchMove, { passive: true });
    window.addEventListener("touchend", onTouchEnd);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", kd);
      window.removeEventListener("keyup", ku);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, []);

  useFrame(({ clock }, dt) => {
    dt = Math.min(dt, 0.05);
    const s = store.get();
    const t = clock.elapsedTime;
    const aspect = size.width / size.height;

    if (s.phase === "boot" || s.phase === "walk") {
      let p = s.progress;
      if (s.phase === "walk") {
        const v = AUTO_SPEED * dt + push.current * 0.12 + (held.current ? 0.16 * dt : 0);
        push.current *= 0.88;
        p = Math.min(1, p + v);
        if (v > 0.0015 && t - lastSqueak.current > 0.45) {
          sfx.squeak();
          lastSqueak.current = t;
        }
        if (p !== s.progress) store.set({ progress: p });
        if (p >= 1) store.set({ phase: "explore" });
      }
      const e = 1 - Math.pow(1 - p, 1.4);
      const z = THREE.MathUtils.lerp(WALK.fromZ, WALK.toZ, e);
      const bob = s.phase === "walk" ? Math.sin(z * 4.2) * 0.012 : 0;
      goalPos.set(pointer.current.x * 0.05, WALK.y + bob + (REST.pos[1] - WALK.y) * p, z);
      // end of walk: ease the gaze up to the wall
      goalLook.set(pointer.current.x * 0.35, THREE.MathUtils.lerp(WALK.y - 0.85, REST.target[1], Math.pow(p, 3)), z - 5);
    } else {
      const f = s.focus ? FOCUS[FOCUS_OF[s.focus] || s.focus] : null;
      if (f) {
        goalPos.set(...f.pos);
        goalLook.set(...f.target);
        if (aspect < 1) {
          // portrait: panel sits at the bottom, so centre the object instead
          goalLook.x = f.pos[0] + (f.target[0] - f.pos[0]) * 0.2;
          goalPos.z += 0.9;
          goalLook.y -= 0.25;
        }
      } else {
        // explore: gentle parallax. On narrow screens, step back (but stay in
        // front of the aisle, z < AISLE.end) and swipe along the whole wall,
        // from the door on the left to the shelf on the right.
        const narrow = aspect < 1.2;
        const back = narrow ? Math.min(1.45, (1.25 - aspect) * 4.2) : 0;
        const px = narrow ? pan.current * (pan.current < 0 ? 2.75 : 2.65) : pointer.current.x * 0.35;
        goalPos.set(REST.pos[0] + px, REST.pos[1] - pointer.current.y * 0.12 + back * 0.08, REST.pos[2] + back);
        goalLook.set(REST.target[0] + px * 1.05, REST.target[1] - pointer.current.y * 0.2, REST.target[2]);
      }
      // idle breathing
      goalPos.y += Math.sin(t * 0.6) * 0.008;
    }

    const k = s.phase === "explore" ? (s.focus ? 3.2 : 4.5) : 7;
    pos.x = THREE.MathUtils.damp(pos.x, goalPos.x, k, dt);
    pos.y = THREE.MathUtils.damp(pos.y, goalPos.y, k, dt);
    pos.z = THREE.MathUtils.damp(pos.z, goalPos.z, k, dt);
    look.x = THREE.MathUtils.damp(look.x, goalLook.x, k, dt);
    look.y = THREE.MathUtils.damp(look.y, goalLook.y, k, dt);
    look.z = THREE.MathUtils.damp(look.z, goalLook.z, k, dt);
    camera.position.copy(pos);
    camera.lookAt(look);
  });
  return null;
}
