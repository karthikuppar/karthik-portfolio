import { useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import {
  Float,
  MeshDistortMaterial,
  PerspectiveCamera,
  Environment,
  ContactShadows,
  Stars,
  TorusKnot,
  Icosahedron
} from "@react-three/drei";
import * as THREE from "three";

function AnimatedShape({ position, color, speed, factor, type }: any) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    meshRef.current.rotation.x = t * 0.2 * speed;
    meshRef.current.rotation.y = t * 0.3 * speed;
    // Gentle floating based on time
    meshRef.current.position.y = position[1] + Math.sin(t * speed) * 0.2;
  });

  return (
    <Float speed={speed} rotationIntensity={factor} floatIntensity={factor}>
      {
        type === "torus" && (
          <TorusKnot ref={meshRef} args={[1, 0.3, 128, 16]} position={position}>
            <MeshDistortMaterial
              color={color}
              envMapIntensity={0.5}
              clearcoat={1}
              clearcoatRoughness={0}
              metalness={0.5}
              roughness={0.1} // Glassy look
              distort={0.3}
              speed={2}
            />
          </TorusKnot>
        )
      }
      {
        type === "icosa" && (
          <Icosahedron ref={meshRef} args={[1, 1]} position={position}>
            <MeshDistortMaterial
              color={color}
              envMapIntensity={1}
              clearcoat={1}
              metalness={0.8} // Metallic look
              roughness={0.2}
              distort={0.4}
              speed={3}
            />
          </Icosahedron>
        )
      }
      {
        type === "sphere" && (
          <mesh ref={meshRef} position={position}>
            <sphereGeometry args={[0.8, 32, 32]} />
            <MeshDistortMaterial
              color={color}
              envMapIntensity={0.8}
              roughness={0}
              metalness={1}
              distort={0.5}
              speed={1.5}
            />
          </mesh>
        )
      }
    </Float >
  );
}

function MovingLights() {
  const lightRef = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (lightRef.current) {
      lightRef.current.position.x = Math.sin(state.clock.elapsedTime) * 10;
      lightRef.current.position.y = Math.cos(state.clock.elapsedTime) * 10;
    }
  });
  return <pointLight ref={lightRef} intensity={20} distance={20} color="#0DE5FF" />;
}

export function Scene3D() {
  return (
    <div className="absolute inset-0 -z-10 bg-[#09090b]">
      <Canvas>
        <PerspectiveCamera makeDefault position={[0, 0, 10]} fov={50} />

        {/* Professional Studio Lighting */}
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={10} color="#26D962" />
        <spotLight position={[-10, -10, -10]} angle={0.15} penumbra={1} intensity={10} color="#AA55FF" />
        <MovingLights />

        {/* Environment for reflections */}
        <Environment preset="city" />

        {/* Background Particles - The "Space" Feel */}
        <Stars radius={100} depth={60} count={7000} factor={6} saturation={0} fade speed={1.5} />

        {/* Floating Abstract Shapes */}
        <AnimatedShape position={[-6, 3, -6]} color="#26D962" speed={0.3} factor={1} type="torus" />
        <AnimatedShape position={[7, -4, -5]} color="#AA55FF" speed={0.3} factor={1.5} type="icosa" />
        <AnimatedShape position={[0, 5, -8]} color="#0DE5FF" speed={0.2} factor={2} type="sphere" />

        <AnimatedShape position={[-9, -5, -9]} color="#AA55FF" speed={0.5} factor={0.5} type="sphere" />
        <AnimatedShape position={[8, 6, -10]} color="#0DE5FF" speed={0.5} factor={0.5} type="torus" />

      </Canvas>

      {/* Overlay to blend 3D with UI */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(to bottom, transparent 0%, rgba(9, 9, 11, 0.8) 100%)'
        }}
      />
    </div>
  );
}
