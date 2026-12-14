"use client";
import { useGLTF, useFBO, useTexture } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";
import { store, useStore, openPanel } from "@/lib/store";
import { PRODUCTS, PROFILE } from "@/lib/content";
import { drawFloor } from "@/lib/textures";
import Hotspot from "./Hotspot";
import Avatar from "./Avatar";
import { M } from "./models";
import { tex } from "./Aisle";

// The miniature world lives far away from the store and is filmed into a texture.
const D = new THREE.Vector3(80, 0, 0);

const vert = /* glsl */ `
  uniform float uR;
  varying vec2 vP;
  varying vec3 vN;
  varying vec3 vV;
  void main() {
    vP = vec2(position.x, -position.z) / (2.0 * uR);
    vN = normalize(normalMatrix * normal);
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vV = normalize(-mv.xyz);
    gl_Position = projectionMatrix * mv;
  }
`;

const frag = /* glsl */ `
  uniform sampler2D uScene;
  uniform sampler2D uPhoto;
  uniform float uMix;
  uniform float uTime;
  uniform float uHover;
  varying vec2 vP;
  varying vec3 vN;
  varying vec3 vV;

  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7))) * 43758.5453); }
  float noise(vec2 p){
    vec2 i = floor(p), f = fract(p);
    vec2 u = f*f*(3.0-2.0*f);
    return mix(mix(hash(i), hash(i+vec2(1,0)), u.x), mix(hash(i+vec2(0,1)), hash(i+vec2(1,1)), u.x), u.y);
  }

  void main() {
    float r = length(vP) * 2.0;               // 0 centre .. 1 rim
    float k = 0.55 + uHover * 0.12;           // fisheye strength
    vec2 suv = 0.5 + vP * (1.0 - k * 0.35 + k * r * r * 0.55);
    suv.x = 1.0 - suv.x;                      // it's a mirror
    vec3 world = texture2D(uScene, suv).rgb;

    // the real photo: cover-fit a portrait image into the disc, with the same bulge
    // click reveal: the 2D drawing (itself a round mirror) with a soft fisheye bulge
    vec2 dq = vP * (0.9 + 0.36 * r * r);
    vec2 puv = vec2(0.5 + dq.x * 2.0 * 0.455, 0.494 + dq.y * 2.0 * 0.332);
    vec3 photo = pow(texture2D(uPhoto, puv).rgb, vec3(0.85)) * 1.18;

    // dissolve from world -> photo with a glowing phosphor edge
    float n = noise(vP * 14.0 + uTime * 0.2);
    float edge = 0.08;
    float cut = uMix * (1.0 + edge) - edge;
    float m = smoothstep(cut, cut + edge, n);
    float band = smoothstep(cut, cut + edge * 0.5, n) - smoothstep(cut + edge * 0.5, cut + edge, n);
    vec3 col = mix(photo, world, m);
    col += vec3(0.62, 1.0, 0.69) * band * step(0.001, uMix) * step(uMix, 0.999) * 1.4;

    // convex glass: darker rim, green-ish tint, soft highlight
    float fres = pow(1.0 - max(dot(vN, vV), 0.0), 2.0);
    col *= mix(1.0, 0.35, smoothstep(0.75, 1.0, r));
    col = mix(col, col * vec3(0.92, 1.04, 0.95), 0.6);
    col += fres * 0.25;
    float spec = smoothstep(0.24, 0.0, length(vP - vec2(-0.18, 0.2)));
    col += spec * 0.18;
    col += smoothstep(0.03, 0.0, abs(length(vP - vec2(-0.05, 0.08)) - 0.33)) * 0.06; // arc reflection
    gl_FragColor = vec4(col, 1.0);
  }
`;

export function Diorama() {
  const mats = useMemo(() => {
    return {
      floor: new THREE.MeshLambertMaterial({ map: tex(drawFloor(256), [3, 3]) }),
      wall: new THREE.MeshLambertMaterial({ color: "#8fa58a" }),
      shelf: new THREE.MeshLambertMaterial({ color: "#2b302c" }),
      tube: new THREE.MeshBasicMaterial({ color: "#eaffef" }),
      boxes: PRODUCTS.map((p) => new THREE.MeshLambertMaterial({ color: p.color })),
    };
  }, []);
  const boxes = useMemo(() => {
    const out = [];
    let s = 7;
    const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
    for (const side of [-1, 1])
      for (const y of [0.35, 0.8, 1.25, 1.7])
        for (let z = -1.6; z < 1.4; z += 0.22 + r() * 0.06) out.push([side * 1.35, y + 0.12, z, Math.floor(r() * PRODUCTS.length), 0.16 + r() * 0.1]);
    return out;
  }, []);
  return (
    <group position={D}>
      <mesh rotation-x={-Math.PI / 2} material={mats.floor}>
        <planeGeometry args={[4, 5]} />
      </mesh>
      <mesh position={[0, 1.6, -2.2]} material={mats.wall}>
        <planeGeometry args={[4, 3.2]} />
      </mesh>
      {[-1, 1].map((side) => (
        <group key={side}>
          <mesh position={[side * 1.45, 1.0, -0.1]} material={mats.shelf}>
            <boxGeometry args={[0.05, 2.0, 3.2]} />
          </mesh>
          {[0.35, 0.8, 1.25, 1.7].map((y) => (
            <mesh key={y} position={[side * 1.3, y, -0.1]} material={mats.shelf}>
              <boxGeometry args={[0.35, 0.03, 3.2]} />
            </mesh>
          ))}
        </group>
      ))}
      {boxes.map(([x, y, z, i, h], j) => (
        <mesh key={j} position={[x, y + h / 2 - 0.1, z]} material={mats.boxes[i]}>
          <boxGeometry args={[0.18, h, 0.16]} />
        </mesh>
      ))}
      <mesh position={[0, 2.9, -0.4]} material={mats.tube}>
        <boxGeometry args={[0.08, 0.04, 1.6]} />
      </mesh>
      <pointLight position={[0, 2.6, 0.8]} intensity={9} distance={7} decay={1.5} color="#e8ffe9" />
      <pointLight position={[0.8, 1.6, 1.6]} intensity={3} distance={4} decay={1.5} color="#ffc9a0" />
      <Avatar position={[0, 0, -0.2]} />
    </group>
  );
}

