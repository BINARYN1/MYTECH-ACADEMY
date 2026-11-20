import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

const DatabaseCylinder: React.FC<{
  position: [number, number, number];
  color: string;
  name: string;
  isQuerying: boolean;
}> = ({ position, color, name, isQuerying }) => {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.rotation.y += delta * 0.8;
    }
  });

  return (
    <group ref={meshRef} position={position}>
      {/* 3 Disk Platters */}
      {[0.4, 0, -0.4].map((y, idx) => (
        <mesh key={idx} position={[0, y, 0]}>
          <cylinderGeometry args={[0.9, 0.9, 0.2, 32]} />
          <meshStandardMaterial
            color={color}
            metalness={0.8}
            roughness={0.2}
            emissive={isQuerying ? color : '#000000'}
            emissiveIntensity={isQuerying ? 0.4 : 0}
          />
        </mesh>
      ))}

      {/* Center Spindle */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 1.2, 16]} />
        <meshStandardMaterial color="#94a3b8" metalness={0.9} />
      </mesh>

      <Text
        position={[0, -0.8, 0]}
        fontSize={0.14}
        color="#f8fafc"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>
    </group>
  );
};

export const Database3DScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const [queryActive, setQueryActive] = useState(false);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <group ref={groupRef} onClick={() => setQueryActive(prev => !prev)}>
      {/* Cluster Nodes (PostgreSQL Primary + Replica Shards) */}
      <DatabaseCylinder
        position={[-1.4, 0, 0]}
        color="#3b82f6"
        name="PostgreSQL (Primary)"
        isQuerying={queryActive}
      />
      <DatabaseCylinder
        position={[1.4, 0, 0]}
        color="#06b6d4"
        name="Redis (Kesh / Replica)"
        isQuerying={queryActive}
      />

      {/* Central Replicating Data Stream */}
      <mesh position={[0, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.04, 0.04, 2.4, 16]} />
        <meshBasicMaterial color="#00f0ff" />
      </mesh>

      {/* Query Status */}
      <Text
        position={[0, -1.8, 0]}
        fontSize={0.16}
        color={queryActive ? '#00f0ff' : '#94a3b8'}
        anchorX="center"
        anchorY="middle"
      >
        {queryActive ? 'SELECT * FROM users JOIN courses... (0.4ms)' : 'KLIKLANG: SQL SO‘ROVNI ISHGA TUSHIRISH'}
      </Text>
    </group>
  );
};
