import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text, Line } from '@react-three/drei';
import * as THREE from 'three';
import { LEARNING_WORLDS } from '../../data/universeData';
import { LearningWorld, LearningWorldId } from '../../types/universe';
import { useTheme } from '../../context/ThemeContext';

interface UniverseStarMap3DProps {
  onSelectWorld: (world: LearningWorld) => void;
  selectedWorldId?: LearningWorldId;
  completedNodeIds?: string[];
  userLevel?: number;
}

// Custom 3D Celestial Body for each World
const CelestialWorldNode: React.FC<{
  world: LearningWorld;
  isSelected: boolean;
  isUnlocked: boolean;
  completionPercent: number;
  onClick: () => void;
}> = ({ world, isSelected, isUnlocked, completionPercent, onClick }) => {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { performanceMode } = useTheme();
  const isEco = performanceMode === 'eco';

  useFrame((state) => {
    if (!isEco && meshRef.current) {
      meshRef.current.rotation.y += 0.008;
    }
    if (!isEco && ringRef.current) {
      ringRef.current.rotation.z += 0.015;
    }
  });

  const renderWorldGeometry = () => {
    switch (world.shape) {
      case 'citadel':
        return (
          <group>
            {/* Base Step Citadel */}
            <mesh position={[0, -0.2, 0]}>
              <boxGeometry args={[0.9, 0.4, 0.9]} />
              <meshStandardMaterial color={world.accentColor} metalness={0.7} roughness={0.3} />
            </mesh>
            <mesh position={[0, 0.15, 0]}>
              <boxGeometry args={[0.6, 0.35, 0.6]} />
              <meshStandardMaterial color="#253148" metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh position={[0, 0.45, 0]}>
              <coneGeometry args={[0.3, 0.45, 4]} />
              <meshStandardMaterial color={world.emissiveColor} roughness={0.1} />
            </mesh>
          </group>
        );

      case 'torus':
        return (
          <group>
            <mesh>
              <torusGeometry args={[0.48, 0.16, 16, 32]} />
              <meshStandardMaterial color={world.accentColor} metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh>
              <sphereGeometry args={[0.22, 16, 16]} />
              <meshStandardMaterial color={world.emissiveColor} metalness={0.5} roughness={0.3} />
            </mesh>
          </group>
        );

      case 'dodecahedron':
        return (
          <mesh>
            <dodecahedronGeometry args={[0.48, 0]} />
            <meshStandardMaterial color={world.accentColor} metalness={0.85} roughness={0.2} />
          </mesh>
        );

      case 'ring':
        return (
          <group>
            <mesh>
              <sphereGeometry args={[0.32, 16, 16]} />
              <meshStandardMaterial color={world.accentColor} metalness={0.8} roughness={0.2} />
            </mesh>
            <mesh rotation={[Math.PI / 3, 0, 0]}>
              <ringGeometry args={[0.5, 0.65, 32]} />
              <meshStandardMaterial color={world.emissiveColor} side={THREE.DoubleSide} />
            </mesh>
            <mesh rotation={[-Math.PI / 3, 0, 0]}>
              <ringGeometry args={[0.55, 0.68, 32]} />
              <meshStandardMaterial color="#38BDF8" side={THREE.DoubleSide} />
            </mesh>
          </group>
        );

      case 'octahedron':
        return (
          <mesh>
            <octahedronGeometry args={[0.5, 0]} />
            <meshStandardMaterial color={world.accentColor} metalness={0.9} roughness={0.1} />
          </mesh>
        );

      case 'icosahedron':
        return (
          <mesh>
            <icosahedronGeometry args={[0.5, 0]} />
            <meshStandardMaterial color={world.accentColor} metalness={0.7} roughness={0.3} />
          </mesh>
        );

      case 'sphere':
      default:
        return (
          <mesh>
            <sphereGeometry args={[0.45, 24, 24]} />
            <meshStandardMaterial color={world.accentColor} metalness={0.6} roughness={0.4} />
          </mesh>
        );
    }
  };

  const scale = hovered ? 1.25 : isSelected ? 1.18 : 1.0;

  return (
    <group position={world.galaxyCoords}>
      <Float speed={isEco ? 0 : 2} rotationIntensity={isEco ? 0 : 0.5} floatIntensity={isEco ? 0 : 0.5}>
        <group
          ref={meshRef}
          scale={scale}
          onClick={(e) => {
            e.stopPropagation();
            onClick();
          }}
          onPointerOver={(e) => {
            e.stopPropagation();
            setHovered(true);
            document.body.style.cursor = 'pointer';
          }}
          onPointerOut={() => {
            setHovered(false);
            document.body.style.cursor = 'default';
          }}
        >
          {renderWorldGeometry()}

          {/* Selection Aura */}
          {isSelected && (
            <mesh ref={ringRef} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.8, 0.03, 16, 32]} />
              <meshBasicMaterial color="#8AB4FF" />
            </mesh>
          )}

          {/* Completion Progress Beacon */}
          {completionPercent > 0 && (
            <mesh position={[0, 0.75, 0]}>
              <sphereGeometry args={[0.08, 12, 12]} />
              <meshBasicMaterial color="#10B981" />
            </mesh>
          )}

          {/* World 3D Label */}
          <Text
            position={[0, -0.85, 0]}
            fontSize={0.22}
            color={isSelected ? '#8AB4FF' : '#F3F6FC'}
            anchorX="center"
            anchorY="middle"
          >
            {world.name}
          </Text>

          {/* Status Subtitle */}
          <Text
            position={[0, -1.08, 0]}
            fontSize={0.14}
            color={isUnlocked ? (completionPercent === 100 ? '#10B981' : '#38BDF8') : '#EF4444'}
            anchorX="center"
            anchorY="middle"
          >
            {!isUnlocked ? `LOCKED (LVL ${world.unlockedLevel})` : `${completionPercent}% TUGATILGAN`}
          </Text>
        </group>
      </Float>
    </group>
  );
};

