"use client";
import { useMemo, useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";
import * as THREE from "three";
import { ARTWORKS, PROJECTS, PRODUCTS, TOOLTIPS } from "@/lib/content";
import { store, useStore, openPanel, addToBasket, enterSite } from "@/lib/store";
import { sfx } from "@/lib/sfx";
import { drawPoster, drawSign, drawExit, drawNote, drawLabel, drawFloor, drawWall } from "@/lib/textures";
import { tex } from "./Aisle";
import { Model } from "./Model";
import Hotspot from "./Hotspot";
import Mirror, { Diorama } from "./Mirror";
import { M } from "./models";
import { WALL_Z, SPOTS, CEILING, NOOK } from "./layout";

const POSTER_IDS = ["envguard", "hypewall", "eventease"];

function BackWall() {
  const night = useStore((s) => s.night);
  const { paint, tiles } = useMemo(() => {
    const p = new THREE.MeshLambertMaterial({ map: tex(drawWall(512, "#c3cdb7"), [3, 1.3]) });
    const t = new THREE.MeshLambertMaterial({ map: tex(drawFloor(256), [16, 2]), color: "#cfe8d0" });
    return { paint: p, tiles: t };
  }, []);
  paint.color.set(night ? "#a9b6a1" : "#efe8d8");
  return (
    <group>
      <mesh position={[0, CEILING / 2, WALL_Z]} material={paint}>
        <planeGeometry args={[NOOK.halfWidth * 2, CEILING]} />
      </mesh>
      {/* tiled wainscot + trim, grocery-store style */}
      <mesh position={[0, 0.5, WALL_Z + 0.005]} material={tiles}>
        <planeGeometry args={[NOOK.halfWidth * 2, 1.0]} />
      </mesh>
      <mesh position={[0, 1.01, WALL_Z + 0.015]}>
        <boxGeometry args={[NOOK.halfWidth * 2, 0.04, 0.03]} />
        <meshLambertMaterial color="#2f4a36" />
      </mesh>
      <mesh position={[0, 0.06, WALL_Z + 0.02]}>
        <boxGeometry args={[NOOK.halfWidth * 2, 0.12, 0.04]} />
        <meshLambertMaterial color="#1f2a22" />
      </mesh>
    </group>
  );
}

function Door() {
  const leaf = useRef();
  const [open, setOpen] = useState(false);
  const exitTex = useMemo(() => tex(drawExit()), []);
  const noteTex = useMemo(() => tex(drawNote(["STAFF ONLY", "", "→ the full", "   portfolio"], 256, 256, "#e9efe2")), []);
  useFrame((_, dt) => {
    if (leaf.current) leaf.current.rotation.y = THREE.MathUtils.damp(leaf.current.rotation.y, open ? -1.35 : 0, 3, dt);
  });
  const [x, , z] = SPOTS.door;
  return (
    <group position={[x, 0, z]}>
      {/* frame */}
      <mesh position={[0, 1.08, 0.04]}>
        <boxGeometry args={[1.08, 2.22, 0.06]} />
        <meshLambertMaterial color="#1a201b" />
      </mesh>
      {/* dark doorway behind the leaf */}
      <mesh position={[0, 1.05, 0.075]}>
        <planeGeometry args={[0.92, 2.08]} />
        <meshBasicMaterial color="#020403" />
      </mesh>
      <Hotspot
        id="door"
        lift={0}
        tilt={0}
        onSelect={() => {
          setOpen(true);
          sfx.chime();
          store.set({ focus: "door", panel: null });
          addToBasket("door");
          setTimeout(() => enterSite(), 1100);
        }}
      >
        <group ref={leaf} position={[-0.46, 0, 0.09]}>
          <mesh position={[0.46, 1.04, 0]}>
            <boxGeometry args={[0.92, 2.08, 0.04]} />
            <meshLambertMaterial color="#3b4a3e" />
          </mesh>
          {/* window glowing from the back room */}
          <mesh position={[0.46, 1.55, 0.022]}>
            <planeGeometry args={[0.6, 0.55]} />
            <meshBasicMaterial color="#2f8a4c" />
          </mesh>
          <mesh position={[0.46, 0.95, 0.022]}>
            <planeGeometry args={[0.42, 0.42]} />
            <meshLambertMaterial map={noteTex} />
          </mesh>
          <mesh position={[0.82, 1.0, 0.04]}>
            <boxGeometry args={[0.04, 0.22, 0.04]} />
            <meshLambertMaterial color="#9aa59b" />
          </mesh>
        </group>
      </Hotspot>
      <mesh position={[0, 2.38, 0.06]}>
        <planeGeometry args={[0.5, 0.19]} />
        <meshBasicMaterial map={exitTex} />
      </mesh>
    </group>
  );
}

function Polaroids() {
  const textures = useTexture(ARTWORKS.map((a) => a.sm));
  textures.forEach((t) => (t.colorSpace = THREE.SRGBColorSpace));
  const frameMat = useMemo(() => new THREE.MeshLambertMaterial({ color: "#f1ece0" }), []);
  const pinMat = useMemo(() => new THREE.MeshLambertMaterial({ color: "#c8402f", emissive: "#300" }), []);
  const [cx, cy, cz] = SPOTS.cork;
  // hand-placed, slightly messy layout
  const spots = [
    [-0.68, 0.22, -0.08], [-0.33, 0.27, 0.06], [0.02, 0.2, -0.04], [0.42, 0.26, 0.09],
    [-0.52, -0.2, 0.07], [-0.12, -0.22, -0.06], [0.3, -0.18, 0.04],
  ];
  return ARTWORKS.map((a, i) => {
    const [x, y, r] = spots[i % spots.length];
    const img = textures[i].image;
    const ar = img ? img.width / img.height : 1;
    const pw = 0.2, ph = 0.2;
    return (
      <Hotspot
        key={a.id}
        id={`polaroid-${a.id}`}
        tip={{ label: a.title, line: `${a.tag}. Pick it up.` }}
        position={[cx + x, cy + y, cz + 0.07 + i * 0.002]}
        rotation-z={r}
        lift={0.05}
        tilt={0.18}
        onSelect={() => openPanel("polaroids", { index: i }, "polaroids")}
      >
        <mesh material={frameMat}>
          <boxGeometry args={[0.25, 0.3, 0.006]} />
        </mesh>
        <mesh position={[0, 0.028, 0.0035]}>
          <planeGeometry args={[pw, ph]} />
          <meshLambertMaterial
            map={(() => {
              // cover-crop to square
              const t = textures[i];
              if (ar > 1) {
                t.repeat.set(1 / ar, 1);
                t.offset.set((1 - 1 / ar) / 2, 0);
              } else {
                t.repeat.set(1, ar);
                t.offset.set(0, (1 - ar) / 2);
              }
              return t;
            })()}
          />
        </mesh>
        <mesh position={[0, 0.13, 0.01]} material={pinMat}>
          <sphereGeometry args={[0.012, 8, 8]} />
        </mesh>
      </Hotspot>
    );
  });
}

function CorkBoard() {
  const [cx, cy, cz] = SPOTS.cork;
  const noteTex = useMemo(() => tex(drawNote(["ideas →", "brand kit", "v3 ✓"])), []);
  return (
    <group>
      {/* the model's own wall + polaroid are hidden; we pin real art instead */}
      <Model url={M.cork} size={1.95} axis="x" hide={["Wall", "Polaroid"]} position={[cx, cy - 0.58, cz - 0.02]} />
      <Polaroids />
      <mesh position={[cx + 0.76, cy - 0.05, cz + 0.07]} rotation-z={0.08}>
        <planeGeometry args={[0.17, 0.17]} />
        <meshLambertMaterial map={noteTex} />
      </mesh>
    </group>
  );
}

function Posters() {
  const textures = useMemo(
    () =>
      POSTER_IDS.map((id) => {
        const p = PROJECTS.find((x) => x.id === id);
        return tex(drawPoster(p, 420, 630));
      }),
    []
  );
  const tapeMat = useMemo(() => new THREE.MeshLambertMaterial({ color: "#e8dcb8", transparent: true, opacity: 0.8 }), []);
  return POSTER_IDS.map((id, i) => {
    const [x, y] = SPOTS.posters[i];
    const p = PROJECTS.find((q) => q.id === id);
    return (
      <Hotspot
        key={id}
        id={`poster-${id}`}
        tip={{ label: `Now showing: ${p.title}`, line: p.kicker }}
        position={[x, y, WALL_Z + 0.03 + i * 0.003]}
        rotation-z={[0.015, -0.02, 0.01][i]}
        lift={0.03}
        tilt={0.05}
        onSelect={() => openPanel("project", { id }, "posters")}
      >
        <mesh>
          <planeGeometry args={[0.54, 0.81]} />
          <meshLambertMaterial map={textures[i]} />
        </mesh>
        {[[-0.22, 0.4, 0.5], [0.22, 0.4, -0.5]].map(([tx, ty, r]) => (
          <mesh key={tx} position={[tx, ty, 0.003]} rotation-z={r} material={tapeMat}>
            <planeGeometry args={[0.12, 0.035]} />
          </mesh>
        ))}
      </Hotspot>
    );
  });
}

function Shelf() {
  const wood = useMemo(() => new THREE.MeshLambertMaterial({ color: "#8b5e3c" }), []);
  const bracket = useMemo(() => new THREE.MeshLambertMaterial({ color: "#2a2f2b" }), []);
  const jarLabel = useMemo(() => tex(drawLabel(PRODUCTS[0], 256, 128)), []);
  const [sx, sy, sz] = SPOTS.shelfTop;
  const ly = SPOTS.shelfLow[1];
  const top = sy + 0.018;
  const low = ly + 0.018;
  return (
    <group>
      {[sy, ly].map((y) => (
        <group key={y}>
          <mesh position={[sx, y, sz]} material={wood}>
            <boxGeometry args={[1.55, 0.035, 0.34]} />
          </mesh>
          {[-0.6, 0.6].map((dx) => (
            <mesh key={dx} position={[sx + dx, y - 0.08, WALL_Z + 0.08]} material={bracket}>
              <boxGeometry args={[0.025, 0.16, 0.14]} />
            </mesh>
          ))}
        </group>
      ))}

      {/* top shelf */}
      <Hotspot id="mug" position={[sx - 0.58, top, sz + 0.02]} spin onSelect={() => openPanel("mug")}>
        <Model url={M.mug} size={0.17} axis="y" rotation-y={-0.6} />
      </Hotspot>
      <Hotspot id="kitten" position={[sx - 0.17, top, sz]} spin onSelect={() => openPanel("kitten")}>
        <Model url={M.kitten} size={0.3} axis="y" rotation-y={0} />
      </Hotspot>
      <Hotspot id="controller" position={[sx + 0.25, top + 0.06, sz + 0.02]} onSelect={() => openPanel("controller")}>
        <Model url={M.controller} size={0.3} axis="x" rotation-x={0.9} position={[0, -0.04, 0]} />
      </Hotspot>
      <Hotspot id="plant" position={[sx + 0.6, top, sz]} spin onSelect={() => openPanel("plant")}>
        <Model url={M.cactus} size={0.36} axis="y" />
      </Hotspot>

      {/* low shelf */}
      <Hotspot id="laptop" position={[sx - 0.45, low, sz]} onSelect={() => openPanel("laptop")}>
        <Model url={M.laptop} size={0.46} axis="x" rotation-y={0} />
      </Hotspot>
      <Hotspot id="sketchbook" position={[sx + 0.14, low, sz + 0.02]} onSelect={() => openPanel("sketchbook")}>
        {/* stood up on its edge, cover facing out, leaning back against the wall */}
        <group position={[0, 0.135, -0.03]} rotation-x={-Math.PI / 2 + 0.16} rotation-z={0.04}>
          <Model url={M.sketchbook} size={0.4} axis="x" position={[0, -0.02, 0]} />
        </group>
      </Hotspot>
      <Hotspot
        id="caffeine"
        position={[sx + 0.58, low, sz]}
        spin
        onSelect={() => {
          addToBasket("caffeine");
          store.set({ toast: `${TOOLTIPS.caffeine.label}: ${TOOLTIPS.caffeine.line} (+1 to basket)` });
        }}
      >
        <mesh position={[0, 0.11, 0]}>
          <cylinderGeometry args={[0.075, 0.075, 0.22, 14, 1, true]} />
          <meshLambertMaterial map={jarLabel} />
        </mesh>
        <mesh position={[0, 0.235, 0]}>
          <cylinderGeometry args={[0.08, 0.08, 0.03, 14]} />
          <meshLambertMaterial color="#c8402f" />
        </mesh>
      </Hotspot>
    </group>
  );
}

function CCTV() {
  const head = useRef();
  const led = useRef();
  const [x, y, z] = SPOTS.cctv;
  useFrame(({ clock }, dt) => {
    const t = clock.elapsedTime;
    const s = store.get();
    if (head.current) {
      const watching = s.hovered?.id === "cctv" || s.focus === "cctv";
      const sweep = -0.75 + Math.sin(t * 0.35) * 0.45;
      head.current.rotation.y = THREE.MathUtils.damp(head.current.rotation.y, watching ? -0.75 : sweep, 3, dt);
    }
    if (led.current) led.current.visible = Math.sin(t * 4) > 0;
  });
  return (
    <group position={[x, y, z]}>
      <mesh position={[0, 0.05, -0.03]}>
        <boxGeometry args={[0.1, 0.16, 0.04]} />
        <meshLambertMaterial color="#d8dcd4" />
      </mesh>
      <Hotspot id="cctv" lift={0} tilt={0} onSelect={() => openPanel("cctv")}>
        <group ref={head}>
          <Model url={M.cctv} size={0.42} axis="max" rotation-y={Math.PI} position={[0, -0.12, 0.12]} />
          <mesh ref={led} position={[0.05, -0.02, 0.27]}>
            <sphereGeometry args={[0.012, 6, 6]} />
            <meshBasicMaterial color="#ff2b2b" />
          </mesh>
        </group>
      </Hotspot>
      {/* cable down the wall */}
      <mesh position={[0.08, -1.0, -0.04]}>
        <boxGeometry args={[0.015, 2.0, 0.015]} />
        <meshLambertMaterial color="#111" />
      </mesh>
    </group>
  );
}

function StoreSign() {
  const t = useMemo(() => tex(drawSign()), []);
  const ref = useRef();
  const mat = useRef();
  useFrame(({ clock }) => {
    const tt = clock.elapsedTime;
    if (ref.current) ref.current.rotation.z = Math.sin(tt * 0.6) * 0.01;
    if (mat.current) {
      const s = store.get();
      const off = s.lightsOff ? Math.random() > 0.4 : Math.sin(tt * 3.1) * Math.sin(tt * 0.7) > 0.97;
      mat.current.color.set(off ? "#555" : "#ffffff");
    }
  });
  const [x, y, z] = SPOTS.sign;
  return (
    <group ref={ref} position={[x, y, z]}>
      {[-0.7, 0.7].map((dx) => (
        <mesh key={dx} position={[dx, (CEILING - y) / 2 + 0.1, 0]}>
          <cylinderGeometry args={[0.004, 0.004, CEILING - y, 4]} />
          <meshBasicMaterial color="#0a0a0a" />
        </mesh>
      ))}
      <Hotspot id="sign" lift={0.02} tilt={0.03} onSelect={() => openPanel("sign")}>
        <mesh>
          <boxGeometry args={[1.72, 0.43, 0.06]} />
          <meshLambertMaterial attach="material-0" color="#1b221c" />
          <meshLambertMaterial attach="material-1" color="#1b221c" />
          <meshLambertMaterial attach="material-2" color="#1b221c" />
          <meshLambertMaterial attach="material-3" color="#1b221c" />
          <meshBasicMaterial attach="material-4" ref={mat} map={t} />
          <meshLambertMaterial attach="material-5" color="#1b221c" />
        </mesh>
      </Hotspot>
    </group>
  );
}

function Cat() {
  const ref = useRef();
  const legs = useRef([]);
  const tail = useRef();
  const mat = useMemo(() => new THREE.MeshLambertMaterial({ color: "#121212" }), []);
  const eye = useMemo(() => new THREE.MeshBasicMaterial({ color: "#c9ff6b" }), []);
  useFrame(({ clock }) => {
    const t = clock.elapsedTime;
    const period = 34;
    const k = (t % period) / 9; // walks for 9s of every 34s
    const g = ref.current;
    if (!g) return;
    g.visible = k < 1 && store.get().phase === "explore";
    g.position.x = -4.3 + k * 8.6;
    legs.current.forEach((l, i) => l && (l.rotation.z = Math.sin(t * 9 + (i % 2 ? Math.PI : 0) + (i > 1 ? Math.PI / 2 : 0)) * 0.5));
    if (tail.current) tail.current.rotation.z = 0.9 + Math.sin(t * 3) * 0.25;
  });
  return (
    <group ref={ref} position={[-4.3, 0, -3.1]} visible={false}>
      <Hotspot id="cat" tip={{ label: "Pixel, the store cat", line: "She runs this place. Be nice." }} lift={0.02} onSelect={() => { addToBasket("cat"); sfx.chime(); store.set({ toast: "Pixel accepts your offering. Mrrp." }); }}>
        <mesh position={[0, 0.2, 0]} rotation-z={Math.PI / 2} material={mat}>
          <capsuleGeometry args={[0.075, 0.24, 4, 8]} />
        </mesh>
        <group position={[0.19, 0.24, 0]}>
          <mesh material={mat}>
            <sphereGeometry args={[0.075, 10, 8]} />
          </mesh>
          {[-0.035, 0.035].map((z) => (
            <group key={z}>
              <mesh position={[0.01, 0.07, z]} material={mat}>
                <coneGeometry args={[0.025, 0.06, 4]} />
              </mesh>
              <mesh position={[0.065, 0.01, z]} material={eye}>
                <sphereGeometry args={[0.011, 6, 6]} />
              </mesh>
            </group>
          ))}
        </group>
        {[[0.09, 0.05], [0.09, -0.05], [-0.09, 0.05], [-0.09, -0.05]].map(([x, z], i) => (
          <group key={i} ref={(r) => (legs.current[i] = r)} position={[x, 0.14, z]}>
            <mesh position={[0, -0.07, 0]} material={mat}>
              <cylinderGeometry args={[0.016, 0.014, 0.14, 5]} />
            </mesh>
          </group>
        ))}
        <group ref={tail} position={[-0.17, 0.2, 0]}>
          <mesh position={[0, 0.1, 0]} material={mat}>
            <cylinderGeometry args={[0.012, 0.018, 0.22, 5]} />
          </mesh>
        </group>
      </Hotspot>
    </group>
  );
}

function Details() {
  const stickers = useMemo(
    () => [
      { t: tex(drawNote(["NO LOITERING", "(unless", " inspired)"], 256, 200, "#ffd0dc")), p: [-2.6, 2.55, 0.12], s: [0.3, 0.23] },
      { t: tex(drawNote(["★ HAND", "   MADE"], 200, 160, "#c8f7d2")), p: [2.05, 2.2, -0.15], s: [0.2, 0.16] },
      { t: tex(drawNote(["OPEN", "LATE*", "*always"], 200, 200, "#ffe2a8")), p: [1.95, 0.55, 0.1], s: [0.2, 0.2] },
    ],
    []
  );
  return (
    <group>
      {stickers.map((s, i) => (
        <mesh key={i} position={[s.p[0], s.p[1], WALL_Z + 0.012]} rotation-z={s.p[2]}>
          <planeGeometry args={s.s} />
          <meshLambertMaterial map={s.t} />
        </mesh>
      ))}
      {/* outlet + conduit */}
      <mesh position={[-0.95, 0.32, WALL_Z + 0.02]}>
        <boxGeometry args={[0.08, 0.12, 0.02]} />
        <meshLambertMaterial color="#e4e4dc" />
      </mesh>
      <mesh position={[0, CEILING - 0.05, WALL_Z + 0.04]}>
        <boxGeometry args={[NOOK.halfWidth * 2, 0.04, 0.04]} />
        <meshLambertMaterial color="#141814" />
      </mesh>
      {/* a crate on the floor, because every corner store has one */}
      <mesh position={[3.55, 0.18, -4.6]} rotation-y={0.3}>
        <boxGeometry args={[0.5, 0.36, 0.4]} />
        <meshLambertMaterial color="#7a5030" />
      </mesh>
    </group>
  );
}

export default function FeatureWall() {
  return (
    <group>
      <BackWall />
      <Door />
      <CorkBoard />
      <Posters />
      <Mirror position={SPOTS.mirror} rotation-y={0.12} />
      <Diorama />
      <Shelf />
      <CCTV />
      <StoreSign />
      <Cat />
      <Details />
    </group>
  );
}
