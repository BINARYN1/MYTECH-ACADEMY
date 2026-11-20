import React, { useRef, useMemo, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Line } from '@react-three/drei';
import * as THREE from 'three';

interface NeuronProps {
  position: [number, number, number];
  color: string;
  label: string;
  isActivated: boolean;
  onClick: () => void;
}

const Neuron: React.FC<NeuronProps> = ({ position, color, label, isActivated, onClick }) => {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      const pulse = isActivated
        ? 1.2 + Math.sin(state.clock.elapsedTime * 8) * 0.2
        : 1.0 + Math.sin(state.clock.elapsedTime * 2 + position[1]) * 0.05;
      meshRef.current.scale.setScalar(pulse);
    }
  });

  return (
    <group position={position}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onClick();
        }}
      >
        <sphereGeometry args={[0.22, 24, 24]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={isActivated ? 1.5 : 0.6}
          roughness={0.2}
          metalness={0.8}
        />
      </mesh>
      <Text
        position={[0, -0.35, 0]}
        fontSize={0.12}
        color="#cbd5e1"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
};

export const NeuralNetwork3DScene: React.FC = () => {
  const groupRef = useRef<THREE.Group>(null);
  const [pulseWave, setPulseWave] = useState(0);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.25;
      groupRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.2) * 0.1;
    }
  });

  // Layer coordinates
  const layers = useMemo(() => {
    return [
      // Input layer (X = -2.2)
      [
        { pos: [-2.2, 1.2, 0] as [number, number, number], label: 'x₁ (Text)', color: '#00f0ff' },
        { pos: [-2.2, 0, 0] as [number, number, number], label: 'x₂ (Image)', color: '#00f0ff' },
        { pos: [-2.2, -1.2, 0] as [number, number, number], label: 'x₃ (Audio)', color: '#00f0ff' }
      ],
      // Hidden layer 1 (X = -0.7)
      [
        { pos: [-0.7, 1.5, 0] as [number, number, number], label: 'h₁', color: '#a855f7' },
        { pos: [-0.7, 0.5, 0] as [number, number, number], label: 'h₂', color: '#a855f7' },
        { pos: [-0.7, -0.5, 0] as [number, number, number], label: 'h₃', color: '#a855f7' },
        { pos: [-0.7, -1.5, 0] as [number, number, number], label: 'h₄', color: '#a855f7' }
      ],
      // Hidden layer 2 (X = 0.8)
      [
        { pos: [0.8, 1.2, 0] as [number, number, number], label: 'h₅', color: '#ec4899' },
        { pos: [0.8, 0, 0] as [number, number, number], label: 'h₆', color: '#ec4899' },
        { pos: [0.8, -1.2, 0] as [number, number, number], label: 'h₇', color: '#ec4899' }
      ],
      // Output layer (X = 2.3)
      [
        { pos: [2.3, 0.6, 0] as [number, number, number], label: 'y₁ (Class A)', color: '#10b981' },
        { pos: [2.3, -0.6, 0] as [number, number, number], label: 'y₂ (Class B)', color: '#10b981' }
      ]
    ];
  }, []);

  // Compute synapse connections between adjacent layers
  const synapses = useMemo(() => {
    const lines: { start: [number, number, number]; end: [number, number, number] }[] = [];
    for (let l = 0; l < layers.length - 1; l++) {
      const currentLayer = layers[l];
      const nextLayer = layers[l + 1];
      currentLayer.forEach(n1 => {
        nextLayer.forEach(n2 => {
          lines.push({ start: n1.pos, end: n2.pos });
        });
      });
    }
    return lines;
  }, [layers]);

  const triggerActivation = () => {
    setPulseWave(prev => prev + 1);
  };

  return (
    <group ref={groupRef} onClick={triggerActivation}>
      {/* Synaptic connection lines */}
      {synapses.map((s, idx) => (
        <Line
          key={idx}
          points={[s.start, s.end]}
          color="#475569"
          transparent
          opacity={0.35}
          lineWidth={1}
        />
      ))}

      {/* Neurons */}
      {layers.map((layer, lIdx) =>
        layer.map((n, nIdx) => (
          <Neuron
            key={`${lIdx}-${nIdx}`}
            position={n.pos}
            color={n.color}
            label={n.label}
            isActivated={pulseWave % 2 === 1}
            onClick={triggerActivation}
          />
        ))
      )}
    </group>
  );
};
