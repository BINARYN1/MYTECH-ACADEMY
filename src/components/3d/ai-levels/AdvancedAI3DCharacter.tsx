// ============================================================================
// MYTECH ACADEMY — 3D CHARACTER 3: QUANTUM ARCHON (AI ADVANCED)
// Transcendental Floating Quantum Entity: Multi-Faceted Crystal Core,
// 3-Axis Chrome Gyroscopic Rings, Translucent Holographic Shards & Data Obelisks.
// ============================================================================

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { AICharacterState } from '../../../types/aiTier';
import { AI_TIERS_ROSTER } from '../../../data/aiTierData';

interface AdvancedAI3DCharacterProps {
  state?: AICharacterState;
  scale?: number;
}

export const AdvancedAI3DCharacter: React.FC<AdvancedAI3DCharacterProps> = ({
  state = 'idle',
  scale = 1.0
}) => {
  const visual = AI_TIERS_ROSTER.Advanced.visual;

  // Hierarchical Quantum Component Refs
  const rootRef = useRef<THREE.Group>(null);
  const innerSingularityRef = useRef<THREE.Mesh>(null);
  const crystalCageRef = useRef<THREE.Mesh>(null);
  const ringAlphaRef = useRef<THREE.Group>(null);
  const ringBetaRef = useRef<THREE.Group>(null);
  const ringGammaRef = useRef<THREE.Group>(null);
  const shardsGroupRef = useRef<THREE.Group>(null);
  const obelisksGroupRef = useRef<THREE.Group>(null);
  const energyLatticeRef = useRef<THREE.Mesh>(null);

  // Colors
  const primary = useMemo(() => new THREE.Color(visual.primaryColor), [visual]);
  const secondary = useMemo(() => new THREE.Color(visual.secondaryColor), [visual]);
  const accent = useMemo(() => new THREE.Color(visual.accentColor), [visual]);

  useFrame((clockState, delta) => {
    const t = clockState.clock.getElapsedTime();

    // 1. Root Organic Quantum Floating
    if (rootRef.current) {
      if (state === 'celebrating') {
        // Dramatic quantum ascendance
        rootRef.current.position.y = Math.sin(t * 6) * 0.25 + 0.18;
        rootRef.current.rotation.y += delta * 2.5;
      } else if (state === 'speaking') {
        // Harmonic acoustic hover rhythm
        rootRef.current.position.y = Math.sin(t * 8) * 0.08;
      } else if (state === 'listening') {
        // Precise gravitational hovering
        rootRef.current.position.y = Math.sin(t * 2) * 0.04;
      } else if (state === 'thinking') {
        // Rapid micro-quantum vibration
        rootRef.current.position.y = Math.sin(t * 12) * 0.03;
      } else {
        // Idle serene floating
        rootRef.current.position.y = Math.sin(t * 1.5) * 0.08;
        rootRef.current.rotation.y = Math.sin(t * 0.5) * 0.12;
      }
    }

    // 2. Inner Singularity Core & Translucent Crystal Cage
    if (innerSingularityRef.current) {
      const pulseSpeed = state === 'thinking' ? 16 : state === 'speaking' ? 10 : 3.2;
      const s = 1 + Math.sin(t * pulseSpeed) * 0.22;
      innerSingularityRef.current.scale.set(s, s, s);
      innerSingularityRef.current.rotation.x += delta * 1.5;
      innerSingularityRef.current.rotation.y -= delta * 1.8;
      const mat = innerSingularityRef.current.material as THREE.MeshStandardMaterial;
      if (mat) {
        mat.emissiveIntensity = state === 'thinking' ? 3.5 : 2.0 + Math.sin(t * pulseSpeed) * 0.6;
      }
    }

    if (crystalCageRef.current) {
      crystalCageRef.current.rotation.y += delta * 0.8;
      crystalCageRef.current.rotation.z -= delta * 0.5;
    }

    // 3. Independent 3-Axis Gyroscopic Rings
    const ringSpeedMultiplier =
      state === 'thinking'
        ? 4.5
        : state === 'celebrating'
        ? 3.2
        : state === 'listening'
        ? 0.7
        : 1.4;

    if (ringAlphaRef.current) {
      ringAlphaRef.current.rotation.x += delta * 1.2 * ringSpeedMultiplier;
      ringAlphaRef.current.rotation.y += delta * 0.6 * ringSpeedMultiplier;
    }
    if (ringBetaRef.current) {
      ringBetaRef.current.rotation.y -= delta * 1.5 * ringSpeedMultiplier;
      ringBetaRef.current.rotation.z += delta * 0.8 * ringSpeedMultiplier;
    }
    if (ringGammaRef.current) {
      ringGammaRef.current.rotation.z += delta * 1.1 * ringSpeedMultiplier;
      ringGammaRef.current.rotation.x -= delta * 0.7 * ringSpeedMultiplier;
    }

    // 4. Levitating Quantum Shards Expansion & Orbit
    if (shardsGroupRef.current) {
      const orbitSpeed = state === 'thinking' ? 2.5 : 0.8;
      shardsGroupRef.current.rotation.y += delta * orbitSpeed;

      // Expand outward during thinking & celebration, contract during listening
      const targetScale =
        state === 'celebrating'
          ? 1.4
          : state === 'thinking'
          ? 1.28
          : state === 'listening'
          ? 0.88
          : 1.0;
      shardsGroupRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.08);
    }

    // 5. Satellite Data Obelisks Counter-Rotation
    if (obelisksGroupRef.current) {
      obelisksGroupRef.current.rotation.y -= delta * 0.6;
      const obeliskWave = Math.sin(t * 3) * 0.08;
      obelisksGroupRef.current.position.y = obeliskWave;
    }

    // 6. Holographic Volumetric Lattice
    if (energyLatticeRef.current) {
      energyLatticeRef.current.rotation.x += delta * 0.3;
      energyLatticeRef.current.rotation.y += delta * 0.4;
      const latticeMat = energyLatticeRef.current.material as THREE.MeshStandardMaterial;
      if (latticeMat) {
        latticeMat.opacity = 0.25 + Math.sin(t * 4) * 0.12;
      }
    }
  });

  return (
    <group scale={scale * visual.meshScale}>
      <Float speed={2.2} rotationIntensity={0.25} floatIntensity={0.35}>
        <group ref={rootRef}>

          {/* ============================================================== */}
          {/* 1. CENTRAL QUANTUM SINGULARITY & TRANSLUCENT CRYSTAL CAGE     */}
          {/* ============================================================== */}
          {/* Inner Hyper-Dense Singularity (Electric Violet Core) */}
          <mesh ref={innerSingularityRef} castShadow>
            <icosahedronGeometry args={[0.26, 0]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={accent}
              emissiveIntensity={2.5}
              roughness={0.05}
              metalness={0.1}
            />
          </mesh>

          {/* Outer Translucent Dielectric Dodecahedron Crystal Cage */}
          <mesh ref={crystalCageRef}>
            <dodecahedronGeometry args={[0.44, 0]} />
            <meshPhysicalMaterial
              color={primary}
              transmission={0.75}
              opacity={0.7}
              transparent
              roughness={0.08}
              metalness={0.2}
              ior={1.6}
              thickness={0.5}
              envMapIntensity={2.2}
            />
          </mesh>

          {/* Holographic Wireframe Geometric Lattice */}
          <mesh ref={energyLatticeRef}>
            <octahedronGeometry args={[0.55, 1]} />
            <meshStandardMaterial
              color={secondary}
              wireframe
              transparent
              opacity={0.3}
              emissive={secondary}
              emissiveIntensity={1.2}
            />
          </mesh>

          {/* ============================================================== */}
          {/* 2. 3-AXIS CHROME GYROSCOPIC HOLOGRAPHIC RINGS                  */}
          {/* ============================================================== */}
          {/* Ring Alpha (Inner X-Axis Ring) */}
          <group ref={ringAlphaRef}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.72, 0.035, 16, 48]} />
              <meshStandardMaterial
                color="#f8fafc"
                metalness={0.95}
                roughness={0.1}
                envMapIntensity={2.5}
              />
            </mesh>
            {/* Luminous Inner Glow Stripe */}
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <torusGeometry args={[0.705, 0.012, 12, 48]} />
              <meshBasicMaterial color={accent} />
            </mesh>
            {/* 4 Cardinal Sensor Focus Lenses on Ring */}
            {[0, Math.PI / 2, Math.PI, (3 * Math.PI) / 2].map((angle, idx) => (
              <mesh
                key={idx}
                position={[Math.cos(angle) * 0.72, 0, Math.sin(angle) * 0.72]}
              >
                <sphereGeometry args={[0.045, 12, 12]} />
                <meshStandardMaterial
                  color={accent}
                  emissive={accent}
                  emissiveIntensity={2.5}
                />
              </mesh>
            ))}
          </group>

          {/* Ring Beta (Middle Y-Axis Ring) */}
          <group ref={ringBetaRef}>
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <torusGeometry args={[0.88, 0.038, 16, 56]} />
              <meshStandardMaterial
                color="#cbd5e1"
                metalness={0.92}
                roughness={0.15}
                envMapIntensity={2.2}
              />
            </mesh>
            {/* Luminous Glow Stripe */}
            <mesh rotation={[0, 0, Math.PI / 4]}>
              <torusGeometry args={[0.865, 0.014, 12, 56]} />
              <meshBasicMaterial color={primary} />
            </mesh>
          </group>

          {/* Ring Gamma (Outer Z-Axis Ring with Orbiting Nodes) */}
          <group ref={ringGammaRef}>
            <mesh rotation={[Math.PI / 3, Math.PI / 6, 0]}>
              <torusGeometry args={[1.05, 0.04, 16, 64]} />
              <meshStandardMaterial
                color="#f8fafc"
                metalness={0.96}
                roughness={0.08}
                envMapIntensity={2.6}
              />
            </mesh>
            {/* Outer Cyan Conduit */}
            <mesh rotation={[Math.PI / 3, Math.PI / 6, 0]}>
              <torusGeometry args={[1.035, 0.015, 12, 64]} />
              <meshBasicMaterial color={accent} />
            </mesh>
          </group>

          {/* ============================================================== */}
          {/* 3. 8 FLOATING TRANSLUCENT QUANTUM CRYSTAL SHARDS               */}
          {/* ============================================================== */}
          <group ref={shardsGroupRef}>
            {[
              { pos: [-0.95, 0.35, 0.45], rot: [0.4, 0.2, 0.5] },
              { pos: [0.95, -0.35, -0.45], rot: [-0.4, -0.2, -0.5] },
              { pos: [-0.65, -0.65, 0.65], rot: [0.3, -0.4, 0.2] },
              { pos: [0.65, 0.65, -0.65], rot: [-0.3, 0.4, -0.2] },
              { pos: [0.45, -0.75, 0.75], rot: [0.5, 0.3, -0.4] },
              { pos: [-0.45, 0.75, -0.75], rot: [-0.5, -0.3, 0.4] },
              { pos: [0.85, 0.45, 0.55], rot: [0.2, 0.6, 0.3] },
              { pos: [-0.85, -0.45, -0.55], rot: [-0.2, -0.6, -0.3] }
            ].map((shard, idx) => (
              <group key={idx} position={shard.pos as any} rotation={shard.rot as any}>
                <mesh castShadow>
                  <octahedronGeometry args={[0.13, 0]} />
                  <meshPhysicalMaterial
                    color={primary}
                    transmission={0.65}
                    opacity={0.8}
                    transparent
                    roughness={0.1}
                    metalness={0.3}
                    emissive={accent}
                    emissiveIntensity={0.8}
                  />
                </mesh>
                {/* Micro Core Node */}
                <mesh>
                  <sphereGeometry args={[0.035, 8, 8]} />
                  <meshBasicMaterial color="#ffffff" />
                </mesh>
              </group>
            ))}
          </group>

          {/* ============================================================== */}
          {/* 4. SATELLITE DATA OBELISKS (ZERO-G ELECTROMAGNETIC LEVITATION) */}
          {/* ============================================================== */}
          <group ref={obelisksGroupRef}>
            {[
              { x: 1.15, z: 0, rotY: 0 },
              { x: -1.15, z: 0, rotY: Math.PI },
              { x: 0, z: 1.15, rotY: Math.PI / 2 },
              { x: 0, z: -1.15, rotY: -Math.PI / 2 }
            ].map((ob, idx) => (
              <group key={idx} position={[ob.x, 0, ob.z]} rotation={[0, ob.rotY, 0]}>
                {/* Upper Obelisk Pyramid */}
                <mesh position={[0, 0.12, 0]}>
                  <coneGeometry args={[0.07, 0.24, 4]} />
                  <meshStandardMaterial
                    color="#f8fafc"
                    metalness={0.92}
                    roughness={0.15}
                  />
                </mesh>
                {/* Lower Inverted Obelisk Pyramid */}
                <mesh position={[0, -0.12, 0]} rotation={[Math.PI, 0, 0]}>
                  <coneGeometry args={[0.07, 0.24, 4]} />
                  <meshStandardMaterial
                    color="#334155"
                    metalness={0.9}
                    roughness={0.2}
                  />
                </mesh>
                {/* Glowing Center Core */}
                <mesh position={[0, 0, 0]}>
                  <sphereGeometry args={[0.045, 12, 12]} />
                  <meshBasicMaterial color={accent} />
                </mesh>
              </group>
            ))}
          </group>

          {/* Quantum Particle Sparkles */}
          <Sparkles
            count={state === 'thinking' ? 55 : state === 'celebrating' ? 65 : 28}
            scale={2.4}
            size={state === 'thinking' ? 4.0 : 2.5}
            speed={state === 'thinking' ? 3.0 : 1.0}
            color={visual.particleColor}
          />
        </group>
      </Float>
    </group>
  );
};
