"use client";
import React, { useRef, useState, useEffect, useMemo } from "react";
import { useGLTF, Center } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function TVModel({ onTVClick, isStatic }) {
  const group = useRef();
  const { scene } = useGLTF("/tv_model.glb"); 
  const [hovered, setHovered] = useState(false);

  // 1. Create a persistent canvas for the noise
  const staticData = useMemo(() => {
    const size = 128; // Smaller size makes the "grain" look bigger/more retro
    const canvas = document.createElement("canvas");
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext("2d");
    const texture = new THREE.CanvasTexture(canvas);
    
    // NearestFilter is KEY for that pixelated static look
    texture.magFilter = THREE.NearestFilter;
    texture.minFilter = THREE.NearestFilter;
    
    return { texture, ctx, canvas, size };
  }, []);

  // 2. The Animation Loop
  useFrame((state) => {
    if (isStatic) {
      const { ctx, size, texture } = staticData;
      const imageData = ctx.createImageData(size, size);
      
      // Fill with random grey values
      for (let i = 0; i < imageData.data.length; i += 4) {
        const value = Math.random() * 255;
        imageData.data[i] = value;     // R
        imageData.data[i + 1] = value; // G
        imageData.data[i + 2] = value; // B
        imageData.data[i + 3] = 255;   // Alpha (Full opacity)
      }
      
      ctx.putImageData(imageData, 0, 0);
      texture.needsUpdate = true; // Tell Three.js the image changed
      
      // Optional: Add a slight jitter to the TV itself
      if (group.current) {
        group.current.position.x = (Math.random() - 0.5) * 0.02;
      }
    }
  });

  if (!scene) return null;

  return (
    <group ref={group} onClick={onTVClick} position={[0, -2.5, 0]}>
      <Center top>
        <primitive 
          object={scene} 
          scale={0.5} 
          onPointerOver={() => setHovered(true)}
          onPointerOut={() => setHovered(false)}
        />
      </Center>

      {/* 3. The Static Plane */}
      {isStatic && (
        <mesh position={[-0.3, 2.2, 0.7]}> 
          <planeGeometry args={[1.9, 1.6]} />
          {/* We use basic material here so lighting doesn't wash out the static */}
          <meshBasicMaterial map={staticData.texture} transparent opacity={0.9} />
        </mesh>
      )}
    </group>
  );
}