import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import * as THREE from 'three';
import { LearningWorld, WorldSectorNode } from '../../types/universe';
import { useTheme } from '../../context/ThemeContext';

interface WorldSectorView3DProps {
  world: LearningWorld;
  selectedSectorId?: string;
  completedNodeIds: string[];
  onSelectSector: (sector: WorldSectorNode) => void;
}

// 3D Obelisk / Beacon representing a Sector Waypoint in the world
const SectorWaypointBeacon: React.FC<{
  sector: WorldSectorNode;
  index: number;
  isSelected: boolean;
  isCompleted: boolean;
  isUnlocked: boolean;
  worldAccentColor: string;
  onClick: () => void;
}> = ({ sector, index, isSelected, isCompleted, isUnlocked, worldAccentColor, onClick }) => {
  const meshRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { performanceMode } = useTheme();
  const isEco = performanceMode === 'eco';

  const beaconColor = isCompleted
    ? '#10B981' // Emerald for completed
    : isUnlocked
    ? isSelected ? '#8AB4FF' : worldAccentColor // Cyan / Accent for active
    : '#64748B'; // Muted slate for locked

  useFrame((state) => {
    if (!isEco && meshRef.current && (isSelected || hovered)) {
      meshRef.current.position.y = sector.coordinates[1] + Math.sin(state.clock.elapsedTime * 2.5) * 0.08;
    }
    if (!isEco && ringRef.current && isUnlocked) {
      ringRef.current.rotation.z += 0.02;
    }
  });

  const scale = hovered ? 1.25 : isSelected ? 1.15 : 1.0;

  return (
    <group position={sector.coordinates}>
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
        {/* Waypoint Pedestal Base */}
        <mesh position={[0, -0.4, 0]}>
          <cylinderGeometry args={[0.35, 0.45, 0.2, 6]} />
          <meshStandardMaterial color="#111A29" metalness={0.8} roughness={0.3} />
        </mesh>

        {/* Central Glowing Obelisk Crystal */}
        <mesh position={[0, 0.1, 0]}>
          <cylinderGeometry args={[0.08, 0.22, 0.8, 6]} />
          <meshStandardMaterial
            color={beaconColor}
            metalness={0.4}
            roughness={0.2}
            emissive={beaconColor}
            emissiveIntensity={isSelected ? 0.6 : isUnlocked ? 0.3 : 0.05}
          />
        </mesh>

        {/* Floating Sector Orb */}
        <mesh position={[0, 0.65, 0]}>
          <octahedronGeometry args={[0.15, 0]} />
          <meshStandardMaterial
            color={beaconColor}
            emissive={beaconColor}
            emissiveIntensity={0.8}
            roughness={0.1}
          />
        </mesh>

        {/* Orbital Energy Ring */}
        {isUnlocked && (
          <mesh ref={ringRef} position={[0, 0.1, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.42, 0.02, 12, 24]} />
            <meshBasicMaterial color={beaconColor} />
          </mesh>
        )}

        {/* Selection Ground Ring */}
        {isSelected && (
          <mesh position={[0, -0.48, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.5, 0.6, 32]} />
            <meshBasicMaterial color="#8AB4FF" side={THREE.DoubleSide} />
          </mesh>
        )}

        {/* 3D Waypoint Text Label */}
        <Text
          position={[0, 1.1, 0]}
          fontSize={0.22}
          color={isSelected ? '#8AB4FF' : isCompleted ? '#10B981' : isUnlocked ? '#F3F6FC' : '#9AA8BD'}
          anchorX="center"
          anchorY="middle"
        >
          {`${index + 1}. ${sector.title}`}
        </Text>

        {/* XP and Status subtitle */}
        <Text
          position={[0, 0.88, 0]}
          fontSize={0.13}
          color={isCompleted ? '#10B981' : isUnlocked ? '#F59E0B' : '#EF4444'}
          anchorX="center"
          anchorY="middle"
        >
          {isCompleted ? '✓ TUGATILDI' : isUnlocked ? `+${sector.xpReward} XP` : 'QULFLANGAN'}
        </Text>
      </group>
    </group>
  );
};

