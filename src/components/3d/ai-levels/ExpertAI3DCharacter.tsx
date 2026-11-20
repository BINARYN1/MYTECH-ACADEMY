// ============================================================================
// MYTECH ACADEMY — 3D CHARACTER 4: SOLARIS APEX (AI EXPERT)
// Radiant Solar Titan Guardian: Heavy Imperial Gold Armor, Crested War Helm,
// Slotted Fusion Furnace, 6 Segmented Photon Wings & Rotating Solar Halo.
// ============================================================================

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { AICharacterState } from '../../../types/aiTier';
import { AI_TIERS_ROSTER } from '../../../data/aiTierData';

interface ExpertAI3DCharacterProps {
  state?: AICharacterState;
  scale?: number;
}

export const ExpertAI3DCharacter: React.FC<ExpertAI3DCharacterProps> = ({
  state = 'idle',
  scale = 1.0
}) => {
  const visual = AI_TIERS_ROSTER.Expert.visual;

  // Hierarchical Body & Solar Wings Refs
  const rootRef = useRef<THREE.Group>(null);
  const helmRef = useRef<THREE.Group>(null);
  const visorRef = useRef<THREE.Mesh>(null);
  const fusionFurnaceRef = useRef<THREE.Mesh>(null);
  const furnaceRaysRef = useRef<THREE.Mesh>(null);
  const solarHaloRef = useRef<THREE.Group>(null);
  const wingsLeftGroupRef = useRef<THREE.Group>(null);
  const wingsRightGroupRef = useRef<THREE.Group>(null);
  const leftPauldronRef = useRef<THREE.Group>(null);
  const rightPauldronRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftGauntletRef = useRef<THREE.Group>(null);
  const rightGauntletRef = useRef<THREE.Group>(null);
  const lowerBodyRef = useRef<THREE.Group>(null);

  // Colors
  const primary = useMemo(() => new THREE.Color(visual.primaryColor), [visual]);
  const secondary = useMemo(() => new THREE.Color(visual.secondaryColor), [visual]);
  const accent = useMemo(() => new THREE.Color(visual.accentColor), [visual]);

  useFrame((clockState, delta) => {
    const t = clockState.clock.getElapsedTime();

    // 1. Root Imposing Warrior Posture & Hover
    if (rootRef.current) {
      if (state === 'celebrating') {
        // Grand heroic ascendance
        rootRef.current.position.y = Math.sin(t * 6) * 0.2 + 0.15;
        rootRef.current.rotation.y = Math.sin(t * 1.5) * 0.2;
      } else if (state === 'speaking') {
        // Authoritative presence
        rootRef.current.position.y = Math.sin(t * 7) * 0.05;
        rootRef.current.rotation.y = Math.sin(t * 1.6) * 0.1;
      } else if (state === 'listening') {
        // Focused martial stance
        rootRef.current.position.y = Math.sin(t * 2) * 0.03;
        rootRef.current.rotation.y = 0;
      } else {
        // Majestic idle breathing
        rootRef.current.position.y = Math.sin(t * 1.5) * 0.06;
        rootRef.current.rotation.y = Math.sin(t * 0.5) * 0.08;
      }
    }

    // 2. Helm & Crested Head Gestures
    if (helmRef.current) {
      if (state === 'listening') {
        // Precise attentive gaze
        helmRef.current.rotation.x = THREE.MathUtils.lerp(helmRef.current.rotation.x, 0.1, 0.1);
        helmRef.current.rotation.y = THREE.MathUtils.lerp(helmRef.current.rotation.y, 0.08, 0.1);
      } else if (state === 'thinking') {
        // Analytical tactical tilt
        helmRef.current.rotation.x = THREE.MathUtils.lerp(helmRef.current.rotation.x, -0.06, 0.1);
        helmRef.current.rotation.y = THREE.MathUtils.lerp(helmRef.current.rotation.y, -0.14, 0.1);
      } else if (state === 'speaking') {
        // Commanding nods
        helmRef.current.rotation.x = Math.sin(t * 9) * 0.04;
        helmRef.current.rotation.y = Math.sin(t * 2) * 0.06;
      } else if (state === 'celebrating') {
        // Triumphant chin raised high
        helmRef.current.rotation.x = THREE.MathUtils.lerp(helmRef.current.rotation.x, -0.15, 0.1);
        helmRef.current.rotation.y = Math.sin(t * 2.5) * 0.08;
      } else {
        helmRef.current.rotation.x = Math.sin(t * 1.2) * 0.02;
        helmRef.current.rotation.y = Math.sin(t * 0.8) * 0.03;
      }
    }

    // 3. Piercing Battle Visor Pulsing
    if (visorRef.current) {
      const visorMat = visorRef.current.material as THREE.MeshStandardMaterial;
      if (visorMat) {
        const speed = state === 'thinking' ? 16 : 4;
        visorMat.emissiveIntensity = 2.2 + Math.sin(t * speed) * 0.8;
      }
    }

    // 4. Slotted Solar Fusion Furnace Core
    if (fusionFurnaceRef.current) {
      const pulseSpeed = state === 'thinking' ? 14 : state === 'speaking' ? 8 : 3.5;
      const s = 1 + Math.sin(t * pulseSpeed) * 0.18;
      fusionFurnaceRef.current.scale.set(s, s, s);
      const mat = fusionFurnaceRef.current.material as THREE.MeshStandardMaterial;
      if (mat) {
        mat.emissiveIntensity = state === 'thinking' ? 3.5 : 2.2 + Math.sin(t * pulseSpeed) * 0.8;
      }
    }
    if (furnaceRaysRef.current) {
      furnaceRaysRef.current.rotation.z += delta * 1.5;
    }

    // 5. Back-Mounted Rotating Solar Disc Halo
    if (solarHaloRef.current) {
      const haloSpeed = state === 'thinking' ? 3.5 : state === 'celebrating' ? 4.0 : 0.8;
      solarHaloRef.current.rotation.z += delta * haloSpeed;
    }

    // 6. 6 Articulated Segmented Solar Photon Wings Flaring
    if (wingsLeftGroupRef.current && wingsRightGroupRef.current) {
      if (state === 'celebrating') {
        // Full majestic wingspan flare
        wingsLeftGroupRef.current.rotation.y = THREE.MathUtils.lerp(wingsLeftGroupRef.current.rotation.y, -0.7 + Math.sin(t * 8) * 0.2, 0.12);
        wingsRightGroupRef.current.rotation.y = THREE.MathUtils.lerp(wingsRightGroupRef.current.rotation.y, 0.7 - Math.sin(t * 8) * 0.2, 0.12);
      } else if (state === 'listening') {
        // Wings folding forward protective guard
        wingsLeftGroupRef.current.rotation.y = THREE.MathUtils.lerp(wingsLeftGroupRef.current.rotation.y, 0.25, 0.1);
        wingsRightGroupRef.current.rotation.y = THREE.MathUtils.lerp(wingsRightGroupRef.current.rotation.y, -0.25, 0.1);
      } else if (state === 'thinking') {
        // Wings swept tight in aerodynamic focus
        wingsLeftGroupRef.current.rotation.y = THREE.MathUtils.lerp(wingsLeftGroupRef.current.rotation.y, -0.5, 0.1);
        wingsRightGroupRef.current.rotation.y = THREE.MathUtils.lerp(wingsRightGroupRef.current.rotation.y, 0.5, 0.1);
      } else {
        // Idle gentle breathing flutter
        const wingBreath = Math.sin(t * 2.0) * 0.12;
        wingsLeftGroupRef.current.rotation.y = -0.3 + wingBreath;
        wingsRightGroupRef.current.rotation.y = 0.3 - wingBreath;
      }
    }

    // 7. Armored Gauntlet & Arms Gestures
    if (leftArmRef.current && rightArmRef.current) {
      if (state === 'celebrating') {
        // Right gauntlet raised high, left braced
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -1.8, 0.12);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.3, 0.12);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.45, 0.12);
      } else if (state === 'speaking') {
        // Authoritative martial hand gestures
        rightArmRef.current.rotation.z = -0.55 + Math.sin(t * 5) * 0.18;
        rightArmRef.current.rotation.x = 0.45 + Math.cos(t * 4) * 0.2;
        leftArmRef.current.rotation.z = 0.35;
      } else if (state === 'thinking') {
        // Right gauntlet held to chest armor
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.7, 0.1);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.8, 0.1);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.4, 0.1);
      } else {
        rightArmRef.current.rotation.z = -0.28 + Math.sin(t * 1.5) * 0.04;
        leftArmRef.current.rotation.z = 0.28 - Math.sin(t * 1.5) * 0.04;
      }
    }
  });

  return (
    <group scale={scale * visual.meshScale}>
      <Float speed={1.8} rotationIntensity={0.18} floatIntensity={0.28}>
        <group ref={rootRef}>

          {/* ============================================================== */}
          {/* 1. CRESTED SOLAR WAR HELM & BATTLE VISOR                       */}
          {/* ============================================================== */}
          <group ref={helmRef} position={[0, 0.76, 0]}>
            {/* Main Imperial Gold Helm Chassis */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.36, 0.38, 0.38]} />
              <meshStandardMaterial
                color="#f59e0b"
                metalness={0.92}
                roughness={0.16}
                envMapIntensity={2.4}
              />
            </mesh>

            {/* Crested Solar Crown Fins / Dual Swept Horns */}
            <mesh position={[-0.18, 0.24, -0.05]} rotation={[0.2, 0, -0.35]}>
              <boxGeometry args={[0.06, 0.28, 0.14]} />
              <meshStandardMaterial color="#fbbf24" metalness={0.95} roughness={0.1} />
            </mesh>
            <mesh position={[0.18, 0.24, -0.05]} rotation={[0.2, 0, 0.35]}>
              <boxGeometry args={[0.06, 0.28, 0.14]} />
              <meshStandardMaterial color="#fbbf24" metalness={0.95} roughness={0.1} />
            </mesh>

            {/* Center Solar Razor Crest */}
            <mesh position={[0, 0.28, 0.04]}>
              <boxGeometry args={[0.05, 0.22, 0.28]} />
              <meshStandardMaterial color="#d97706" metalness={0.9} />
            </mesh>

            {/* Piercing Battle Visor Slit (Blazing Solar Slit) */}
            <group position={[0, 0.04, 0.195]}>
              <mesh ref={visorRef}>
                <boxGeometry args={[0.28, 0.06, 0.03]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={accent}
                  emissiveIntensity={2.8}
                  roughness={0.05}
                />
              </mesh>
            </group>

            {/* Angular Heavy Jaw Plates & Throat Guard */}
            <mesh position={[0, -0.16, 0.12]} rotation={[0.4, 0, 0]}>
              <boxGeometry args={[0.24, 0.12, 0.16]} />
              <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
            </mesh>

            {/* Cyber Neck with Golden Conduit Columns */}
            <mesh position={[0, -0.26, 0]}>
              <cylinderGeometry args={[0.12, 0.14, 0.16, 16]} />
              <meshStandardMaterial color="#334155" metalness={0.9} />
            </mesh>
          </group>

          {/* ============================================================== */}
          {/* 2. HEAVY IMPERIAL CHEST ARMOR & SLOTTED FUSION FURNACE         */}
          {/* ============================================================== */}
          <group position={[0, 0.15, 0]}>
            {/* Pectoral Plate Armor (Gold with Dark Alloy Slats) */}
            <mesh castShadow receiveShadow position={[0, 0.22, 0]}>
              <boxGeometry args={[0.74, 0.44, 0.42]} />
              <meshStandardMaterial
                color="#f59e0b"
                metalness={0.92}
                roughness={0.18}
                envMapIntensity={2.5}
              />
            </mesh>

            {/* Dark Alloy Filigree Inlays */}
            <mesh position={[0, 0.22, 0.215]}>
              <boxGeometry args={[0.62, 0.36, 0.02]} />
              <meshStandardMaterial color="#1e293b" metalness={0.85} roughness={0.25} />
            </mesh>

            {/* ============================================================ */}
            {/* SLOTTED SOLAR FUSION FURNACE (MINIATURE SUN CORE)            */}
            {/* ============================================================ */}
            <group position={[0, 0.22, 0.23]}>
              {/* Slotted Magnetic Cage Housing */}
              <mesh>
                <cylinderGeometry args={[0.18, 0.18, 0.05, 24]} />
                <meshStandardMaterial color="#d97706" metalness={0.95} />
              </mesh>

              {/* Slotted Radial Vents */}
              <mesh ref={furnaceRaysRef} position={[0, 0, 0.03]}>
                <ringGeometry args={[0.12, 0.17, 16]} />
                <meshBasicMaterial color="#fbbf24" side={THREE.DoubleSide} />
              </mesh>

              {/* Blazing Miniature Sun Sphere */}
              <mesh ref={fusionFurnaceRef} position={[0, 0, 0.04]}>
                <sphereGeometry args={[0.11, 24, 24]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={accent}
                  emissiveIntensity={3.0}
                  roughness={0.05}
                />
              </mesh>
            </group>

            {/* Abdominal Heavy Armor Slats */}
            <group position={[0, -0.1, 0]}>
              <mesh position={[0, 0.04, 0.02]}>
                <boxGeometry args={[0.48, 0.1, 0.34]} />
                <meshStandardMaterial color="#1e293b" metalness={0.9} />
              </mesh>
              <mesh position={[0, -0.08, 0.02]}>
                <boxGeometry args={[0.44, 0.1, 0.32]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.9} />
              </mesh>
            </group>

            {/* Armored Faulds & Heavy Hip Armor */}
            <group position={[0, -0.32, 0]}>
              <mesh>
                <boxGeometry args={[0.56, 0.16, 0.36]} />
                <meshStandardMaterial color="#d97706" metalness={0.92} />
              </mesh>
              {/* Front Center Solar Emblem */}
              <mesh position={[0, 0, 0.185]}>
                <octahedronGeometry args={[0.07, 0]} />
                <meshBasicMaterial color={accent} />
              </mesh>
            </group>
          </group>

          {/* ============================================================== */}
          {/* 3. ROTATING SOLAR DISC HALO (BACK-MOUNTED)                     */}
          {/* ============================================================== */}
          <group ref={solarHaloRef} position={[0, 0.72, -0.28]}>
            {/* Primary Solar Disc */}
            <mesh>
              <torusGeometry args={[0.62, 0.032, 16, 48]} />
              <meshStandardMaterial
                color="#fbbf24"
                metalness={0.96}
                roughness={0.1}
                envMapIntensity={2.8}
              />
            </mesh>
            {/* Inner Corona Radiant Glow Ring */}
            <mesh position={[0, 0, 0.01]}>
              <ringGeometry args={[0.55, 0.64, 32]} />
              <meshBasicMaterial color={accent} side={THREE.DoubleSide} transparent opacity={0.8} />
            </mesh>
            {/* 8 Radiant Sun Rays */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((deg, i) => (
              <mesh
                key={i}
                rotation={[0, 0, (deg * Math.PI) / 180]}
                position={[Math.cos((deg * Math.PI) / 180) * 0.72, Math.sin((deg * Math.PI) / 180) * 0.72, 0]}
              >
                <boxGeometry args={[0.12, 0.025, 0.015]} />
                <meshBasicMaterial color="#fbbf24" />
              </mesh>
            ))}
          </group>

          {/* ============================================================== */}
          {/* 4. 6 ARTICULATED SEGMENTED SOLAR PHOTON WINGS                  */}
          {/* ============================================================== */}
          {/* Left Wing Assembly (3 Tiered Feather Blades) */}
          <group ref={wingsLeftGroupRef} position={[-0.24, 0.5, -0.18]}>
            {/* Upper Primary Photon Wing Blade */}
            <group rotation={[0.15, -0.4, 0.6]}>
              <mesh position={[-0.45, 0.22, 0]}>
                <boxGeometry args={[0.72, 0.08, 0.03]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.92} />
              </mesh>
              <mesh position={[-0.45, 0.22, 0.018]}>
                <boxGeometry args={[0.68, 0.03, 0.01]} />
                <meshBasicMaterial color={accent} />
              </mesh>
            </group>
            {/* Mid Secondary Photon Wing Blade */}
            <group rotation={[0.0, -0.3, 0.25]}>
              <mesh position={[-0.42, 0, 0]}>
                <boxGeometry args={[0.64, 0.07, 0.03]} />
                <meshStandardMaterial color="#d97706" metalness={0.9} />
              </mesh>
              <mesh position={[-0.42, 0, 0.018]}>
                <boxGeometry args={[0.6, 0.025, 0.01]} />
                <meshBasicMaterial color={accent} />
              </mesh>
            </group>
            {/* Lower Tertiary Photon Wing Blade */}
            <group rotation={[-0.15, -0.2, -0.1]}>
              <mesh position={[-0.38, -0.2, 0]}>
                <boxGeometry args={[0.54, 0.06, 0.03]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.92} />
              </mesh>
              <mesh position={[-0.38, -0.2, 0.018]}>
                <boxGeometry args={[0.5, 0.02, 0.01]} />
                <meshBasicMaterial color={accent} />
              </mesh>
            </group>
          </group>

          {/* Right Wing Assembly (3 Tiered Feather Blades) */}
          <group ref={wingsRightGroupRef} position={[0.24, 0.5, -0.18]}>
            {/* Upper Primary Photon Wing Blade */}
            <group rotation={[0.15, 0.4, -0.6]}>
              <mesh position={[0.45, 0.22, 0]}>
                <boxGeometry args={[0.72, 0.08, 0.03]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.92} />
              </mesh>
              <mesh position={[0.45, 0.22, 0.018]}>
                <boxGeometry args={[0.68, 0.03, 0.01]} />
                <meshBasicMaterial color={accent} />
              </mesh>
            </group>
            {/* Mid Secondary Photon Wing Blade */}
            <group rotation={[0.0, 0.3, -0.25]}>
              <mesh position={[0.42, 0, 0]}>
                <boxGeometry args={[0.64, 0.07, 0.03]} />
                <meshStandardMaterial color="#d97706" metalness={0.9} />
              </mesh>
              <mesh position={[0.42, 0, 0.018]}>
                <boxGeometry args={[0.6, 0.025, 0.01]} />
                <meshBasicMaterial color={accent} />
              </mesh>
            </group>
            {/* Lower Tertiary Photon Wing Blade */}
            <group rotation={[-0.15, 0.2, 0.1]}>
              <mesh position={[0.38, -0.2, 0]}>
                <boxGeometry args={[0.54, 0.06, 0.03]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.92} />
              </mesh>
              <mesh position={[0.38, -0.2, 0.018]}>
                <boxGeometry args={[0.5, 0.02, 0.01]} />
                <meshBasicMaterial color={accent} />
              </mesh>
            </group>
          </group>

          {/* ============================================================== */}
          {/* 5. HEAVY PAULDRONS & ARMORED GAUNTLETS                         */}
          {/* ============================================================== */}
          {/* Left Pauldron */}
          <group ref={leftPauldronRef} position={[-0.52, 0.42, 0]}>
            <mesh rotation={[0, 0, 0.25]}>
              <boxGeometry args={[0.32, 0.26, 0.38]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.92} roughness={0.16} />
            </mesh>
            {/* Rear Exhaust Vent */}
            <mesh position={[-0.08, 0.1, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.045, 0.035, 0.12, 12]} />
              <meshStandardMaterial color="#1e293b" metalness={0.95} />
            </mesh>
          </group>

          {/* Left Arm Rig */}
          <group ref={leftArmRef} position={[-0.52, 0.34, 0]}>
            {/* Bicep */}
            <mesh position={[0, -0.16, 0]}>
              <cylinderGeometry args={[0.09, 0.085, 0.24, 16]} />
              <meshStandardMaterial color="#334155" metalness={0.9} />
            </mesh>
            {/* Armored Forearm Buckler */}
            <mesh position={[0, -0.48, 0.03]}>
              <boxGeometry args={[0.16, 0.26, 0.16]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.92} />
            </mesh>
            {/* Gauntlet Hand */}
            <group ref={leftGauntletRef} position={[0, -0.66, 0.03]}>
              <mesh>
                <boxGeometry args={[0.11, 0.12, 0.08]} />
                <meshStandardMaterial color="#1e293b" metalness={0.95} />
              </mesh>
              {/* Golden Knuckle Guard */}
              <mesh position={[0, 0, 0.045]}>
                <boxGeometry args={[0.1, 0.04, 0.02]} />
                <meshBasicMaterial color="#fbbf24" />
              </mesh>
            </group>
          </group>

          {/* Right Pauldron */}
          <group ref={rightPauldronRef} position={[0.52, 0.42, 0]}>
            <mesh rotation={[0, 0, -0.25]}>
              <boxGeometry args={[0.32, 0.26, 0.38]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.92} roughness={0.16} />
            </mesh>
            {/* Rear Exhaust Vent */}
            <mesh position={[0.08, 0.1, -0.18]} rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.045, 0.035, 0.12, 12]} />
              <meshStandardMaterial color="#1e293b" metalness={0.95} />
            </mesh>
          </group>

          {/* Right Arm Rig */}
          <group ref={rightArmRef} position={[0.52, 0.34, 0]}>
            {/* Bicep */}
            <mesh position={[0, -0.16, 0]}>
              <cylinderGeometry args={[0.09, 0.085, 0.24, 16]} />
              <meshStandardMaterial color="#334155" metalness={0.9} />
            </mesh>
            {/* Armored Forearm Buckler */}
            <mesh position={[0, -0.48, 0.03]}>
              <boxGeometry args={[0.16, 0.26, 0.16]} />
              <meshStandardMaterial color="#f59e0b" metalness={0.92} />
            </mesh>
            {/* Gauntlet Hand */}
            <group ref={rightGauntletRef} position={[0, -0.66, 0.03]}>
              <mesh>
                <boxGeometry args={[0.11, 0.12, 0.08]} />
                <meshStandardMaterial color="#1e293b" metalness={0.95} />
              </mesh>
              {/* Golden Knuckle Guard */}
              <mesh position={[0, 0, 0.045]}>
                <boxGeometry args={[0.1, 0.04, 0.02]} />
                <meshBasicMaterial color="#fbbf24" />
              </mesh>
            </group>
          </group>

          {/* ============================================================== */}
          {/* 6. LOWER TITAN GREAVES & STABILIZER BOOTS                      */}
          {/* ============================================================== */}
          <group ref={lowerBodyRef} position={[0, -0.28, 0]}>
            {/* Left Greave */}
            <group position={[-0.2, 0, 0]}>
              <mesh position={[0, -0.22, 0]}>
                <cylinderGeometry args={[0.11, 0.09, 0.36, 16]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.92} />
              </mesh>
              {/* Heavy Knee Armor */}
              <mesh position={[0, -0.42, 0.07]}>
                <boxGeometry args={[0.14, 0.14, 0.09]} />
                <meshStandardMaterial color="#1e293b" metalness={0.9} />
              </mesh>
              {/* Calf Armor & Magnetic Boot */}
              <mesh position={[0, -0.62, 0]}>
                <boxGeometry args={[0.15, 0.32, 0.18]} />
                <meshStandardMaterial color="#d97706" metalness={0.9} />
              </mesh>
            </group>

            {/* Right Greave */}
            <group position={[0.2, 0, 0]}>
              <mesh position={[0, -0.22, 0]}>
                <cylinderGeometry args={[0.11, 0.09, 0.36, 16]} />
                <meshStandardMaterial color="#f59e0b" metalness={0.92} />
              </mesh>
              {/* Heavy Knee Armor */}
              <mesh position={[0, -0.42, 0.07]}>
                <boxGeometry args={[0.14, 0.14, 0.09]} />
                <meshStandardMaterial color="#1e293b" metalness={0.9} />
              </mesh>
              {/* Calf Armor & Magnetic Boot */}
              <mesh position={[0, -0.62, 0]}>
                <boxGeometry args={[0.15, 0.32, 0.18]} />
                <meshStandardMaterial color="#d97706" metalness={0.9} />
              </mesh>
            </group>
          </group>

          {/* Radiant Solar Sparkles & Sun Dust */}
          <Sparkles
            count={state === 'thinking' ? 50 : state === 'celebrating' ? 70 : 25}
            scale={2.6}
            size={state === 'celebrating' ? 4.5 : 2.5}
            speed={state === 'celebrating' ? 3.5 : 1.2}
            color={visual.particleColor}
          />
        </group>
      </Float>
    </group>
  );
};
