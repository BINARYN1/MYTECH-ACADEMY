import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Cylinder } from '@react-three/drei';
import * as THREE from 'three';

const SonarWave: React.FC<{ active: boolean }> = ({ active }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const t = (state.clock.elapsedTime * 2) % 2;
      meshRef.current.position.z = 1.2 + t * 1.5;
      const s = 0.5 + t * 1.2;
      meshRef.current.scale.set(s, s, 1);
      if (meshRef.current.material instanceof THREE.Material) {
        meshRef.current.material.opacity = Math.max(0, 1 - t / 2);
      }
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0, 1.2]}>
      <ringGeometry args={[0.3, 0.35, 32]} />
      <meshBasicMaterial color="#00f0ff" transparent opacity={0.8} side={THREE.DoubleSide} />
    </mesh>
  );
};

export const Robotics3DScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const [isScanning, setIsScanning] = useState(true);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.4) * 0.2;
    }
    if (headRef.current && isScanning) {
      headRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 1.5) * 0.6;
    }
  });

  return (
    <group ref={groupRef} onClick={() => setIsScanning(prev => !prev)}>
      {/* Robot Base Pedestal */}
      <mesh position={[0, -1.6, 0]}>
        <cylinderGeometry args={[1.5, 1.7, 0.3, 32]} />
        <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Turntable Joint */}
      <mesh position={[0, -1.35, 0]}>
        <cylinderGeometry args={[1.0, 1.0, 0.2, 32]} />
        <meshStandardMaterial color="#f59e0b" metalness={0.7} roughness={0.4} />
      </mesh>

      {/* Main Robotic Arm Column */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.25, 0.3, 1.3, 16]} />
        <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Shoulder Joint (Servo) */}
      <mesh position={[0, 0.1, 0]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.35, 0.35, 0.7, 24]} />
        <meshStandardMaterial color="#00f0ff" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Forearm */}
      <mesh position={[0, 0.8, 0.2]} rotation={[-0.2, 0, 0]}>
        <boxGeometry args={[0.3, 1.1, 0.3]} />
        <meshStandardMaterial color="#475569" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Head / Sensor Assembly */}
      <group ref={headRef} position={[0, 1.4, 0.3]}>
        {/* Sensor Bracket */}
        <mesh position={[0, 0, 0]}>
          <boxGeometry args={[1.0, 0.4, 0.15]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} roughness={0.2} />
        </mesh>

        {/* Ultrasonic Transmitter "Eye" (Trig) */}
        <mesh position={[-0.3, 0, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.2, 24]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Ultrasonic Receiver "Eye" (Echo) */}
        <mesh position={[0.3, 0, 0.15]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.15, 0.15, 0.2, 24]} />
          <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
        </mesh>

        {/* Pulsing Sonar Beam */}
        <SonarWave active={isScanning} />

        <Text
          position={[0, 0.35, 0]}
          fontSize={0.14}
          color="#00f0ff"
          anchorX="center"
          anchorY="middle"
        >
          {isScanning ? 'SONAR: SKAN QILMOQDA (15 sm)' : 'TO‘XTATILDI'}
        </Text>
      </group>

      {/* Arduino / Controller Board on Side */}
      <group position={[1.4, -1.2, 0.5]} rotation={[-0.2, -0.6, 0]}>
        <mesh>
          <boxGeometry args={[0.8, 0.05, 1.2]} />
          <meshStandardMaterial color="#0284c7" roughness={0.3} />
        </mesh>
        {/* Microcontroller ATmega chip */}
        <mesh position={[0, 0.04, 0]}>
          <boxGeometry args={[0.2, 0.04, 0.6]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} />
        </mesh>
      </group>
    </group>
  );
};
