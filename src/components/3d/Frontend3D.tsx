import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface LayerProps {
  position: [number, number, number];
  size: [number, number, number];
  color: string;
  label: string;
  isHovered: boolean;
  onHover: (hovered: boolean) => void;
  onClick: () => void;
}

const DOMLayer: React.FC<LayerProps> = ({
  position,
  size,
  color,
  label,
  isHovered,
  onHover,
  onClick
}) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const targetZ = isHovered ? position[2] + 0.5 : position[2];

  useFrame((_, delta) => {
    if (meshRef.current) {
      meshRef.current.position.z = THREE.MathUtils.damp(
        meshRef.current.position.z,
        targetZ,
        10,
        delta
      );
    }
  });

  return (
    <group position={[position[0], position[1], 0]}>
      <mesh
        ref={meshRef}
        position={[0, 0, position[2]]}
        onPointerOver={(e) => {
          e.stopPropagation();
          onHover(true);
        }}
        onPointerOut={() => onHover(false)}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <boxGeometry args={size} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.7}
          transparent
          opacity={isHovered ? 0.95 : 0.8}
          wireframe={false}
        />
      </mesh>
      <Text
        position={[0, 0, targetZ + size[2] / 2 + 0.05]}
        fontSize={0.16}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
};

export const Frontend3DScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const [activeLayer, setActiveLayer] = useState<string | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.15;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.3) * 0.08;
    }
  });

  const layers = [
    { label: '<header> Navigatsiya', size: [3.4, 0.6, 0.08] as [number, number, number], pos: [0, 1.3, 0.1] as [number, number, number], color: '#00f0ff' },
    { label: '<main> Asosiy Kontent', size: [2.2, 1.6, 0.08] as [number, number, number], pos: [-0.6, 0.1, 0.2] as [number, number, number], color: '#3b82f6' },
    { label: '<aside> Yon Panel', size: [1.0, 1.6, 0.08] as [number, number, number], pos: [1.2, 0.1, 0.25] as [number, number, number], color: '#8b5cf6' },
    { label: '<footer> Mualliflik', size: [3.4, 0.5, 0.08] as [number, number, number], pos: [0, -1.1, 0.15] as [number, number, number], color: '#10b981' }
  ];

  return (
    <group ref={groupRef}>
      {/* 3D Browser Window Frame */}
      <RoundedBox args={[4.0, 3.4, 0.15]} radius={0.08} smoothness={4} position={[0, 0, -0.1]}>
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.8} />
      </RoundedBox>

      {/* Browser Top Controls (Circles) */}
      <mesh position={[-1.7, 1.5, 0]}>
        <circleGeometry args={[0.06, 16]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      <mesh position={[-1.5, 1.5, 0]}>
        <circleGeometry args={[0.06, 16]} />
        <meshBasicMaterial color="#f59e0b" />
      </mesh>
      <mesh position={[-1.3, 1.5, 0]}>
        <circleGeometry args={[0.06, 16]} />
        <meshBasicMaterial color="#10b981" />
      </mesh>

      {/* Interactive Floating Layers */}
      {layers.map((layer, idx) => (
        <DOMLayer
          key={layer.label}
          position={layer.pos}
          size={layer.size}
          color={layer.color}
          label={layer.label}
          isHovered={hoveredIndex === idx}
          onHover={(hovered) => setHoveredIndex(hovered ? idx : null)}
          onClick={() => setActiveLayer(layer.label)}
        />
      ))}
    </group>
  );
};
