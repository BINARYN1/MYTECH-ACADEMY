// ==========================================
// MYTECH ACADEMY — 3D RPG CHARACTER VIEWER
// Three.js / React Three Fiber Dynamic Avatar with Real-time Equipment Swapping
// ==========================================

import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { EquipmentItem, EvolutionStage } from '../../types/characterEvolution';

interface Character3DViewerProps {
  stage: EvolutionStage;
  equippedItems: {
    helmet?: EquipmentItem | null;
    armor?: EquipmentItem | null;
    weapon?: EquipmentItem | null;
    aura?: EquipmentItem | null;
    accessory?: EquipmentItem | null;
  };
  customColors: {
    suitColor: string;
    visorColor: string;
    auraColor: string;
  };
}

// Internal 3D Avatar Body Component
const CharacterMeshEntity: React.FC<{
  stage: EvolutionStage;
  equippedItems: Character3DViewerProps['equippedItems'];
  customColors: Character3DViewerProps['customColors'];
}> = ({ stage, equippedItems, customColors }) => {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const auraRef = useRef<THREE.Mesh>(null);
  const wingsRef = useRef<THREE.Group>(null);

  const baseCol = useMemo(() => new THREE.Color(customColors.suitColor || stage.baseColor), [customColors, stage]);
  const visorCol = useMemo(() => new THREE.Color(customColors.visorColor || '#38bdf8'), [customColors]);
  const auraCol = useMemo(() => new THREE.Color(customColors.auraColor || stage.baseColor), [customColors, stage]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (!groupRef.current) return;

    // Organic breathing & floating
    groupRef.current.position.y = Math.sin(t * 2.2) * 0.08;

    // Slight head nodding
    if (headRef.current) {
      headRef.current.rotation.y = Math.sin(t * 1.5) * 0.1;
      headRef.current.rotation.x = Math.sin(t * 2.5) * 0.04;
    }

    // Arm idle sway
    if (leftArmRef.current) leftArmRef.current.rotation.x = Math.sin(t * 2.2) * 0.08;
    if (rightArmRef.current) rightArmRef.current.rotation.x = -Math.sin(t * 2.2) * 0.08;

    // Aura rotation
    if (auraRef.current) {
      auraRef.current.rotation.y += delta * 1.2;
      auraRef.current.rotation.z += delta * 0.5;
    }

    // Wings flapping if equipped
    if (wingsRef.current) {
      wingsRef.current.rotation.y = Math.sin(t * 4) * 0.2;
    }
  });

  return (
    <group ref={groupRef} position={[0, -0.6, 0]}>
      
      {/* 1. HEAD & VISOR / HELMET */}
      <group ref={headRef} position={[0, 1.8, 0]}>
        {/* Head Base */}
        <mesh castShadow>
          <sphereGeometry args={[0.32, 24, 24]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.8} />
        </mesh>

        {/* Visor / Eye Slot */}
        <mesh position={[0, 0.04, 0.25]}>
          <boxGeometry args={[0.38, 0.12, 0.12]} />
          <meshBasicMaterial color={visorCol} />
        </mesh>

        {/* Equipped Helmet Mesh */}
        {equippedItems.helmet && (
          <group position={[0, 0.1, 0]}>
            <mesh>
              <coneGeometry args={[0.36, 0.45, 6]} />
              <meshStandardMaterial
                color={equippedItems.helmet.visual.color}
                roughness={0.2}
                metalness={0.9}
              />
            </mesh>
            <mesh position={[0, 0.26, 0]}>
              <sphereGeometry args={[0.1, 16, 16]} />
              <meshBasicMaterial color={equippedItems.helmet.visual.glowColor || visorCol} />
            </mesh>
          </group>
        )}
      </group>

      {/* 2. TORSO & ARMOR */}
      <group position={[0, 1.05, 0]}>
        {/* Inner Body */}
        <mesh castShadow>
          <cylinderGeometry args={[0.32, 0.24, 0.9, 16]} />
          <meshStandardMaterial color={baseCol} roughness={0.4} metalness={0.7} />
        </mesh>

        {/* Chest Energy Core */}
        <mesh position={[0, 0.15, 0.28]}>
          <octahedronGeometry args={[0.12, 0]} />
          <meshBasicMaterial color={visorCol} />
        </mesh>

        {/* Equipped Armor Plates */}
        {equippedItems.armor && (
          <group>
            {/* Shoulder Pauldrons */}
            <mesh position={[-0.45, 0.35, 0]}>
              <boxGeometry args={[0.25, 0.3, 0.35]} />
              <meshStandardMaterial
                color={equippedItems.armor.visual.color}
                roughness={0.15}
                metalness={0.95}
              />
            </mesh>
            <mesh position={[0.45, 0.35, 0]}>
              <boxGeometry args={[0.25, 0.3, 0.35]} />
              <meshStandardMaterial
                color={equippedItems.armor.visual.color}
                roughness={0.15}
                metalness={0.95}
              />
            </mesh>
            {/* Chest Armor Plate */}
            <mesh position={[0, 0.05, 0.22]}>
              <boxGeometry args={[0.5, 0.6, 0.15]} />
              <meshStandardMaterial
                color={equippedItems.armor.visual.color}
                roughness={0.2}
                metalness={0.9}
              />
            </mesh>
          </group>
        )}
      </group>

      {/* 3. ARMS & WEAPON */}
      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.45, 1.3, 0]}>
        <mesh position={[0, -0.4, 0]}>
          <capsuleGeometry args={[0.09, 0.5, 8, 16]} />
          <meshStandardMaterial color={baseCol} metalness={0.8} />
        </mesh>
      </group>

      {/* Right Arm & Weapon */}
      <group ref={rightArmRef} position={[0.45, 1.3, 0]}>
        <mesh position={[0, -0.4, 0]}>
          <capsuleGeometry args={[0.09, 0.5, 8, 16]} />
          <meshStandardMaterial color={baseCol} metalness={0.8} />
        </mesh>

        {/* Equipped Weapon */}
        {equippedItems.weapon && (
          <group position={[0, -0.65, 0.25]} rotation={[0.4, 0, 0]}>
            {/* Weapon Blade / Shaft */}
            <mesh>
              <cylinderGeometry args={[0.03, 0.06, 1.4, 8]} />
              <meshStandardMaterial
                color={equippedItems.weapon.visual.color}
                emissive={equippedItems.weapon.visual.glowColor || equippedItems.weapon.visual.color}
                emissiveIntensity={0.8}
              />
            </mesh>
            {/* Energy Blade Tip */}
            <mesh position={[0, 0.75, 0]}>
              <coneGeometry args={[0.08, 0.3, 8]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        )}
      </group>

      {/* 4. LEGS */}
      <group position={[0, 0.3, 0]}>
        <mesh position={[-0.18, -0.45, 0]}>
          <capsuleGeometry args={[0.11, 0.65, 8, 16]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>
        <mesh position={[0.18, -0.45, 0]}>
          <capsuleGeometry args={[0.11, 0.65, 8, 16]} />
          <meshStandardMaterial color="#0f172a" metalness={0.8} />
        </mesh>
      </group>

      {/* 5. ACCESSORY (Wings or Floating Orb) */}
      {equippedItems.accessory && (
        <group ref={wingsRef} position={[0, 1.2, -0.3]}>
          <mesh position={[-0.6, 0.3, 0]} rotation={[0, 0.4, 0.3]}>
            <boxGeometry args={[0.8, 0.25, 0.04]} />
            <meshStandardMaterial
              color={equippedItems.accessory.visual.color}
              emissive={equippedItems.accessory.visual.glowColor || equippedItems.accessory.visual.color}
              emissiveIntensity={0.7}
            />
          </mesh>
          <mesh position={[0.6, 0.3, 0]} rotation={[0, -0.4, -0.3]}>
            <boxGeometry args={[0.8, 0.25, 0.04]} />
            <meshStandardMaterial
              color={equippedItems.accessory.visual.color}
              emissive={equippedItems.accessory.visual.glowColor || equippedItems.accessory.visual.color}
              emissiveIntensity={0.7}
            />
          </mesh>
        </group>
      )}

      {/* 6. AURA RINGS & PARTICLES */}
      {(equippedItems.aura || stage.stage >= 2) && (
        <mesh ref={auraRef} position={[0, 1.0, 0]}>
          <torusGeometry args={[0.95, 0.03, 16, 64]} />
          <meshBasicMaterial color={auraCol} transparent opacity={0.75} />
        </mesh>
      )}

      {/* Pedestal Disc */}
      <mesh position={[0, -0.85, 0]} receiveShadow>
        <cylinderGeometry args={[1.2, 1.4, 0.15, 32]} />
        <meshStandardMaterial color="#0f172a" roughness={0.3} metalness={0.9} />
      </mesh>
      <mesh position={[0, -0.77, 0]}>
        <ringGeometry args={[1.0, 1.15, 32]} />
        <meshBasicMaterial color={auraCol} />
      </mesh>
    </group>
  );
};