export default function Mirror(props) {
  const { scene } = useGLTF(M.mirror);
  const photo = useTexture(PROFILE.avatar); // 2D drawing revealed on click
  const fbo = useFBO(320, 320, { samples: 0, depthBuffer: true });
  const cam = useMemo(() => {
    const c = new THREE.PerspectiveCamera(88, 1, 0.05, 30);
    c.position.set(D.x + 0.15, 1.5, 2.3);
    c.lookAt(D.x, 1.15, -0.4);
    return c;
  }, []);
  const mirrorReal = useStore((s) => s.mirrorReal);

  // normalise the mirror model and measure its glass disc
  const { obj, glass } = useMemo(() => {
    const s = scene.clone(true);
    s.updateMatrixWorld(true);
    const all = new THREE.Box3().setFromObject(s);
    const c = all.getCenter(new THREE.Vector3());
    let gb = null;
    s.traverse((o) => {
      if (!o.isMesh) return;
      const m = o.material;
      const isGlass = /mirror/i.test(m?.name || "") && !/pole|metal|plastic/i.test(m?.name || "");
      if (isGlass) {
        gb = new THREE.Box3().setFromObject(o);
        o.visible = false;
      } else if (m && !m.userData.lambert) {
        const l = new THREE.MeshLambertMaterial({ map: m.map || null, color: m.color?.clone() || new THREE.Color("#888") });
        l.userData.lambert = true;
        o.material = l;
      }
    });
    s.position.set(-c.x, -all.min.y, -c.z);
    const g = gb || new THREE.Box3(new THREE.Vector3(-0.38, 1.55, 0.2), new THREE.Vector3(0.38, 2.31, 0.27));
    const gc = g.getCenter(new THREE.Vector3()).sub(new THREE.Vector3(c.x, all.min.y, c.z));
    const gs = g.getSize(new THREE.Vector3());
    return { obj: s, glass: { center: gc, r: Math.max(gs.x, gs.y) / 2, front: g.max.z - c.z } };
  }, [scene]);

  const R = glass.r * 0.98;
  const theta = 0.55;
  const sphereR = R / Math.sin(theta);
  const uniforms = useMemo(
    () => ({
      uScene: { value: fbo.texture },
      uPhoto: { value: photo },
      uMix: { value: 0 },
      uTime: { value: 0 },
      uHover: { value: 0 },
      uR: { value: R },
    }),
    [fbo.texture, photo, R]
  );
  useEffect(() => {
    photo.colorSpace = THREE.SRGBColorSpace;
  }, [photo]);
  // created imperatively so the renderer never holds a stale uniforms object
  const material = useMemo(() => new THREE.ShaderMaterial({ vertexShader: vert, fragmentShader: frag, uniforms }), [uniforms]);

  const frame = useRef(0);
  useFrame(({ gl, scene: sc, clock }, dt) => {
    uniforms.uTime.value = clock.elapsedTime;
    const s = store.get();
    uniforms.uHover.value = THREE.MathUtils.damp(uniforms.uHover.value, s.hovered?.id === "mirror" ? 1 : 0, 6, dt);
    uniforms.uMix.value = THREE.MathUtils.damp(uniforms.uMix.value, mirrorReal ? 1 : 0, 2.2, dt);
    // render the mini world every other frame (it's small and slow-moving)
    if (s.phase === "boot" || frame.current++ % 2) return;
    if (uniforms.uMix.value > 0.995) return;
    const prev = gl.getRenderTarget();
    gl.setRenderTarget(fbo);
    gl.render(sc, cam);
    gl.setRenderTarget(prev);
  });

  return (
    <group {...props}>
      <primitive object={obj} />
      <Hotspot
        id="mirror"
        lift={0}
        tilt={0}
        onSelect={() => {
          store.set({ mirrorReal: true });
          openPanel("mirror");
        }}
      >
        {/* convex glass: a shallow spherical cap facing +z */}
        <mesh rotation-x={Math.PI / 2} position={[glass.center.x, glass.center.y, glass.front + 0.012 - sphereR]}>
          <sphereGeometry args={[sphereR, 48, 12, 0, Math.PI * 2, 0, theta]} />
          <primitive object={material} attach="material" />
        </mesh>
      </Hotspot>
    </group>
  );
}
