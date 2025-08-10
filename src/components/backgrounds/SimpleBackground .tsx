import React from 'react';
import { Canvas } from '@react-three/fiber';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const SimpleBackground = () => {
  return (
    <div style={{ position: 'fixed', inset: 0, zIndex: 0 }}>
      <Canvas camera={{ position: [0, 0, 1], fov: 75 }}>
        <color attach="background" args={['#1a1a1a']} />
        <ambientLight intensity={0.5} />
        <GradientPlane />
      </Canvas>
    </div>
  );
};

const GradientPlane = () => {
  const mesh = React.useRef<THREE.Mesh>(null);

  useFrame(() => {
    if (mesh.current) {
      mesh.current.rotation.y += 0.001; 
    }
  });

  return (
    <mesh ref={mesh} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.5, 0]}>
      <planeGeometry args={[200, 200]} />
      <meshBasicMaterial
        transparent
        opacity={0.5}
        depthWrite={false}
        color={new THREE.Color(0x000000)}
        side={THREE.DoubleSide}
      />
      <meshBasicMaterial
        transparent
        opacity={0.5}
        depthWrite={false}
        color={new THREE.Color(0x00ffff)}
        side={THREE.DoubleSide}
        blending={THREE.AdditiveBlending}
      />
    </mesh>
  );
};

export default SimpleBackground;
