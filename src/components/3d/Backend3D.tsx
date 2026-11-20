import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

const Packet: React.FC<{ startY: number; speed: number; color: string; offset: number }> = ({
  startY,
  speed,
  color,
  offset
}) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const time = state.clock.elapsedTime * speed + offset;
      const y = ((time % 4) - 2); // Loop from -2 to 2
      meshRef.current.position.y = y;
      const scale = Math.sin((y + 2) / 4 * Math.PI) * 0.8 + 0.2;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <mesh ref={meshRef} position={[0, startY, 1.2]}>
      <sphereGeometry args={[0.08, 16, 16]} />
      <meshStandardMaterial
        color={color}
        emissive={color}
        emissiveIntensity={2}
        roughness={0.1}
      />
    </mesh>
  );
};

export const Backend3DScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const [loadLevel, setLoadLevel] = useState<'normal' | 'high'>('normal');

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.3;
    }
  });

  const servers = [-1.2, -0.4, 0.4, 1.2];

  return (
    <group ref={groupRef} onClick={() => setLoadLevel(prev => prev === 'normal' ? 'high' : 'normal')}>
      {/* Server Rack Outer Frame */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[2.8, 3.6, 1.8]} />
        <meshStandardMaterial color="#090d16" roughness={0.7} metalness={0.8} />
      </mesh>

      {/* Rack Rails */}
      <mesh position={[-1.35, 0, 0.85]}>
        <boxGeometry args={[0.08, 3.5, 0.08]} />
        <meshStandardMaterial color="#334155" metalness={0.9} />
      </mesh>
      <mesh position={[1.35, 0, 0.85]}>
        <boxGeometry args={[0.08, 3.5, 0.08]} />
        <meshStandardMaterial color="#334155" metalness={0.9} />
      </mesh>

      {/* Individual Blade Server Units */}
      {servers.map((y, idx) => (
        <group key={idx} position={[0, y, 0.1]}>
          <RoundedBox args={[2.5, 0.65, 1.6]} radius={0.04} smoothness={4}>
            <meshStandardMaterial color="#1e293b" metalness={0.7} roughness={0.3} />
          </RoundedBox>

          {/* Front Grille vents */}
          <mesh position={[-0.4, 0, 0.82]}>
            <boxGeometry args={[1.2, 0.4, 0.02]} />
            <meshStandardMaterial color="#0f172a" roughness={0.9} />
          </mesh>

          {/* Status LEDs */}
          <mesh position={[0.7, 0.12, 0.83]}>
            <circleGeometry args={[0.04, 12]} />
            <meshBasicMaterial color={loadLevel === 'high' ? '#f59e0b' : '#10b981'} />
          </mesh>
          <mesh position={[0.85, 0.12, 0.83]}>
            <circleGeometry args={[0.04, 12]} />
            <meshBasicMaterial color="#00f0ff" />
          </mesh>
          <mesh position={[1.0, 0.12, 0.83]}>
            <circleGeometry args={[0.04, 12]} />
            <meshBasicMaterial color="#8b5cf6" />
          </mesh>

          {/* Unit Label */}
          <Text
            position={[-0.4, 0, 0.84]}
            fontSize={0.12}
            color="#94a3b8"
            anchorX="center"
            anchorY="middle"
          >
            {`SERVER CLUSTER 0${idx + 1} • 10Gbps`}
          </Text>
        </group>
      ))}

      {/* Streaming Data Packets on Vertical Highway */}
      <group position={[-0.8, 0, 0]}>
        <Packet startY={-1.5} speed={2} color="#00f0ff" offset={0} />
        <Packet startY={-1.5} speed={2} color="#00f0ff" offset={1.5} />
      </group>
      <group position={[0.8, 0, 0]}>
        <Packet startY={-1.5} speed={2.5} color="#10b981" offset={0.7} />
        <Packet startY={-1.5} speed={2.5} color="#8b5cf6" offset={2.2} />
      </group>
    </group>
  );
};
