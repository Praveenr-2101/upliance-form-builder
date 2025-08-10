
import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

interface FloatingOrbProps {
  color: string;
  position: [number, number, number];
  distort?: number;
  speed?: number;
}

function FloatingOrb({ color, position, distort = 0.5, speed = 2 }: FloatingOrbProps) {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame(({ clock }) => {
    const t = clock.getElapsedTime();
  
    meshRef.current.position.y = position[1] + Math.sin(t * 1.5) * 0.3;
   
    meshRef.current.rotation.y += 0.005;
  });

  return (
    <Sphere ref={meshRef} args={[1, 64, 64]} position={position}>
      <MeshDistortMaterial
        color={color}
        distort={distort}
        speed={speed}
        roughness={0.1}
      />
    </Sphere>
  );
}

export default function GradientOrbs() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        background: 'radial-gradient(circle at center, #050010 0%, #000 100%)',
      }}
    >
      <Canvas camera={{ position: [0, 0, 6] }}>
        <ambientLight intensity={0.4} />
        <pointLight position={[10, 10, 10]} intensity={1.2} />
        <FloatingOrb color="#ff00ff" position={[-2.5, 0, 0]} distort={0.6} speed={2} />
        <FloatingOrb color="#00ffff" position={[2.5, 0, 0]} distort={0.4} speed={1.5} />
        <FloatingOrb color="#ffff00" position={[0, 2.2, -2]} distort={0.5} speed={2.5} />
      </Canvas>
    </div>
  );
}
