// ==========================================
// MYTECH ACADEMY — 3D ANIME COMPANION PROCEDURAL MESH
// Built with @react-three/fiber & @react-three/drei
// Smooth 60 FPS, ultra-optimized for all hardware
// ==========================================

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Sparkles, Trail } from '@react-three/drei';
import * as THREE from 'three';
import { CompanionId, EvolutionTier, EmotionState } from '../../types/companion';
import { COMPANIONS_ROSTER } from '../../data/companionsData';

interface Anime3DCompanionMeshProps {
  companionId: CompanionId;
  tier: EvolutionTier;
  emotion: EmotionState;
  equippedWardrobe?: {
    palette?: string;
    aura?: string;
    wings?: string;
    weapon?: string;
    headgear?: string;
  };
  scale?: number;
}

export const Anime3DCompanionMesh: React.FC<Anime3DCompanionMeshProps> = ({
  companionId,
  tier,
  emotion,
  scale = 1.0
}) => {
  const profile = COMPANIONS_ROSTER[companionId] || COMPANIONS_ROSTER.shadow_ninja;
  
  // Refs for animated body parts
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const chestCoreRef = useRef<THREE.Mesh>(null);
  const leftArmRef = useRef<THREE.Group>(null);
  const rightArmRef = useRef<THREE.Group>(null);
  const weaponRef = useRef<THREE.Group>(null);
  const haloRef = useRef<THREE.Group>(null);
  const wingsRef = useRef<THREE.Group>(null);
  const orbitingItemsRef = useRef<THREE.Group>(null);

  // Colors
  const primaryColor = useMemo(() => new THREE.Color(profile.colors.primary), [profile]);
  const secondaryColor = useMemo(() => new THREE.Color(profile.colors.secondary), [profile]);
  const accentColor = useMemo(() => new THREE.Color(profile.colors.accent), [profile]);
  const glowColor = useMemo(() => new THREE.Color(profile.colors.glow), [profile]);

  // Dynamic eye/visor color based on emotion
  const eyeColor = useMemo(() => {
    switch (emotion) {
      case 'happy':
      case 'celebrating':
        return new THREE.Color('#22c55e'); // Green
      case 'thinking':
        return new THREE.Color('#38bdf8'); // Cyan
      case 'comforting':
        return new THREE.Color('#f59e0b'); // Amber
      case 'talking':
        return new THREE.Color('#ec4899'); // Pink
      default:
        return glowColor;
    }
  }, [emotion, glowColor]);

  // Frame animation loop
  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();

    if (groupRef.current) {
      // Idle float & subtle tilt
      if (emotion === 'celebrating') {
        // Joyful spin & bounce
        groupRef.current.position.y = Math.sin(t * 8) * 0.3 + 0.2;
        groupRef.current.rotation.y += delta * 4;
      } else {
        groupRef.current.position.y = Math.sin(t * 2) * 0.1;
        groupRef.current.rotation.y = Math.sin(t * 0.8) * 0.15;
      }
    }

    // Breathing chest core pulse
    if (chestCoreRef.current) {
      const pulse = 1 + Math.sin(t * 4) * 0.15;
      chestCoreRef.current.scale.set(pulse, pulse, pulse);
    }

    // Head bob & talking reaction
    if (headRef.current) {
      if (emotion === 'talking') {
        headRef.current.rotation.x = Math.sin(t * 12) * 0.08;
        headRef.current.position.y = 1.35 + Math.sin(t * 14) * 0.03;
      } else if (emotion === 'thinking') {
        headRef.current.rotation.z = 0.15; // tilted head
        headRef.current.rotation.x = -0.05;
      } else {
        headRef.current.rotation.x = Math.sin(t * 1.5) * 0.03;
        headRef.current.rotation.z = 0;
        headRef.current.position.y = 1.35;
      }
    }

    // Arm idle swing
    if (leftArmRef.current && rightArmRef.current) {
      if (emotion === 'celebrating') {
        leftArmRef.current.rotation.z = Math.PI * 0.7 + Math.sin(t * 10) * 0.2;
        rightArmRef.current.rotation.z = -Math.PI * 0.7 - Math.sin(t * 10) * 0.2;
      } else {
        leftArmRef.current.rotation.x = Math.sin(t * 2) * 0.1;
        rightArmRef.current.rotation.x = -Math.sin(t * 2) * 0.1;
        leftArmRef.current.rotation.z = 0.2;
        rightArmRef.current.rotation.z = -0.2;
      }
    }

    // Weapon subtle sway
    if (weaponRef.current) {
      weaponRef.current.rotation.z = Math.sin(t * 3) * 0.08;
    }

    // Orbiting items (Tier 3+)
    if (orbitingItemsRef.current) {
      orbitingItemsRef.current.rotation.y += delta * 1.8;
      orbitingItemsRef.current.position.y = Math.sin(t * 3) * 0.1;
    }

    // Wings flapping (Tier 4+)
    if (wingsRef.current) {
      const flap = Math.sin(t * 4) * 0.2;
      wingsRef.current.children[0]?.rotation.set(0, flap, -0.2);
      wingsRef.current.children[1]?.rotation.set(0, -flap, 0.2);
    }

    // Legendary Halo rotation (Tier 5)
    if (haloRef.current) {
      haloRef.current.rotation.z += delta * 0.5;
      haloRef.current.rotation.x = Math.sin(t * 1.5) * 0.15;
    }
  });

  return (
    <group ref={groupRef} scale={[scale, scale, scale]} position={[0, -0.6, 0]}>
      {/* ================================================= */}
      {/* 1. TIER 5: CELESTIAL RUNIC HALO                  */}
      {/* ================================================= */}
      {tier >= 5 && (
        <group ref={haloRef} position={[0, 1.4, -0.4]}>
          <mesh>
            <torusGeometry args={[0.95, 0.025, 16, 48]} />
            <meshStandardMaterial
              color={glowColor}
              emissive={glowColor}
              emissiveIntensity={2}
              roughness={0.2}
            />
          </mesh>
          {/* Inner ring */}
          <mesh>
            <torusGeometry args={[0.75, 0.015, 16, 36]} />
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={1.5}
            />
          </mesh>
          {/* 4 Runic Nodes */}
          {[0, 1, 2, 3].map((i) => {
            const angle = (i * Math.PI) / 2;
            return (
              <mesh
                key={i}
                position={[Math.cos(angle) * 0.95, Math.sin(angle) * 0.95, 0]}
              >
                <octahedronGeometry args={[0.08, 0]} />
                <meshStandardMaterial
                  color="#ffffff"
                  emissive={glowColor}
                  emissiveIntensity={3}
                />
              </mesh>
            );
          })}
        </group>
      )}

      {/* ================================================= */}
      {/* 2. TIER 4+: TRANSCENDENT ENERGY WINGS             */}
      {/* ================================================= */}
      {tier >= 4 && (
        <group ref={wingsRef} position={[0, 0.9, -0.25]}>
          {/* Left Wing */}
          <group position={[-0.3, 0.2, 0]}>
            <mesh position={[-0.4, 0.3, 0]} rotation={[0, 0, 0.4]}>
              <coneGeometry args={[0.2, 0.9, 4]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={glowColor}
                emissiveIntensity={1.6}
                transparent
                opacity={0.85}
              />
            </mesh>
            <mesh position={[-0.6, 0.1, 0]} rotation={[0, 0, 0.7]}>
              <coneGeometry args={[0.15, 0.7, 4]} />
              <meshStandardMaterial
                color={glowColor}
                emissive={glowColor}
                emissiveIntensity={2}
                transparent
                opacity={0.9}
              />
            </mesh>
          </group>

          {/* Right Wing */}
          <group position={[0.3, 0.2, 0]}>
            <mesh position={[0.4, 0.3, 0]} rotation={[0, 0, -0.4]}>
              <coneGeometry args={[0.2, 0.9, 4]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={glowColor}
                emissiveIntensity={1.6}
                transparent
                opacity={0.85}
              />
            </mesh>
            <mesh position={[0.6, 0.1, 0]} rotation={[0, 0, -0.7]}>
              <coneGeometry args={[0.15, 0.7, 4]} />
              <meshStandardMaterial
                color={glowColor}
                emissive={glowColor}
                emissiveIntensity={2}
                transparent
                opacity={0.9}
              />
            </mesh>
          </group>
        </group>
      )}

      {/* ================================================= */}
      {/* 3. TIER 3+: ORBITING AUXILIARY ITEMS / DRONES     */}
      {/* ================================================= */}
      {tier >= 3 && (
        <group ref={orbitingItemsRef} position={[0, 1.0, 0]}>
          {companionId === 'tech_hacker' ? (
            // Mini Drone "Byte"
            <group position={[0.9, 0.2, 0]}>
              <mesh>
                <boxGeometry args={[0.25, 0.12, 0.25]} />
                <meshStandardMaterial color={secondaryColor} />
              </mesh>
              {/* Drone Eye */}
              <mesh position={[0, 0, 0.13]}>
                <sphereGeometry args={[0.06, 12, 12]} />
                <meshStandardMaterial
                  color="#00ff66"
                  emissive="#00ff66"
                  emissiveIntensity={3}
                />
              </mesh>
              {/* Drone Rotors */}
              {[-0.15, 0.15].map((x, idx) => (
                <mesh key={idx} position={[x, 0.08, 0]}>
                  <cylinderGeometry args={[0.08, 0.08, 0.02, 8]} />
                  <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1} />
                </mesh>
              ))}
            </group>
          ) : companionId === 'dark_mage' ? (
            // Floating Grimoire Book
            <group position={[0.85, 0.1, 0]} rotation={[0.2, -0.4, 0.2]}>
              <mesh>
                <boxGeometry args={[0.28, 0.38, 0.08]} />
                <meshStandardMaterial color="#450a0a" roughness={0.4} />
              </mesh>
              {/* Grimoire Gem */}
              <mesh position={[0, 0, 0.05]}>
                <octahedronGeometry args={[0.06, 0]} />
                <meshStandardMaterial color="#ff0055" emissive="#ff0055" emissiveIntensity={3} />
              </mesh>
            </group>
          ) : (
            // Orbiting Kunai / Shurikens / Plasma Crystals
            [0, 1, 2].map((i) => {
              const ang = (i * Math.PI * 2) / 3;
              const rad = 0.85;
              return (
                <mesh
                  key={i}
                  position={[Math.cos(ang) * rad, 0, Math.sin(ang) * rad]}
                  rotation={[0.3, ang, 0.5]}
                >
                  <octahedronGeometry args={[0.08, 0]} />
                  <meshStandardMaterial
                    color={glowColor}
                    emissive={glowColor}
                    emissiveIntensity={2.5}
                  />
                </mesh>
              );
            })
          )}
        </group>
      )}

      {/* ================================================= */}
      {/* 4. MAIN HEAD & VISOR                             */}
      {/* ================================================= */}
      <group ref={headRef} position={[0, 1.35, 0]}>
        {/* Head Shell */}
        <mesh>
          <sphereGeometry args={[0.34, 24, 24]} />
          <meshStandardMaterial
            color={secondaryColor}
            metalness={0.6}
            roughness={0.3}
          />
        </mesh>

        {/* Headgear / Ears / Horns according to Character */}
        {companionId === 'cyber_samurai' && (
          // Samurai Golden Crest (Maedate)
          <mesh position={[0, 0.35, 0.15]} rotation={[0.2, 0, 0]}>
            <coneGeometry args={[0.12, 0.35, 4]} />
            <meshStandardMaterial color="#eab308" metalness={0.9} roughness={0.1} emissive="#ca8a04" emissiveIntensity={0.6} />
          </mesh>
        )}

        {companionId === 'shadow_ninja' && (
          // Ninja Headband & Cloth Knot
          <group position={[0, 0.15, 0]}>
            <mesh>
              <torusGeometry args={[0.35, 0.04, 12, 24]} />
              <meshStandardMaterial color={primaryColor} />
            </mesh>
            {/* Metal Shinobi Plate */}
            <mesh position={[0, 0.05, 0.34]}>
              <boxGeometry args={[0.2, 0.08, 0.03]} />
              <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
            </mesh>
          </group>
        )}

        {companionId === 'dark_mage' && (
          // Sorcerer Crown Points
          <group position={[0, 0.28, 0]}>
            {[-0.15, 0, 0.15].map((x, i) => (
              <mesh key={i} position={[x, i === 1 ? 0.15 : 0.08, 0.15]} rotation={[0.1, 0, x * -0.5]}>
                <coneGeometry args={[0.05, 0.25, 4]} />
                <meshStandardMaterial color="#991b1b" emissive="#ff0055" emissiveIntensity={1} />
              </mesh>
            ))}
          </group>
        )}

        {/* Anime Expressive Visor / Eyes */}
        <mesh position={[0, 0.04, 0.26]}>
          <boxGeometry args={[0.38, 0.14, 0.12]} />
          <meshStandardMaterial
            color={eyeColor}
            emissive={eyeColor}
            emissiveIntensity={2.5}
            roughness={0.1}
          />
        </mesh>

        {/* Pupils / Energy slits */}
        <mesh position={[-0.1, 0.04, 0.33]}>
          <planeGeometry args={[0.07, 0.04]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>
        <mesh position={[0.1, 0.04, 0.33]}>
          <planeGeometry args={[0.07, 0.04]} />
          <meshBasicMaterial color="#ffffff" />
        </mesh>

        {/* Cheek blushes when happy */}
        {(emotion === 'happy' || emotion === 'celebrating') && (
          <>
            <mesh position={[-0.2, -0.08, 0.26]}>
              <circleGeometry args={[0.04, 16]} />
              <meshBasicMaterial color="#f43f5e" transparent opacity={0.8} />
            </mesh>
            <mesh position={[0.2, -0.08, 0.26]}>
              <circleGeometry args={[0.04, 16]} />
              <meshBasicMaterial color="#f43f5e" transparent opacity={0.8} />
            </mesh>
          </>
        )}
      </group>

      {/* ================================================= */}
      {/* 5. TORSO & CORE                                   */}
      {/* ================================================= */}
      <group position={[0, 0.75, 0]}>
        {/* Main Chest Armor */}
        <mesh>
          <cylinderGeometry args={[0.26, 0.22, 0.52, 16]} />
          <meshStandardMaterial
            color={primaryColor}
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>

        {/* Tier 2+ Armor Trim Lines */}
        {tier >= 2 && (
          <mesh position={[0, 0.05, 0.13]}>
            <planeGeometry args={[0.28, 0.32]} />
            <meshStandardMaterial
              color={secondaryColor}
              metalness={0.8}
            />
          </mesh>
        )}

        {/* Pulsating Glowing Core */}
        <mesh ref={chestCoreRef} position={[0, 0.08, 0.15]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color={glowColor}
            emissive={glowColor}
            emissiveIntensity={3}
          />
        </mesh>

        {/* Belt & Waist */}
        <mesh position={[0, -0.24, 0]}>
          <cylinderGeometry args={[0.23, 0.23, 0.08, 16]} />
          <meshStandardMaterial color={secondaryColor} metalness={0.7} />
        </mesh>
      </group>

      {/* ================================================= */}
      {/* 6. SHOULDERS & ARMS                               */}
      {/* ================================================= */}
      {/* Left Arm */}
      <group ref={leftArmRef} position={[-0.38, 0.9, 0]}>
        {/* Shoulder Pauldron (expands with Tier) */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.13 + tier * 0.015, 12, 12]} />
          <meshStandardMaterial color={primaryColor} metalness={0.6} />
        </mesh>
        {/* Arm Bone */}
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.07, 0.06, 0.32, 12]} />
          <meshStandardMaterial color={secondaryColor} />
        </mesh>
        {/* Gauntlet & Hand */}
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial color={accentColor} metalness={0.4} />
        </mesh>
      </group>

      {/* Right Arm (Wields Weapon) */}
      <group ref={rightArmRef} position={[0.38, 0.9, 0]}>
        {/* Shoulder Pauldron */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.13 + tier * 0.015, 12, 12]} />
          <meshStandardMaterial color={primaryColor} metalness={0.6} />
        </mesh>
        {/* Arm Bone */}
        <mesh position={[0, -0.22, 0]}>
          <cylinderGeometry args={[0.07, 0.06, 0.32, 12]} />
          <meshStandardMaterial color={secondaryColor} />
        </mesh>
        {/* Gauntlet & Hand */}
        <mesh position={[0, -0.4, 0]}>
          <boxGeometry args={[0.1, 0.1, 0.1]} />
          <meshStandardMaterial color={accentColor} metalness={0.4} />
        </mesh>

        {/* TIER 3+: PRIMARY EQUIPPED WEAPON */}
        {tier >= 3 && (
          <group ref={weaponRef} position={[0, -0.4, 0.1]}>
            {companionId === 'cyber_samurai' || companionId === 'shadow_ninja' ? (
              // Cyber Katana / Blade
              <group rotation={[Math.PI * 0.3, 0, 0]}>
                {/* Handle */}
                <mesh position={[0, -0.15, 0]}>
                  <cylinderGeometry args={[0.025, 0.025, 0.3, 8]} />
                  <meshStandardMaterial color="#1e293b" />
                </mesh>
                {/* Guard (Tsuba) */}
                <mesh position={[0, 0.02, 0]}>
                  <cylinderGeometry args={[0.07, 0.07, 0.02, 8]} />
                  <meshStandardMaterial color="#eab308" metalness={0.8} />
                </mesh>
                {/* Glowing Laser Blade */}
                <mesh position={[0, 0.45, 0]}>
                  <boxGeometry args={[0.03, 0.85, 0.015]} />
                  <meshStandardMaterial
                    color={glowColor}
                    emissive={glowColor}
                    emissiveIntensity={3}
                  />
                </mesh>
              </group>
            ) : companionId === 'dark_mage' ? (
              // Archmage Arcane Staff
              <group position={[0, 0.1, 0]}>
                <mesh position={[0, 0, 0]}>
                  <cylinderGeometry args={[0.03, 0.025, 1.2, 8]} />
                  <meshStandardMaterial color="#450a0a" roughness={0.3} />
                </mesh>
                {/* Staff Crystal Top */}
                <mesh position={[0, 0.65, 0]}>
                  <octahedronGeometry args={[0.12, 0]} />
                  <meshStandardMaterial
                    color="#ff0055"
                    emissive="#ff0055"
                    emissiveIntensity={4}
                  />
                </mesh>
              </group>
            ) : companionId === 'space_warrior' ? (
              // Plasma Cannon
              <group rotation={[Math.PI * 0.4, 0, 0]}>
                <mesh position={[0, 0.15, 0]}>
                  <cylinderGeometry args={[0.07, 0.05, 0.45, 12]} />
                  <meshStandardMaterial color="#1e293b" metalness={0.8} />
                </mesh>
                {/* Barrel Plasma Glow */}
                <mesh position={[0, 0.38, 0]}>
                  <sphereGeometry args={[0.06, 12, 12]} />
                  <meshStandardMaterial color={glowColor} emissive={glowColor} emissiveIntensity={3} />
                </mesh>
              </group>
            ) : null}
          </group>
        )}
      </group>

      {/* ================================================= */}
      {/* 7. LEGS & LOWER BODY                              */}
      {/* ================================================= */}
      <group position={[0, 0.42, 0]}>
        {/* Left Leg */}
        <group position={[-0.14, 0, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.08, 0.07, 0.4, 12]} />
            <meshStandardMaterial color={primaryColor} />
          </mesh>
          {/* Boot */}
          <mesh position={[0, -0.42, 0.04]}>
            <boxGeometry args={[0.11, 0.1, 0.18]} />
            <meshStandardMaterial color={secondaryColor} metalness={0.7} />
          </mesh>
        </group>

        {/* Right Leg */}
        <group position={[0.14, 0, 0]}>
          <mesh position={[0, -0.2, 0]}>
            <cylinderGeometry args={[0.08, 0.07, 0.4, 12]} />
            <meshStandardMaterial color={primaryColor} />
          </mesh>
          {/* Boot */}
          <mesh position={[0, -0.42, 0.04]}>
            <boxGeometry args={[0.11, 0.1, 0.18]} />
            <meshStandardMaterial color={secondaryColor} metalness={0.7} />
          </mesh>
        </group>
      </group>

      {/* ================================================= */}
      {/* 8. AMBIENT SPARKLES / PARTICLES                   */}
      {/* ================================================= */}
      <Sparkles
        count={tier * 18}
        scale={2.2}
        size={tier * 1.5}
        speed={0.6}
        color={glowColor}
      />
    </group>
  );
};
