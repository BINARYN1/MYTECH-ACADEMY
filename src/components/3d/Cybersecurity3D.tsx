import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';

export const Cybersecurity3DScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const shieldRef = useRef<THREE.Group>(null);
  const [shieldActive, setShieldActive] = useState(true);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
    }
    if (coreRef.current) {
      coreRef.current.rotation.x += delta * 0.5;
      coreRef.current.rotation.z += delta * 0.4;
    }
    if (shieldRef.current) {
      shieldRef.current.rotation.y -= delta * 0.6;
    }
  });

  return (
    <group ref={groupRef} onClick={() => setShieldActive(prev => !prev)}>
      {/* Central Encrypted Core */}
      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.9, 1]} />
        <meshStandardMaterial
          color="#00f0ff"
          emissive="#00f0ff"
          emissiveIntensity={0.8}
          wireframe
        />
      </mesh>

      {/* Internal Protected Data Seed */}
      <mesh>
        <sphereGeometry args={[0.45, 24, 24]} />
        <meshStandardMaterial
          color="#10b981"
          emissive="#10b981"
          emissiveIntensity={1.2}
          roughness={0.1}
        />
      </mesh>

      {/* Outer Rotating Cyber Shield Rings */}
      <group ref={shieldRef}>
        {/* Ring 1 */}
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[1.7, 0.04, 16, 64]} />
          <meshBasicMaterial color={shieldActive ? '#10b981' : '#ef4444'} />
        </mesh>
        {/* Ring 2 */}
        <mesh rotation={[-Math.PI / 4, Math.PI / 3, 0]}>
          <torusGeometry args={[1.9, 0.04, 16, 64]} />
          <meshBasicMaterial color={shieldActive ? '#00f0ff' : '#f59e0b'} />
        </mesh>

        {/* Shield Hex Plates */}
        {Array.from({ length: 6 }).map((_, i) => {
          const angle = (i / 6) * Math.PI * 2;
          const x = Math.cos(angle) * 1.8;
          const z = Math.sin(angle) * 1.8;
          return (
            <mesh key={i} position={[x, 0, z]} rotation={[0, -angle, 0]}>
              <cylinderGeometry args={[0.3, 0.3, 0.05, 6]} />
              <meshStandardMaterial
                color={shieldActive ? '#059669' : '#b91c1c'}
                transparent
                opacity={0.7}
                wireframe={false}
              />
            </mesh>
          );
        })}
      </group>

      {/* Floating Status Badge */}
      <Text
        position={[0, -2.2, 0]}
        fontSize={0.18}
        color={shieldActive ? '#10b981' : '#ef4444'}
        anchorX="center"
        anchorY="middle"
      >
        {shieldActive ? 'HIMOYA QALQONI: FAOL (256-bit AES)' : 'OGOHLANTIRISH: QALQON SUSAYTIRILDI'}
      </Text>
    </group>
  );
};