// Constellation / Hyperlane Connection Lines between worlds
const ConstellationTracks: React.FC = () => {
  // Web Track: HTML -> CSS -> JS -> React
  const webTrack: [number, number, number][] = [
    LEARNING_WORLDS.html.galaxyCoords,
    LEARNING_WORLDS.css.galaxyCoords,
    LEARNING_WORLDS.javascript.galaxyCoords,
    LEARNING_WORLDS.react.galaxyCoords
  ];

  // Systems Track: Python -> Backend -> AI
  const systemsTrack: [number, number, number][] = [
    LEARNING_WORLDS.python.galaxyCoords,
    LEARNING_WORLDS.backend.galaxyCoords,
    LEARNING_WORLDS.ai.galaxyCoords
  ];

  // Engineering Track: Robotics -> Cyber -> GameDev
  const engTrack: [number, number, number][] = [
    LEARNING_WORLDS.robotics.galaxyCoords,
    LEARNING_WORLDS.cyber.galaxyCoords,
    LEARNING_WORLDS.gamedev.galaxyCoords
  ];

  return (
    <group>
      <Line points={webTrack} color="#38BDF8" lineWidth={1.2} dashed dashScale={10} dashSize={0.4} gapSize={0.2} />
      <Line points={systemsTrack} color="#8B5CF6" lineWidth={1.2} dashed dashScale={10} dashSize={0.4} gapSize={0.2} />
      <Line points={engTrack} color="#F59E0B" lineWidth={1.2} dashed dashScale={10} dashSize={0.4} gapSize={0.2} />
    </group>
  );
};

// Dynamic Star Dust & Energy Nebula Cluster
const GalacticStarDust: React.FC = () => {
  const pointsRef = useRef<THREE.Points>(null);
  const { performanceMode } = useTheme();
  const isEco = performanceMode === 'eco';

  const particleCount = isEco ? 40 : 120;
  const positions = React.useMemo(() => {
    const coords = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const radius = 2.5 + Math.random() * 6.0;
      const theta = Math.random() * Math.PI * 2;
      const y = (Math.random() - 0.5) * 3.5;
      coords[i * 3] = radius * Math.cos(theta);
      coords[i * 3 + 1] = y;
      coords[i * 3 + 2] = radius * Math.sin(theta);
    }
    return coords;
  }, [particleCount]);

  useFrame((state) => {
    if (!isEco && pointsRef.current) {
      pointsRef.current.rotation.y = state.clock.elapsedTime * 0.03;
    }
  });

  return (
    <points ref={pointsRef}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          args={[positions, 3]}
        />
      </bufferGeometry>
      <pointsMaterial
        size={isEco ? 0.04 : 0.06}
        color="#8AB4FF"
        transparent
        opacity={0.65}
        sizeAttenuation
      />
    </points>
  );
};

export const UniverseStarMap3D: React.FC<UniverseStarMap3DProps> = ({
  onSelectWorld,
  selectedWorldId,
  completedNodeIds = [],
  userLevel = 1
}) => {
  const worldsList = Object.values(LEARNING_WORLDS);

  return (
    <group>
      {/* Dynamic Ambient Galactic Star Dust Particles */}
      <GalacticStarDust />

      {/* Central Galactic Core Beacon */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.35, 16, 16]} />
        <meshBasicMaterial color="#8AB4FF" />
      </mesh>
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 4, 0, 0]}>
        <torusGeometry args={[0.55, 0.02, 16, 32]} />
        <meshBasicMaterial color="#38BDF8" />
      </mesh>

      {/* Outer Galactic Boundary Grid */}
      <gridHelper args={[16, 16, '#253148', '#111A29']} position={[0, -2, 0]} />

      {/* Constellation Lines */}
      <ConstellationTracks />

      {/* All 10 Learning Worlds */}
      {worldsList.map((world) => {
        const totalSectors = world.sectors.length;
        const completedCount = world.sectors.filter(s => completedNodeIds.includes(s.id)).length;
        const completionPercent = totalSectors > 0 ? Math.round((completedCount / totalSectors) * 100) : 0;
        const isUnlocked = userLevel >= world.unlockedLevel;
        const isSelected = selectedWorldId === world.id;

        return (
          <CelestialWorldNode
            key={world.id}
            world={world}
            isSelected={isSelected}
            isUnlocked={isUnlocked}
            completionPercent={completionPercent}
            onClick={() => onSelectWorld(world)}
          />
        );
      })}
    </group>
  );
};
