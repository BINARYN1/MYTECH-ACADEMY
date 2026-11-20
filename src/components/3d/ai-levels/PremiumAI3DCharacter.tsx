// ============================================================================
// MYTECH ACADEMY — 3D CHARACTER 5: SINGULARITY SOVEREIGN (AI PREMIUM)
// Cosmic Higher-Dimensional Entity: 4D Tesseract Hypercube, Relativistic Accretion
// Event Horizon, 8 Floating Chrono-Monoliths & Dual Celestial Chrono-Rings.
// ============================================================================

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { AICharacterState } from '../../../types/aiTier';
import { AI_TIERS_ROSTER } from '../../../data/aiTierData';

interface PremiumAI3DCharacterProps {
  state?: AICharacterState;
  scale?: number;
}

export const PremiumAI3DCharacter: React.FC<PremiumAI3DCharacterProps> = ({
  state = 'idle',
  scale = 1.0
}) => {
  const visual = AI_TIERS_ROSTER.Premium.visual;

  // Hierarchical Cosmic Geometry Refs
  const rootRef = useRef<THREE.Group>(null);
  const outerTesseractRef = useRef<THREE.Group>(null);
  const outerCubeWireRef = useRef<THREE.Mesh>(null);
  const innerCubeRef = useRef<THREE.Mesh>(null);
  const singularityVoidRef = useRef<THREE.Mesh>(null);
  const accretionRingRef = useRef<THREE.Mesh>(null);
  const lensingRingRef = useRef<THREE.Mesh>(null);
  const chronoRing1Ref = useRef<THREE.Group>(null);
  const chronoRing2Ref = useRef<THREE.Group>(null);
  const monolithsGroupRef = useRef<THREE.Group>(null);

  // Colors
  const primary = useMemo(() => new THREE.Color(visual.primaryColor), [visual]);
  const secondary = useMemo(() => new THREE.Color(visual.secondaryColor), [visual]);
  const accent = useMemo(() => new THREE.Color(visual.accentColor), [visual]);

  useFrame((clockState, delta) => {
    const t = clockState.clock.getElapsedTime();

    // 1. Root Cosmic Levitation & Gravitational Oscillation
    if (rootRef.current) {
      if (state === 'celebrating') {
        // Supernova dimensional pulse
        rootRef.current.position.y = Math.sin(t * 6) * 0.28 + 0.18;
        rootRef.current.rotation.y += delta * 2.2;
      } else if (state === 'speaking') {
        // Harmonic cosmic resonance
        rootRef.current.position.y = Math.sin(t * 8) * 0.08;
      } else if (state === 'listening') {
        // Gravitational lock
        rootRef.current.position.y = Math.sin(t * 2) * 0.03;
      } else if (state === 'thinking') {
        // Quantum phase vibration
        rootRef.current.position.y = Math.sin(t * 14) * 0.03;
      } else {
        // Serene eternal breathing
        rootRef.current.position.y = Math.sin(t * 1.4) * 0.09;
        rootRef.current.rotation.y = Math.sin(t * 0.35) * 0.1;
      }
    }

    // 2. 4D Tesseract Multi-Dimensional Counter-Rotations & Folding
    const tesseractSpeed =
      state === 'thinking'
        ? 3.8
        : state === 'celebrating'
        ? 3.0
        : state === 'listening'
        ? 0.6
        : 1.2;

    if (outerTesseractRef.current) {
      outerTesseractRef.current.rotation.x += delta * 0.7 * tesseractSpeed;
      outerTesseractRef.current.rotation.y += delta * 0.9 * tesseractSpeed;
      outerTesseractRef.current.rotation.z += delta * 0.5 * tesseractSpeed;

      // 4D Dimensional Morphing Pulse
      const tesseractPulse =
        state === 'thinking'
          ? 1 + Math.sin(t * 12) * 0.18
          : 1 + Math.sin(t * 2.5) * 0.07;
      outerTesseractRef.current.scale.set(tesseractPulse, tesseractPulse, tesseractPulse);
    }

    if (innerCubeRef.current) {
      innerCubeRef.current.rotation.x -= delta * 1.2 * tesseractSpeed;
      innerCubeRef.current.rotation.y -= delta * 1.4 * tesseractSpeed;
      innerCubeRef.current.rotation.z += delta * 0.8 * tesseractSpeed;
    }

    // 3. Singularity Void & Relativistic Accretion Disk
    if (singularityVoidRef.current) {
      const pulseSpeed = state === 'thinking' ? 16 : state === 'speaking' ? 9 : 3.0;
      const s = 1 + Math.sin(t * pulseSpeed) * 0.14;
      singularityVoidRef.current.scale.set(s, s, s);
    }

    if (accretionRingRef.current) {
      accretionRingRef.current.rotation.z += delta * 3.5 * tesseractSpeed;
      const mat = accretionRingRef.current.material as THREE.MeshStandardMaterial;
      if (mat) {
        mat.emissiveIntensity = state === 'thinking' ? 3.8 : 2.5 + Math.sin(t * 8) * 0.7;
      }
    }

    if (lensingRingRef.current) {
      lensingRingRef.current.rotation.x -= delta * 2.0 * tesseractSpeed;
      lensingRingRef.current.rotation.y += delta * 1.6 * tesseractSpeed;
    }

    // 4. Dual Celestial Chrono-Rings Counter-Spin
    if (chronoRing1Ref.current) {
      chronoRing1Ref.current.rotation.z += delta * 1.4 * tesseractSpeed;
      chronoRing1Ref.current.rotation.x = Math.sin(t * 2) * 0.2;
    }
    if (chronoRing2Ref.current) {
      chronoRing2Ref.current.rotation.z -= delta * 1.8 * tesseractSpeed;
      chronoRing2Ref.current.rotation.y = Math.cos(t * 2) * 0.2;
    }

    // 5. 8 Floating Chrono-Monoliths Orbiting in Fibonacci Wave
    if (monolithsGroupRef.current) {
      const monolithOrbitSpeed = state === 'thinking' ? 2.5 : state === 'celebrating' ? 3.5 : 0.8;
      monolithsGroupRef.current.rotation.y += delta * monolithOrbitSpeed;

      // Expand distance during thinking & celebration, contract during listening
      const targetDist =
        state === 'celebrating'
          ? 1.45
          : state === 'thinking'
          ? 1.3
          : state === 'listening'
          ? 0.88
          : 1.0;
      monolithsGroupRef.current.scale.lerp(new THREE.Vector3(targetDist, targetDist, targetDist), 0.08);
    }
  });

  return (
    <group scale={scale * visual.meshScale}>
      <Float speed={2.0} rotationIntensity={0.22} floatIntensity={0.32}>
        <group ref={rootRef}>

          {/* ============================================================== */}
          {/* 1. CENTRAL SINGULARITY VOID & RELATIVISTIC ACCRETION DISC      */}
          {/* ============================================================== */}
          {/* Pure Black Event Horizon Core Sphere */}
          <mesh ref={singularityVoidRef}>
            <sphereGeometry args={[0.22, 32, 32]} />
            <meshStandardMaterial
              color="#000000"
              roughness={0.9}
              metalness={0.1}
            />
          </mesh>

          {/* High-Energy Accretion Disk (Blazing Rose-Gold & Plasma) */}
          <mesh ref={accretionRingRef} rotation={[Math.PI / 2, 0, 0]}>
            <ringGeometry args={[0.26, 0.52, 48]} />
            <meshStandardMaterial
              color={accent}
              emissive={accent}
              emissiveIntensity={2.8}
              side={THREE.DoubleSide}
              transparent
              opacity={0.88}
            />
          </mesh>

          {/* Gravitational Lensing Halo Ring */}
          <mesh ref={lensingRingRef}>
            <torusGeometry args={[0.42, 0.022, 16, 48]} />
            <meshBasicMaterial color="#ffffff" transparent opacity={0.7} />
          </mesh>

          {/* ============================================================== */}
          {/* 2. 4D TESSERACT HYPERCUBE (TRANSLUCENT DIELECTRIC CRYSTAL)     */}
          {/* ============================================================== */}
          <group ref={outerTesseractRef}>
            {/* Outer Beveled Crystal Hypercube */}
            <mesh ref={outerCubeWireRef} castShadow>
              <boxGeometry args={[0.82, 0.82, 0.82]} />
              <meshPhysicalMaterial
                color="#ffffff"
                transmission={0.82}
                opacity={0.7}
                transparent
                roughness={0.04}
                metalness={0.15}
                ior={2.0}
                thickness={0.6}
                envMapIntensity={3.0}
              />
            </mesh>

            {/* Outer Hypercube Wireframe Trim (Rose Gold Mirror Chrome) */}
            <mesh>
              <boxGeometry args={[0.825, 0.825, 0.825]} />
              <meshStandardMaterial
                color="#f472b6"
                wireframe
                metalness={0.98}
                roughness={0.08}
                emissive={primary}
                emissiveIntensity={1.2}
              />
            </mesh>

            {/* Inner Inverted Diamond Core (High-Refractive Iridescent Prism) */}
            <mesh ref={innerCubeRef}>
              <octahedronGeometry args={[0.48, 0]} />
              <meshPhysicalMaterial
                color={primary}
                transmission={0.75}
                opacity={0.8}
                transparent
                roughness={0.05}
                metalness={0.4}
                ior={2.4}
                emissive={accent}
                emissiveIntensity={1.5}
                envMapIntensity={2.8}
              />
            </mesh>
          </group>

          {/* ============================================================== */}
          {/* 3. DUAL CELESTIAL CHRONO-RINGS (GOLD & PLATINUM)               */}
          {/* ============================================================== */}
          {/* Chrono-Ring 1 */}
          <group ref={chronoRing1Ref}>
            <mesh rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[1.08, 0.028, 16, 64]} />
              <meshStandardMaterial
                color="#f472b6"
                metalness={0.98}
                roughness={0.08}
                envMapIntensity={2.8}
              />
            </mesh>
            {/* Luminous Inner Glow */}
            <mesh rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[1.065, 0.01, 12, 64]} />
              <meshBasicMaterial color={accent} />
            </mesh>
          </group>

          {/* Chrono-Ring 2 */}
          <group ref={chronoRing2Ref}>
            <mesh rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
              <torusGeometry args={[1.22, 0.03, 16, 64]} />
              <meshStandardMaterial
                color="#f8fafc"
                metalness={0.96}
                roughness={0.08}
                envMapIntensity={3.0}
              />
            </mesh>
            {/* Luminous Inner Glow */}
            <mesh rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
              <torusGeometry args={[1.205, 0.012, 12, 64]} />
              <meshBasicMaterial color={primary} />
            </mesh>
          </group>

          {/* ============================================================== */}
          {/* 4. 8 FLOATING CHRONO-MONOLITHS (MIRRORED OBSIDIAN & GOLD)      */}
          {/* ============================================================== */}
          <group ref={monolithsGroupRef}>
            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
              const angle = (i * 2 * Math.PI) / 8;
              const radius = 1.38;
              const x = Math.cos(angle) * radius;
              const z = Math.sin(angle) * radius;
              const yOffset = Math.sin(i * 1.5) * 0.22;

              return (
                <group
                  key={i}
                  position={[x, yOffset, z]}
                  rotation={[0, -angle + Math.PI / 2, 0]}
                >
                  {/* Prismatic Monolith Body */}
                  <mesh castShadow>
                    <boxGeometry args={[0.09, 0.44, 0.09]} />
                    <meshStandardMaterial
                      color="#0f172a"
                      metalness={0.95}
                      roughness={0.12}
                      envMapIntensity={2.5}
                    />
                  </mesh>

                  {/* Mirrored Rose-Gold Facet Trim */}
                  <mesh position={[0, 0, 0.046]}>
                    <planeGeometry args={[0.07, 0.42]} />
                    <meshStandardMaterial
                      color="#f472b6"
                      metalness={0.98}
                      roughness={0.05}
                    />
                  </mesh>

                  {/* Vertical Luminous Cosmic Energy Rune */}
                  <mesh position={[0, 0, 0.048]}>
                    <planeGeometry args={[0.018, 0.36]} />
                    <meshBasicMaterial color={accent} />
                  </mesh>

                  {/* Monolith Top & Bottom Pyramid Tips */}
                  <mesh position={[0, 0.25, 0]}>
                    <coneGeometry args={[0.065, 0.1, 4]} />
                    <meshStandardMaterial color="#f472b6" metalness={0.95} />
                  </mesh>
                  <mesh position={[0, -0.25, 0]} rotation={[Math.PI, 0, 0]}>
                    <coneGeometry args={[0.065, 0.1, 4]} />
                    <meshStandardMaterial color="#f472b6" metalness={0.95} />
                  </mesh>
                </group>
              );
            })}
          </group>

          {/* Sovereign Cosmic Supernova Sparkles & Stardust */}
          <Sparkles
            count={state === 'thinking' ? 65 : state === 'celebrating' ? 85 : 35}
            scale={2.8}
            size={state === 'celebrating' ? 5.0 : 3.0}
            speed={state === 'celebrating' ? 4.0 : 1.2}
            color={visual.particleColor}
          />
        </group>
      </Float>
    </group>
  );
};
