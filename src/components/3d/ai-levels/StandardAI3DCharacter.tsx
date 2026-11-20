// ============================================================================
// MYTECH ACADEMY — 3D CHARACTER 2: NEXUS GUARDIAN (AI STANDARD)
// Full Humanoid Android Sentinel: Sculpted Head, Tactical Visor, Arc Reactor,
// Armored Pauldrons, Articulated Limbs, Hands & Orbiting Defense Bits.
// ============================================================================

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { AICharacterState } from '../../../types/aiTier';
import { AI_TIERS_ROSTER } from '../../../data/aiTierData';

interface StandardAI3DCharacterProps {
  state?: AICharacterState;
  scale?: number;
}

export const StandardAI3DCharacter: React.FC<StandardAI3DCharacterProps> = ({
  state = 'idle',
  scale = 1.0
}) => {
  const visual = AI_TIERS_ROSTER.Standard.visual;

  // Hierarchical Body Rig Refs
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const visorRef = useRef<THREE.Mesh>(null);
  const spineRef = useRef<THREE.Group>(null);
  const reactorCoreRef = useRef<THREE.Mesh>(null);
  const reactorRingRef = useRef<THREE.Mesh>(null);
  const leftPauldronRef = useRef<THREE.Group>(null);
  const rightPauldronRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftHandRef = useRef<THREE.Group>(null);
  const rightHandRef = useRef<THREE.Group>(null);
  const leftLegRef = useRef<THREE.Group>(null);
  const rightLegRef = useRef<THREE.Group>(null);
  const bit1Ref = useRef<THREE.Group>(null);
  const bit2Ref = useRef<THREE.Group>(null);

  // Colors
  const primary = useMemo(() => new THREE.Color(visual.primaryColor), [visual]);
  const secondary = useMemo(() => new THREE.Color(visual.secondaryColor), [visual]);
  const accent = useMemo(() => new THREE.Color(visual.accentColor), [visual]);

  useFrame((clockState, delta) => {
    const t = clockState.clock.getElapsedTime();

    // 1. Root & Torso Breathing & Hovering
    if (rootRef.current) {
      if (state === 'celebrating') {
        // Triumphant dynamic stance
        rootRef.current.position.y = Math.sin(t * 6) * 0.18 + 0.1;
        rootRef.current.rotation.y = Math.sin(t * 1.5) * 0.25;
      } else if (state === 'speaking') {
        // Conversational weight shifts
        rootRef.current.position.y = Math.sin(t * 7) * 0.05;
        rootRef.current.rotation.y = Math.sin(t * 1.8) * 0.12;
      } else if (state === 'listening') {
        // Steady attentive posture
        rootRef.current.position.y = Math.sin(t * 2) * 0.03;
        rootRef.current.rotation.y = 0;
      } else {
        // Idle gentle breathing rhythm
        rootRef.current.position.y = Math.sin(t * 1.6) * 0.05;
        rootRef.current.rotation.y = Math.sin(t * 0.6) * 0.08;
      }
    }

    // 2. Spine & Torso Natural Breathing
    if (spineRef.current) {
      spineRef.current.rotation.x = Math.sin(t * 1.6) * 0.02;
    }

    // 3. Head & Helmet Gestures
    if (headRef.current) {
      if (state === 'listening') {
        // Attentive forward lean & slight ear-cocking
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.12, 0.1);
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, 0.1, 0.1);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, -0.06, 0.1);
      } else if (state === 'thinking') {
        // Head tilted slightly down-left analyzing
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -0.08, 0.1);
        headRef.current.rotation.y = THREE.MathUtils.lerp(headRef.current.rotation.y, -0.16, 0.1);
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0.08, 0.1);
      } else if (state === 'speaking') {
        // Expressive conversational head nodding
        headRef.current.rotation.x = Math.sin(t * 10) * 0.05;
        headRef.current.rotation.y = Math.sin(t * 2.5) * 0.08;
        headRef.current.rotation.z = Math.sin(t * 3.5) * 0.03;
      } else if (state === 'celebrating') {
        // Confident nod
        headRef.current.rotation.x = Math.sin(t * 8) * 0.08;
        headRef.current.rotation.y = Math.sin(t * 3) * 0.12;
      } else {
        headRef.current.rotation.x = Math.sin(t * 1.5) * 0.02;
        headRef.current.rotation.y = Math.sin(t * 0.8) * 0.04;
        headRef.current.rotation.z = 0;
      }
    }

    // 4. Tactical Visor Optics Pulsing
    if (visorRef.current) {
      const visorMat = visorRef.current.material as THREE.MeshStandardMaterial;
      if (visorMat) {
        const pulseSpeed = state === 'thinking' ? 14 : state === 'listening' ? 8 : 3.5;
        visorMat.emissiveIntensity = 2.0 + Math.sin(t * pulseSpeed) * 0.8;
      }
    }

    // 5. Chest Arc Reactor Rotation & Multi-tiered Pulse
    if (reactorCoreRef.current) {
      const pulseSpeed = state === 'thinking' ? 14 : state === 'speaking' ? 8 : 3.5;
      const s = 1 + Math.sin(t * pulseSpeed) * 0.2;
      reactorCoreRef.current.scale.set(s, s, s);
      reactorCoreRef.current.rotation.z += delta * 1.8;
    }
    if (reactorRingRef.current) {
      reactorRingRef.current.rotation.z -= delta * 2.5;
    }

    // 6. Articulated Arms, Forearms & Hand Gestures
    if (leftArmRef.current && rightArmRef.current) {
      if (state === 'celebrating') {
        // Victorious warrior salute: right arm raised high with clenched fist
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -1.9, 0.12);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.4, 0.12);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.45, 0.12);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, -0.2, 0.12);
      } else if (state === 'speaking') {
        // Right hand open gesturing forward, left hand steady at side
        rightArmRef.current.rotation.z = -0.55 + Math.sin(t * 6) * 0.2;
        rightArmRef.current.rotation.x = 0.5 + Math.cos(t * 5) * 0.25;
        leftArmRef.current.rotation.z = 0.35 + Math.sin(t * 4) * 0.08;
        leftArmRef.current.rotation.x = -0.15;
      } else if (state === 'thinking') {
        // Right hand touching chin in deep consideration
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.9, 0.1);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 1.1, 0.1);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.5, 0.1);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0.3, 0.1);
      } else if (state === 'listening') {
        // Both hands steady, disciplined guard stance
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.35, 0.1);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.2, 0.1);
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.35, 0.1);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0.2, 0.1);
      } else {
        // Idle relaxed arms
        rightArmRef.current.rotation.z = -0.25 + Math.sin(t * 1.6) * 0.04;
        rightArmRef.current.rotation.x = Math.sin(t * 1.2) * 0.03;
        leftArmRef.current.rotation.z = 0.25 - Math.sin(t * 1.6) * 0.04;
        leftArmRef.current.rotation.x = Math.sin(t * 1.2) * 0.03;
      }
    }

    // 7. Pauldrons Breathing & Venting
    if (leftPauldronRef.current && rightPauldronRef.current) {
      const pauldronVent = Math.sin(t * 2) * 0.03;
      leftPauldronRef.current.position.y = 0.52 + pauldronVent;
      rightPauldronRef.current.position.y = 0.52 + pauldronVent;
    }

    // 8. Legs Subtly Stabilizing in Anti-Gravity
    if (leftLegRef.current && rightLegRef.current) {
      leftLegRef.current.rotation.x = Math.sin(t * 1.5) * 0.03 + 0.05;
      rightLegRef.current.rotation.x = -Math.sin(t * 1.5) * 0.03 - 0.05;
    }

    // 9. Dual Orbiting Defense Bits
    const bitSpeed = state === 'thinking' ? 3.5 : state === 'celebrating' ? 4.5 : 1.2;
    const bitRadius = 1.05;
    if (bit1Ref.current) {
      const angle1 = t * bitSpeed;
      bit1Ref.current.position.x = Math.cos(angle1) * bitRadius;
      bit1Ref.current.position.z = Math.sin(angle1) * bitRadius;
      bit1Ref.current.position.y = Math.sin(t * 3) * 0.18 + 0.25;
      bit1Ref.current.rotation.y = -angle1 + Math.PI / 2;
    }
    if (bit2Ref.current) {
      const angle2 = t * bitSpeed + Math.PI;
      bit2Ref.current.position.x = Math.cos(angle2) * bitRadius;
      bit2Ref.current.position.z = Math.sin(angle2) * bitRadius;
      bit2Ref.current.position.y = Math.sin(t * 3 + 1.5) * 0.18 + 0.25;
      bit2Ref.current.rotation.y = -angle2 + Math.PI / 2;
    }
  });

  return (
    <group scale={scale * visual.meshScale}>
      <Float speed={2.0} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={rootRef}>

          {/* ============================================================== */}
          {/* 1. SCULPTED CYBER HEAD & HELMET                                */}
          {/* ============================================================== */}
          <group ref={headRef} position={[0, 0.72, 0]}>
            {/* Main Cranial Shell (Brushed Titanium Enamel) */}
            <mesh castShadow receiveShadow>
              <boxGeometry args={[0.34, 0.36, 0.36]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.88}
                roughness={0.18}
                envMapIntensity={2.0}
              />
            </mesh>

            {/* Crested Aerodynamic Forehead Brow (Titanium Gray) */}
            <mesh position={[0, 0.16, 0.08]} rotation={[-0.3, 0, 0]}>
              <boxGeometry args={[0.32, 0.08, 0.22]} />
              <meshStandardMaterial color="#334155" metalness={0.9} roughness={0.2} />
            </mesh>

            {/* Tactical Optical Visor Bar (Luminous Emerald Eyes) */}
            <group position={[0, 0.03, 0.185]}>
              <mesh ref={visorRef}>
                <boxGeometry args={[0.28, 0.08, 0.04]} />
                <meshStandardMaterial
                  color="#000000"
                  emissive={accent}
                  emissiveIntensity={2.2}
                  roughness={0.1}
                />
              </mesh>
              {/* Dual Precise Optical Sensors */}
              <mesh position={[-0.08, 0, 0.025]}>
                <circleGeometry args={[0.025, 16]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
              <mesh position={[0.08, 0, 0.025]}>
                <circleGeometry args={[0.025, 16]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            </group>

            {/* Chiseled Jawline & Chin Guard */}
            <mesh position={[0, -0.16, 0.12]} rotation={[0.4, 0, 0]}>
              <boxGeometry args={[0.22, 0.1, 0.16]} />
              <meshStandardMaterial color="#475569" metalness={0.85} roughness={0.2} />
            </mesh>

            {/* Ear Antenna Sensors / Communications Fins */}
            <mesh position={[-0.19, 0.04, 0]}>
              <boxGeometry args={[0.04, 0.22, 0.2]} />
              <meshStandardMaterial color={primary} metalness={0.8} />
            </mesh>
            <mesh position={[0.19, 0.04, 0]}>
              <boxGeometry args={[0.04, 0.22, 0.2]} />
              <meshStandardMaterial color={primary} metalness={0.8} />
            </mesh>

            {/* Articulated Cyber Neck & Hydraulic Pistons */}
            <group position={[0, -0.24, 0]}>
              <mesh>
                <cylinderGeometry args={[0.1, 0.12, 0.14, 16]} />
                <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.3} />
              </mesh>
              <mesh position={[-0.08, 0, 0.05]}>
                <cylinderGeometry args={[0.018, 0.018, 0.12, 8]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.95} />
              </mesh>
              <mesh position={[0.08, 0, 0.05]}>
                <cylinderGeometry args={[0.018, 0.018, 0.12, 8]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.95} />
              </mesh>
            </group>
          </group>

          {/* ============================================================== */}
          {/* 2. CHISELED CHEST, ARC REACTOR & ABDOMINAL SPINE              */}
          {/* ============================================================== */}
          <group ref={spineRef} position={[0, 0.12, 0]}>
            {/* Pectoral Armor Plating (Polished Titanium) */}
            <mesh castShadow receiveShadow position={[0, 0.22, 0]}>
              <boxGeometry args={[0.66, 0.38, 0.36]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.88}
                roughness={0.2}
                envMapIntensity={2.0}
              />
            </mesh>

            {/* Back Armor & Vented Heat Exchanger */}
            <mesh position={[0, 0.22, -0.18]}>
              <boxGeometry args={[0.54, 0.34, 0.06]} />
              <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.25} />
            </mesh>

            {/* ============================================================ */}
            {/* CHEST ARC REACTOR ENERGY CORE                                 */}
            {/* ============================================================ */}
            <group position={[0, 0.22, 0.19]}>
              {/* Outer Aperture Housing */}
              <mesh>
                <cylinderGeometry args={[0.15, 0.15, 0.04, 24]} />
                <meshStandardMaterial color="#334155" metalness={0.95} roughness={0.15} />
              </mesh>

              {/* Rotating Magnetic Confinement Ring */}
              <mesh ref={reactorRingRef} position={[0, 0, 0.025]}>
                <ringGeometry args={[0.11, 0.14, 24]} />
                <meshBasicMaterial color={primary} side={THREE.DoubleSide} />
              </mesh>

              {/* Pulsing Luminous Crystal Core */}
              <mesh ref={reactorCoreRef} position={[0, 0, 0.03]}>
                <octahedronGeometry args={[0.09, 0]} />
                <meshStandardMaterial
                  color={accent}
                  emissive={accent}
                  emissiveIntensity={2.5}
                  roughness={0.1}
                />
              </mesh>
            </group>

            {/* Luminous Emerald Chest Status Conduits */}
            <mesh position={[-0.24, 0.22, 0.185]}>
              <boxGeometry args={[0.03, 0.22, 0.015]} />
              <meshBasicMaterial color={accent} />
            </mesh>
            <mesh position={[0.24, 0.22, 0.185]}>
              <boxGeometry args={[0.03, 0.22, 0.015]} />
              <meshBasicMaterial color={accent} />
            </mesh>

            {/* Articulated Abdominal Spine / Core Vertebrae */}
            <group position={[0, -0.08, 0]}>
              {/* Spine Segment 1 */}
              <mesh position={[0, 0.06, 0]}>
                <boxGeometry args={[0.42, 0.09, 0.28]} />
                <meshStandardMaterial color="#1e293b" metalness={0.88} />
              </mesh>
              {/* Spine Segment 2 */}
              <mesh position={[0, -0.05, 0]}>
                <boxGeometry args={[0.38, 0.09, 0.26]} />
                <meshStandardMaterial color="#334155" metalness={0.88} />
              </mesh>
              {/* Spine Segment 3 */}
              <mesh position={[0, -0.16, 0]}>
                <boxGeometry args={[0.42, 0.09, 0.28]} />
                <meshStandardMaterial color="#1e293b" metalness={0.88} />
              </mesh>
            </group>

            {/* Armored Waist & Hip Tassets */}
            <group position={[0, -0.32, 0]}>
              <mesh>
                <boxGeometry args={[0.5, 0.14, 0.32]} />
                <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
              </mesh>
              {/* Belt Power Cells */}
              <mesh position={[-0.15, 0, 0.165]}>
                <boxGeometry args={[0.08, 0.07, 0.03]} />
                <meshBasicMaterial color={primary} />
              </mesh>
              <mesh position={[0.15, 0, 0.165]}>
                <boxGeometry args={[0.08, 0.07, 0.03]} />
                <meshBasicMaterial color={primary} />
              </mesh>
            </group>
          </group>

          {/* ============================================================== */}
          {/* 3. VENTED SHOULDER PAULDRONS & ARTICULATED ARMS                */}
          {/* ============================================================== */}
          {/* Left Shoulder Pauldron */}
          <group ref={leftPauldronRef} position={[-0.46, 0.36, 0]}>
            <mesh rotation={[0, 0, 0.2]}>
              <boxGeometry args={[0.26, 0.22, 0.34]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.88} roughness={0.2} />
            </mesh>
            {/* Pauldron Vent Fins */}
            <mesh position={[-0.1, 0.08, 0]}>
              <boxGeometry args={[0.04, 0.06, 0.26]} />
              <meshBasicMaterial color={primary} />
            </mesh>
          </group>

          {/* Left Arm Rig */}
          <group ref={leftArmRef} position={[-0.46, 0.3, 0]}>
            {/* Bicep Cylinder */}
            <mesh position={[0, -0.16, 0]}>
              <cylinderGeometry args={[0.075, 0.075, 0.22, 16]} />
              <meshStandardMaterial color="#334155" metalness={0.9} />
            </mesh>
            {/* Elbow Hinge */}
            <mesh position={[0, -0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.065, 0.065, 0.14, 16]} />
              <meshStandardMaterial color="#1e293b" metalness={0.95} />
            </mesh>
            {/* Armored Forearm */}
            <mesh position={[0, -0.46, 0.02]}>
              <boxGeometry args={[0.13, 0.24, 0.13]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
            </mesh>
            {/* Status Conduit on Forearm */}
            <mesh position={[-0.066, -0.46, 0.02]}>
              <boxGeometry args={[0.01, 0.16, 0.03]} />
              <meshBasicMaterial color={accent} />
            </mesh>

            {/* Articulated Hand & Knuckles */}
            <group ref={leftHandRef} position={[0, -0.62, 0.02]}>
              <mesh>
                <boxGeometry args={[0.09, 0.1, 0.06]} />
                <meshStandardMaterial color="#334155" metalness={0.9} />
              </mesh>
              {/* 4 Fingers */}
              {[-0.03, -0.01, 0.01, 0.03].map((pos, i) => (
                <mesh key={i} position={[pos, -0.07, 0]}>
                  <boxGeometry args={[0.016, 0.06, 0.02]} />
                  <meshStandardMaterial color="#cbd5e1" metalness={0.9} />
                </mesh>
              ))}
            </group>
          </group>

          {/* Right Shoulder Pauldron */}
          <group ref={rightPauldronRef} position={[0.46, 0.36, 0]}>
            <mesh rotation={[0, 0, -0.2]}>
              <boxGeometry args={[0.26, 0.22, 0.34]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.88} roughness={0.2} />
            </mesh>
            {/* Pauldron Vent Fins */}
            <mesh position={[0.1, 0.08, 0]}>
              <boxGeometry args={[0.04, 0.06, 0.26]} />
              <meshBasicMaterial color={primary} />
            </mesh>
          </group>

          {/* Right Arm Rig */}
          <group ref={rightArmRef} position={[0.46, 0.3, 0]}>
            {/* Bicep Cylinder */}
            <mesh position={[0, -0.16, 0]}>
              <cylinderGeometry args={[0.075, 0.075, 0.22, 16]} />
              <meshStandardMaterial color="#334155" metalness={0.9} />
            </mesh>
            {/* Elbow Hinge */}
            <mesh position={[0, -0.3, 0]} rotation={[0, 0, Math.PI / 2]}>
              <cylinderGeometry args={[0.065, 0.065, 0.14, 16]} />
              <meshStandardMaterial color="#1e293b" metalness={0.95} />
            </mesh>
            {/* Armored Forearm */}
            <mesh position={[0, -0.46, 0.02]}>
              <boxGeometry args={[0.13, 0.24, 0.13]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.85} roughness={0.2} />
            </mesh>
            {/* Status Conduit on Forearm */}
            <mesh position={[0.066, -0.46, 0.02]}>
              <boxGeometry args={[0.01, 0.16, 0.03]} />
              <meshBasicMaterial color={accent} />
            </mesh>

            {/* Articulated Hand & Knuckles */}
            <group ref={rightHandRef} position={[0, -0.62, 0.02]}>
              <mesh>
                <boxGeometry args={[0.09, 0.1, 0.06]} />
                <meshStandardMaterial color="#334155" metalness={0.9} />
              </mesh>
              {/* 4 Fingers */}
              {[-0.03, -0.01, 0.01, 0.03].map((pos, i) => (
                <mesh key={i} position={[pos, -0.07, 0]}>
                  <boxGeometry args={[0.016, 0.06, 0.02]} />
                  <meshStandardMaterial color="#cbd5e1" metalness={0.9} />
                </mesh>
              ))}
            </group>
          </group>

          {/* ============================================================== */}
          {/* 4. SCULPTED LEGS & ANTI-GRAV TACTICAL THRUSTER BOOTS          */}
          {/* ============================================================== */}
          {/* Left Leg */}
          <group ref={leftLegRef} position={[-0.18, -0.25, 0]}>
            {/* Thigh */}
            <mesh position={[0, -0.18, 0]}>
              <cylinderGeometry args={[0.09, 0.075, 0.32, 16]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.88} roughness={0.2} />
            </mesh>
            {/* Knee Guard */}
            <mesh position={[0, -0.36, 0.06]}>
              <boxGeometry args={[0.12, 0.12, 0.08]} />
              <meshStandardMaterial color="#334155" metalness={0.9} />
            </mesh>
            {/* Calf & Stabilizer */}
            <mesh position={[0, -0.54, -0.02]}>
              <boxGeometry args={[0.12, 0.28, 0.14]} />
              <meshStandardMaterial color="#475569" metalness={0.85} />
            </mesh>
            {/* Anti-Grav Boot Sole */}
            <mesh position={[0, -0.7, 0.04]}>
              <boxGeometry args={[0.13, 0.06, 0.24]} />
              <meshStandardMaterial color="#1e293b" metalness={0.95} />
            </mesh>
            {/* Boot Thruster Light */}
            <mesh position={[0, -0.73, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.08, 0.14]} />
              <meshBasicMaterial color={primary} side={THREE.DoubleSide} />
            </mesh>
          </group>

          {/* Right Leg */}
          <group ref={rightLegRef} position={[0.18, -0.25, 0]}>
            {/* Thigh */}
            <mesh position={[0, -0.18, 0]}>
              <cylinderGeometry args={[0.09, 0.075, 0.32, 16]} />
              <meshStandardMaterial color="#e2e8f0" metalness={0.88} roughness={0.2} />
            </mesh>
            {/* Knee Guard */}
            <mesh position={[0, -0.36, 0.06]}>
              <boxGeometry args={[0.12, 0.12, 0.08]} />
              <meshStandardMaterial color="#334155" metalness={0.9} />
            </mesh>
            {/* Calf & Stabilizer */}
            <mesh position={[0, -0.54, -0.02]}>
              <boxGeometry args={[0.12, 0.28, 0.14]} />
              <meshStandardMaterial color="#475569" metalness={0.85} />
            </mesh>
            {/* Anti-Grav Boot Sole */}
            <mesh position={[0, -0.7, 0.04]}>
              <boxGeometry args={[0.13, 0.06, 0.24]} />
              <meshStandardMaterial color="#1e293b" metalness={0.95} />
            </mesh>
            {/* Boot Thruster Light */}
            <mesh position={[0, -0.73, 0.02]} rotation={[Math.PI / 2, 0, 0]}>
              <planeGeometry args={[0.08, 0.14]} />
              <meshBasicMaterial color={primary} side={THREE.DoubleSide} />
            </mesh>
          </group>

          {/* ============================================================== */}
          {/* 5. DUAL ORBITING DEFENSE BITS                                  */}
          {/* ============================================================== */}
          {/* Defense Bit 1 */}
          <group ref={bit1Ref}>
            <mesh>
              <octahedronGeometry args={[0.12, 0]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.92}
                roughness={0.15}
              />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshBasicMaterial color={accent} />
            </mesh>
          </group>

          {/* Defense Bit 2 */}
          <group ref={bit2Ref}>
            <mesh>
              <octahedronGeometry args={[0.12, 0]} />
              <meshStandardMaterial
                color="#e2e8f0"
                metalness={0.92}
                roughness={0.15}
              />
            </mesh>
            <mesh position={[0, 0, 0]}>
              <sphereGeometry args={[0.06, 12, 12]} />
              <meshBasicMaterial color={accent} />
            </mesh>
          </group>

          {/* Sentinel Tactical Ambient Sparkles */}
          <Sparkles
            count={state === 'thinking' ? 40 : state === 'celebrating' ? 50 : 20}
            scale={2.2}
            size={state === 'thinking' ? 3.5 : 2}
            speed={state === 'thinking' ? 2.5 : 0.8}
            color={visual.particleColor}
          />
        </group>
      </Float>
    </group>
  );
};
