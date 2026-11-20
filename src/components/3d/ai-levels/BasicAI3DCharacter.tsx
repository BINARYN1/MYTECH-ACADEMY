// ============================================================================
// MYTECH ACADEMY — 3D CHARACTER 1: AERO CORE (AI BASIC)
// Friendly, expressive aerodynamic companion robot with animated digital eyes,
// articulated magnetic arms, antenna, and hover thrusters.
// ============================================================================

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { AICharacterState } from '../../../types/aiTier';
import { AI_TIERS_ROSTER } from '../../../data/aiTierData';

interface BasicAI3DCharacterProps {
  state?: AICharacterState;
  scale?: number;
}

export const BasicAI3DCharacter: React.FC<BasicAI3DCharacterProps> = ({
  state = 'idle',
  scale = 1.0
}) => {
  const visual = AI_TIERS_ROSTER.Basic.visual;

  // Refs for hierarchical parts
  const rootRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const antennaRef = useRef<THREE.Group>(null);
  const antennaTipRef = useRef<THREE.Mesh>(null);
  const leftEyeRef = useRef<THREE.Mesh>(null);
  const rightEyeRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const leftWingRef = useRef<THREE.Group>(null);
  const rightWingRef = useRef<THREE.Group>(null);
  const thrusterFlameRef = useRef<THREE.Mesh>(null);
  const speechWaveRef = useRef<THREE.Group>(null);

  // Colors
  const primary = useMemo(() => new THREE.Color(visual.primaryColor), [visual]);
  const accent = useMemo(() => new THREE.Color(visual.accentColor), [visual]);

  // Blink state timing
  const blinkTimerRef = useRef<number>(0);
  const isBlinkingRef = useRef<boolean>(false);

  // Animation Loop
  useFrame((clockState, delta) => {
    const t = clockState.clock.getElapsedTime();

    // 1. Root and Body Organic Hover Movements
    if (rootRef.current) {
      if (state === 'celebrating') {
        // Joyful jumping and spinning bounce
        rootRef.current.position.y = Math.sin(t * 7) * 0.22 + 0.12;
        rootRef.current.rotation.y += delta * 2.8;
      } else if (state === 'speaking') {
        // Expressive conversational bobbing
        rootRef.current.position.y = Math.sin(t * 8) * 0.08;
        rootRef.current.rotation.y = Math.sin(t * 2.2) * 0.15;
      } else if (state === 'listening') {
        // Attentive forward lean and gentle float
        rootRef.current.position.y = Math.sin(t * 3) * 0.04;
        rootRef.current.rotation.y = Math.sin(t * 1.2) * 0.08;
      } else if (state === 'thinking') {
        // Thoughtful circular hover drift
        rootRef.current.position.y = Math.sin(t * 4) * 0.06;
        rootRef.current.position.x = Math.cos(t * 2) * 0.04;
        rootRef.current.rotation.y = Math.sin(t * 1.5) * 0.2;
      } else {
        // Idle serene floating
        rootRef.current.position.y = Math.sin(t * 2) * 0.07;
        rootRef.current.position.x = 0;
        rootRef.current.rotation.y = Math.sin(t * 0.8) * 0.12;
      }
    }

    // 2. Head tilting & curious gestures
    if (headRef.current) {
      if (state === 'listening') {
        // Curious sideways head tilt
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, -0.18, 0.1);
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, 0.08, 0.1);
      } else if (state === 'thinking') {
        // Pondering upward tilt
        headRef.current.rotation.z = THREE.MathUtils.lerp(headRef.current.rotation.z, 0.14, 0.1);
        headRef.current.rotation.x = THREE.MathUtils.lerp(headRef.current.rotation.x, -0.12, 0.1);
      } else if (state === 'speaking') {
        // Nodding rhythm
        headRef.current.rotation.x = Math.sin(t * 12) * 0.06;
        headRef.current.rotation.z = Math.sin(t * 4) * 0.04;
      } else if (state === 'celebrating') {
        // Happy nodding
        headRef.current.rotation.x = Math.sin(t * 10) * 0.1;
        headRef.current.rotation.z = Math.sin(t * 8) * 0.08;
      } else {
        headRef.current.rotation.z = Math.sin(t * 1.5) * 0.03;
        headRef.current.rotation.x = Math.sin(t * 1.2) * 0.02;
      }
    }

    // 3. Antenna Physics Spring
    if (antennaRef.current) {
      const springSpeed = state === 'celebrating' ? 14 : state === 'speaking' ? 8 : 3;
      antennaRef.current.rotation.z = Math.sin(t * springSpeed) * (state === 'celebrating' ? 0.2 : 0.06);
      antennaRef.current.rotation.x = Math.cos(t * springSpeed * 0.8) * 0.05;
    }

    // 4. Antenna Tip Pulsing
    if (antennaTipRef.current) {
      const pulseSpeed = state === 'thinking' ? 14 : state === 'listening' ? 8 : 3.5;
      const pulseScale = 1 + Math.sin(t * pulseSpeed) * 0.25;
      antennaTipRef.current.scale.set(pulseScale, pulseScale, pulseScale);
      const tipMat = antennaTipRef.current.material as THREE.MeshStandardMaterial;
      if (tipMat) {
        tipMat.emissiveIntensity = 1.5 + Math.sin(t * pulseSpeed) * 0.8;
      }
    }

    // 5. Expressive Digital Eyes & Blinking Animation
    blinkTimerRef.current += delta;
    if (blinkTimerRef.current > 3.6) {
      isBlinkingRef.current = true;
      if (blinkTimerRef.current > 3.8) {
        isBlinkingRef.current = false;
        blinkTimerRef.current = 0;
      }
    }

    const eyeScaleY = isBlinkingRef.current
      ? 0.08
      : state === 'listening'
      ? 1.25
      : state === 'speaking'
      ? 0.75 + Math.sin(t * 10) * 0.25
      : state === 'celebrating'
      ? 0.65 // happy arch squint
      : 1.0;

    const eyeScaleX = state === 'listening' ? 1.2 : 1.0;

    if (leftEyeRef.current && rightEyeRef.current) {
      leftEyeRef.current.scale.set(eyeScaleX, eyeScaleY, 1);
      rightEyeRef.current.scale.set(eyeScaleX, eyeScaleY, 1);

      // Eye glowing intensity
      const leftEyeMat = leftEyeRef.current.material as THREE.MeshStandardMaterial;
      const rightEyeMat = rightEyeRef.current.material as THREE.MeshStandardMaterial;
      const intensity = state === 'thinking' ? 3.0 : state === 'listening' ? 2.5 : 2.0;
      if (leftEyeMat) leftEyeMat.emissiveIntensity = intensity;
      if (rightEyeMat) rightEyeMat.emissiveIntensity = intensity;
    }

    // 6. Articulated Magnetic Robotic Arms
    if (leftArmRef.current && rightArmRef.current) {
      if (state === 'celebrating') {
        // Both hands waving up high in triumph
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 2.2 + Math.sin(t * 10) * 0.3, 0.15);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -2.2 - Math.sin(t * 10) * 0.3, 0.15);
        leftArmRef.current.rotation.x = Math.sin(t * 8) * 0.2;
        rightArmRef.current.rotation.x = -Math.sin(t * 8) * 0.2;
      } else if (state === 'speaking') {
        // Gesturing conversationally
        leftArmRef.current.rotation.z = 0.5 + Math.sin(t * 6) * 0.3;
        rightArmRef.current.rotation.z = -0.5 - Math.cos(t * 6) * 0.3;
        leftArmRef.current.rotation.x = Math.sin(t * 8) * 0.25;
        rightArmRef.current.rotation.x = Math.cos(t * 8) * 0.25;
      } else if (state === 'listening') {
        // Right hand placed thoughtfully near head/ear
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.25, 0.1);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.85, 0.1);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.4, 0.1);
      } else if (state === 'thinking') {
        // Both hands joined together at front
        leftArmRef.current.rotation.z = THREE.MathUtils.lerp(leftArmRef.current.rotation.z, 0.7, 0.1);
        rightArmRef.current.rotation.z = THREE.MathUtils.lerp(rightArmRef.current.rotation.z, -0.7, 0.1);
        leftArmRef.current.rotation.x = THREE.MathUtils.lerp(leftArmRef.current.rotation.x, 0.6, 0.1);
        rightArmRef.current.rotation.x = THREE.MathUtils.lerp(rightArmRef.current.rotation.x, 0.6, 0.1);
      } else {
        // Idle gentle arm floating
        leftArmRef.current.rotation.z = 0.25 + Math.sin(t * 2) * 0.08;
        rightArmRef.current.rotation.z = -0.25 - Math.sin(t * 2) * 0.08;
        leftArmRef.current.rotation.x = Math.sin(t * 1.5) * 0.06;
        rightArmRef.current.rotation.x = Math.sin(t * 1.5) * 0.06;
      }
    }

    // 7. Aerodynamic Side Winglets
    if (leftWingRef.current && rightWingRef.current) {
      const flapSpeed = state === 'celebrating' ? 14 : state === 'listening' ? 6 : 2.5;
      const flapAmp = state === 'celebrating' ? 0.35 : 0.15;
      const angle = Math.sin(t * flapSpeed) * flapAmp;
      leftWingRef.current.rotation.z = -0.25 + angle;
      rightWingRef.current.rotation.z = 0.25 - angle;
    }

    // 8. Thruster Jet Flame Pulsing
    if (thrusterFlameRef.current) {
      const flamePulse = 1 + Math.sin(t * 18) * 0.25;
      thrusterFlameRef.current.scale.set(flamePulse, flamePulse * 1.3, flamePulse);
    }

    // 9. Speech Vocalizer Wave Bar Expansion
    if (speechWaveRef.current) {
      const isSpeakingNow = state === 'speaking';
      speechWaveRef.current.visible = isSpeakingNow;
      if (isSpeakingNow) {
        speechWaveRef.current.scale.y = 0.5 + Math.sin(t * 16) * 0.5;
      }
    }
  });

  return (
    <group scale={scale * visual.meshScale}>
      <Float speed={2.5} rotationIntensity={0.25} floatIntensity={0.35}>
        <group ref={rootRef}>
          
          {/* ============================================================== */}
          {/* MAIN ROUNDED BODY / HEAD CAPSULE (White Pearlescent Ceramic) */}
          {/* ============================================================== */}
          <group ref={headRef}>
            {/* Upper Torso & Head Spherical Shell */}
            <mesh castShadow receiveShadow position={[0, 0.05, 0]}>
              <sphereGeometry args={[0.56, 36, 36]} />
              <meshStandardMaterial
                color="#f8fafc"
                roughness={0.18}
                metalness={0.15}
                envMapIntensity={1.8}
              />
            </mesh>

            {/* Aerodynamic Chassis Seam Ring (Cyan Trim) */}
            <mesh position={[0, 0.04, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.565, 0.02, 16, 48]} />
              <meshStandardMaterial color={primary} metalness={0.8} roughness={0.2} />
            </mesh>

            {/* Glossy Black Curved Visor Faceplate */}
            <group position={[0, 0.08, 0.36]}>
              <mesh rotation={[0.1, 0, 0]}>
                <boxGeometry args={[0.62, 0.32, 0.28]} />
                <meshStandardMaterial
                  color="#080c14"
                  metalness={0.92}
                  roughness={0.08}
                />
              </mesh>

              {/* Visor Outer Neon Cyan Glow Bezel */}
              <mesh position={[0, 0, 0.145]}>
                <ringGeometry args={[0.26, 0.28, 32]} />
                <meshBasicMaterial color={primary} side={THREE.DoubleSide} />
              </mesh>

              {/* ========================================================== */}
              {/* ANIMATED DIGITAL EXPRESSIVE EYES                           */}
              {/* ========================================================== */}
              <group position={[0, 0.02, 0.15]}>
                {/* Left Eye */}
                <mesh ref={leftEyeRef} position={[-0.14, 0, 0]}>
                  <capsuleGeometry args={[0.045, 0.08, 8, 16]} />
                  <meshStandardMaterial
                    color={accent}
                    emissive={accent}
                    emissiveIntensity={2.2}
                    roughness={0.1}
                  />
                </mesh>

                {/* Right Eye */}
                <mesh ref={rightEyeRef} position={[0.14, 0, 0]}>
                  <capsuleGeometry args={[0.045, 0.08, 8, 16]} />
                  <meshStandardMaterial
                    color={accent}
                    emissive={accent}
                    emissiveIntensity={2.2}
                    roughness={0.1}
                  />
                </mesh>

                {/* Vocalizer Acoustic Waveform Bar (active when speaking) */}
                <group ref={speechWaveRef} position={[0, -0.09, 0]}>
                  <mesh>
                    <boxGeometry args={[0.18, 0.025, 0.01]} />
                    <meshBasicMaterial color={primary} />
                  </mesh>
                </group>
              </group>
            </group>

            {/* Left & Right Headphone-style Audio Sensory Pods */}
            <group position={[-0.56, 0.08, 0]} rotation={[0, 0, Math.PI / 2]}>
              <mesh>
                <cylinderGeometry args={[0.14, 0.14, 0.1, 24]} />
                <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.2} />
              </mesh>
              {/* Outer Cyan Ring */}
              <mesh position={[0, 0.055, 0]}>
                <torusGeometry args={[0.11, 0.018, 16, 24]} />
                <meshBasicMaterial color={primary} />
              </mesh>
            </group>

            <group position={[0.56, 0.08, 0]} rotation={[0, 0, -Math.PI / 2]}>
              <mesh>
                <cylinderGeometry args={[0.14, 0.14, 0.1, 24]} />
                <meshStandardMaterial color="#334155" metalness={0.85} roughness={0.2} />
              </mesh>
              {/* Outer Cyan Ring */}
              <mesh position={[0, 0.055, 0]}>
                <torusGeometry args={[0.11, 0.018, 16, 24]} />
                <meshBasicMaterial color={primary} />
              </mesh>
            </group>

            {/* Top Bouncy Spring Sensor Antenna */}
            <group ref={antennaRef} position={[0, 0.58, 0]}>
              {/* Base Mount */}
              <mesh position={[0, 0.02, 0]}>
                <cylinderGeometry args={[0.06, 0.08, 0.04, 16]} />
                <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
              </mesh>
              {/* Stem */}
              <mesh position={[0, 0.14, 0]}>
                <cylinderGeometry args={[0.018, 0.018, 0.22, 12]} />
                <meshStandardMaterial color="#cbd5e1" metalness={0.95} roughness={0.1} />
              </mesh>
              {/* Top Pulsing Light Tip */}
              <mesh ref={antennaTipRef} position={[0, 0.27, 0]}>
                <sphereGeometry args={[0.055, 16, 16]} />
                <meshStandardMaterial
                  color={primary}
                  emissive={accent}
                  emissiveIntensity={2.0}
                  roughness={0.1}
                />
              </mesh>
            </group>
          </group>

          {/* ============================================================== */}
          {/* ARTICULATED MAGNETIC ROBOTIC ARMS & PINCER HANDS               */}
          {/* ============================================================== */}
          {/* Left Arm */}
          <group ref={leftArmRef} position={[-0.48, -0.05, 0.08]}>
            {/* Magnetic Shoulder Sphere */}
            <mesh>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Arm Segment */}
            <mesh position={[-0.08, -0.12, 0.04]} rotation={[0, 0, 0.4]}>
              <capsuleGeometry args={[0.04, 0.16, 8, 16]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.1} />
            </mesh>
            {/* 2-Finger Magnetic Pincer Hand */}
            <group position={[-0.14, -0.25, 0.08]}>
              <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.045, 12, 12]} />
                <meshStandardMaterial color={primary} metalness={0.8} />
              </mesh>
              {/* Finger 1 */}
              <mesh position={[-0.03, -0.05, 0.02]} rotation={[0, 0, 0.3]}>
                <boxGeometry args={[0.025, 0.07, 0.03]} />
                <meshStandardMaterial color="#334155" metalness={0.9} />
              </mesh>
              {/* Finger 2 */}
              <mesh position={[0.03, -0.05, -0.02]} rotation={[0, 0, -0.3]}>
                <boxGeometry args={[0.025, 0.07, 0.03]} />
                <meshStandardMaterial color="#334155" metalness={0.9} />
              </mesh>
            </group>
          </group>

          {/* Right Arm */}
          <group ref={rightArmRef} position={[0.48, -0.05, 0.08]}>
            {/* Magnetic Shoulder Sphere */}
            <mesh>
              <sphereGeometry args={[0.075, 16, 16]} />
              <meshStandardMaterial color="#475569" metalness={0.9} roughness={0.2} />
            </mesh>
            {/* Arm Segment */}
            <mesh position={[0.08, -0.12, 0.04]} rotation={[0, 0, -0.4]}>
              <capsuleGeometry args={[0.04, 0.16, 8, 16]} />
              <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.1} />
            </mesh>
            {/* 2-Finger Magnetic Pincer Hand */}
            <group position={[0.14, -0.25, 0.08]}>
              <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.045, 12, 12]} />
                <meshStandardMaterial color={primary} metalness={0.8} />
              </mesh>
              {/* Finger 1 */}
              <mesh position={[0.03, -0.05, 0.02]} rotation={[0, 0, -0.3]}>
                <boxGeometry args={[0.025, 0.07, 0.03]} />
                <meshStandardMaterial color="#334155" metalness={0.9} />
              </mesh>
              {/* Finger 2 */}
              <mesh position={[-0.03, -0.05, -0.02]} rotation={[0, 0, 0.3]}>
                <boxGeometry args={[0.025, 0.07, 0.03]} />
                <meshStandardMaterial color="#334155" metalness={0.9} />
              </mesh>
            </group>
          </group>

          {/* ============================================================== */}
          {/* AERODYNAMIC MINI FLAPPING WINGLETS                             */}
          {/* ============================================================== */}
          {/* Left Winglet */}
          <group ref={leftWingRef} position={[-0.42, 0.12, -0.15]}>
            <mesh rotation={[0.2, -0.2, -0.25]}>
              <boxGeometry args={[0.44, 0.04, 0.2]} />
              <meshStandardMaterial
                color="#f8fafc"
                roughness={0.2}
                metalness={0.3}
              />
            </mesh>
            {/* Wingtip Neon Cyan Edge */}
            <mesh position={[-0.24, 0.03, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.18, 12]} />
              <meshBasicMaterial color={primary} />
            </mesh>
          </group>

          {/* Right Winglet */}
          <group ref={rightWingRef} position={[0.42, 0.12, -0.15]}>
            <mesh rotation={[0.2, 0.2, 0.25]}>
              <boxGeometry args={[0.44, 0.04, 0.2]} />
              <meshStandardMaterial
                color="#f8fafc"
                roughness={0.2}
                metalness={0.3}
              />
            </mesh>
            {/* Wingtip Neon Cyan Edge */}
            <mesh position={[0.24, 0.03, 0]}>
              <cylinderGeometry args={[0.015, 0.015, 0.18, 12]} />
              <meshBasicMaterial color={primary} />
            </mesh>
          </group>

          {/* ============================================================== */}
          {/* LOWER PROPULSION & HOVER THRUSTER CONE                         */}
          {/* ============================================================== */}
          <group position={[0, -0.42, 0]}>
            {/* Metallic Thruster Nozzle */}
            <mesh>
              <cylinderGeometry args={[0.22, 0.14, 0.16, 24]} />
              <meshStandardMaterial color="#334155" metalness={0.95} roughness={0.15} />
            </mesh>
            {/* Luminous Nozzle Ring */}
            <mesh position={[0, -0.08, 0]} rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.13, 0.02, 16, 24]} />
              <meshBasicMaterial color={primary} />
            </mesh>
            {/* Shimmering Ion Plasma Flame Plume */}
            <mesh ref={thrusterFlameRef} position={[0, -0.26, 0]} rotation={[Math.PI, 0, 0]}>
              <coneGeometry args={[0.12, 0.32, 16]} />
              <meshBasicMaterial color={accent} transparent opacity={0.8} />
            </mesh>
          </group>

          {/* Friendly Floating Energy Sparkles */}
          <Sparkles
            count={state === 'thinking' ? 35 : state === 'celebrating' ? 45 : 18}
            scale={1.8}
            size={state === 'celebrating' ? 3.5 : 2}
            speed={state === 'celebrating' ? 3.0 : 0.9}
            color={visual.particleColor}
          />
        </group>
      </Float>
    </group>
  );
};