export const Character3DViewer: React.FC<Character3DViewerProps> = ({
  stage,
  equippedItems,
  customColors
}) => {
  return (
    <div className="relative w-full h-[360px] sm:h-[450px] rounded-2xl overflow-hidden bg-gradient-to-b from-card via-background to-black border border-border shadow-2xl select-none">
      <Canvas camera={{ position: [0, 0.8, 4.2], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <directionalLight position={[4, 6, 4]} intensity={1.5} castShadow />
        <pointLight position={[-4, 2, -2]} color={stage.baseColor} intensity={2.2} />

        <Suspense
          fallback={
            <Html center>
              <div className="text-xs font-mono text-muted-foreground animate-pulse">
                3D Qahramon yuklanmoqda...
              </div>
            </Html>
          }
        >
          <Float speed={1.5} rotationIntensity={0.15} floatIntensity={0.2}>
            <CharacterMeshEntity
              stage={stage}
              equippedItems={equippedItems}
              customColors={customColors}
            />
          </Float>
          <Sparkles count={40} scale={4} size={2} speed={0.6} color={stage.baseColor} />
        </Suspense>

        <OrbitControls
          enableZoom={false}
          enablePan={false}
          maxPolarAngle={Math.PI / 1.8}
          minPolarAngle={Math.PI / 2.6}
        />
      </Canvas>

      {/* Stage Badge Overlay */}
      <div className="absolute top-3 left-3 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2 pointer-events-none">
        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: stage.baseColor }} />
        <span className="text-xs font-bold text-white tracking-wide">
          Bosqich {stage.stage}: {stage.titleUz}
        </span>
      </div>

      {/* Rotation hint */}
      <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-lg border border-white/10 text-[10px] text-gray-400 font-mono pointer-events-none">
        Aylantirish uchun sichqonchani suring
      </div>
    </div>
  );
};