// 3D Citadel Landscape Foundation with Dynamic Citadel Energy
const WorldCitadelTerrain: React.FC<{ accentColor: string; completionPercent: number }> = ({ accentColor, completionPercent }) => {
  const energyRingRef = useRef<THREE.Mesh>(null);
  const { performanceMode } = useTheme();
  const isEco = performanceMode === 'eco';

  useFrame((state) => {
    if (!isEco && energyRingRef.current) {
      energyRingRef.current.rotation.z = state.clock.elapsedTime * 0.15;
    }
  });

  const energyColor = completionPercent === 100 ? '#10B981' : completionPercent > 0 ? '#38BDF8' : accentColor;

  return (
    <group position={[0, -0.6, 0]}>
      {/* Central Tech Citadel Platform */}
      <mesh position={[0, 0, 0]} receiveShadow>
        <cylinderGeometry args={[5, 5.5, 0.4, 8]} />
        <meshStandardMaterial color="#111A29" metalness={0.6} roughness={0.4} />
      </mesh>

      {/* Cyber Grid Border Ring */}
      <mesh position={[0, 0.22, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[4.8, 4.95, 32]} />
        <meshBasicMaterial color={energyColor} side={THREE.DoubleSide} />
      </mesh>

      {/* Dynamic Citadel Energy Barrier */}
      {completionPercent > 0 && (
        <mesh ref={energyRingRef} position={[0, 0.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[3.2, 3.28, 24]} />
          <meshBasicMaterial color={energyColor} side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Architectural Tech Pillars with Glowing Conduits */}
      <mesh position={[-3.8, 1.2, -1.5]}>
        <boxGeometry args={[0.6, 2.8, 0.6]} />
        <meshStandardMaterial color="#151E2C" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[-3.8, 1.2, -1.18]}>
        <boxGeometry args={[0.08, 2.2, 0.08]} />
        <meshStandardMaterial color={energyColor} emissive={energyColor} emissiveIntensity={0.5} roughness={0.2} />
      </mesh>

      <mesh position={[3.8, 1.2, -1.5]}>
        <boxGeometry args={[0.6, 2.8, 0.6]} />
        <meshStandardMaterial color="#151E2C" metalness={0.7} roughness={0.3} />
      </mesh>
      <mesh position={[3.8, 1.2, -1.18]}>
        <boxGeometry args={[0.08, 2.2, 0.08]} />
        <meshStandardMaterial color={energyColor} emissive={energyColor} emissiveIntensity={0.5} roughness={0.2} />
      </mesh>

      <mesh position={[0, 1.6, -4.2]}>
        <boxGeometry args={[1.2, 3.6, 0.8]} />
        <meshStandardMaterial color="#151E2C" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, 1.6, -3.78]}>
        <boxGeometry args={[0.2, 3.0, 0.06]} />
        <meshStandardMaterial color={energyColor} emissive={energyColor} emissiveIntensity={0.7} roughness={0.1} />
      </mesh>

      {/* Digital Floor Grid */}
      <gridHelper args={[10, 10, energyColor, '#253148']} position={[0, 0.22, 0]} />
    </group>
  );
};

export const WorldSectorView3D: React.FC<WorldSectorView3DProps> = ({
  world,
  selectedSectorId,
  completedNodeIds,
  onSelectSector
}) => {
  const totalSectors = world.sectors.length;
  const completedCount = world.sectors.filter(s => completedNodeIds.includes(s.id)).length;
  const completionPercent = totalSectors > 0 ? Math.round((completedCount / totalSectors) * 100) : 0;

  return (
    <group>
      {/* Base Citadel Landscape with Dynamic Energy State */}
      <WorldCitadelTerrain accentColor={world.accentColor} completionPercent={completionPercent} />

      {/* Waypoint Nodes in this World */}
      {world.sectors.map((sector, index) => {
        const isCompleted = completedNodeIds.includes(sector.id);
        const isUnlocked = index === 0 || completedNodeIds.includes(world.sectors[index - 1]?.id);
        const isSelected = selectedSectorId === sector.id;

        return (
          <SectorWaypointBeacon
            key={sector.id}
            sector={sector}
            index={index}
            isSelected={isSelected}
            isCompleted={isCompleted}
            isUnlocked={isUnlocked}
            worldAccentColor={world.accentColor}
            onClick={() => onSelectSector(sector)}
          />
        );
      })}
    </group>
  );
};
