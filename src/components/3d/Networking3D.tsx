import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Line } from '@react-three/drei';
import * as THREE from 'three';

export const Networking3DScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const [packetPos, setPacketPos] = useState(0);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.2;
    }
  });

  const nodes = [
    { pos: [0, 1.4, 0] as [number, number, number], label: 'DNS Server (8.8.8.8)', color: '#00f0ff' },
    { pos: [-1.6, -0.6, 0] as [number, number, number], label: 'Client 1 (Web)', color: '#10b981' },
    { pos: [1.6, -0.6, 0] as [number, number, number], label: 'Client 2 (Mobile)', color: '#ec4899' },
    { pos: [0, -1.5, 0] as [number, number, number], label: 'Cloud Gateway', color: '#8b5cf6' }
  ];

  return (
    <group ref={groupRef}>
      {/* Central Core Switch / Router */}
      <mesh position={[0, 0, 0]}>
        <octahedronGeometry args={[0.6, 0]} />
        <meshStandardMaterial color="#f59e0b" emissive="#f59e0b" emissiveIntensity={0.6} wireframe />
      </mesh>
      <Text position={[0, 0, 0]} fontSize={0.14} color="#ffffff">
        ROUTER
      </Text>

      {/* Network Nodes */}
      {nodes.map((n, i) => {
        const points = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(...n.pos)];
        const lineGeo = new THREE.BufferGeometry().setFromPoints(points);

        return (
          <group key={i}>
            <Line points={[[0, 0, 0], n.pos]} color="#475569" lineWidth={2} />
            <mesh position={n.pos}>
              <sphereGeometry args={[0.22, 24, 24]} />
              <meshStandardMaterial color={n.color} emissive={n.color} emissiveIntensity={0.5} />
            </mesh>
            <Text position={[n.pos[0], n.pos[1] + 0.35, n.pos[2]]} fontSize={0.12} color="#cbd5e1">
              {n.label}
            </Text>
          </group>
        );
      })}
    </group>
  );
};
