// ==========================================
// MYTECH ACADEMY — 3D BOSS BATTLE ARENA
// Dynamic Three.js Animated Boss Stage
// Supports Idle, Attack, Damage & Defeated states
// ==========================================

import React, { useRef, useMemo, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, OrbitControls, Html } from '@react-three/drei';
import * as THREE from 'three';
import { BossChallenge, BossBattleState } from '../../types/boss';
import { Shield, Zap, Skull, Flame } from 'lucide-react';

interface Boss3DArenaProps {
  boss: BossChallenge;
  battleState: BossBattleState;
}

// Internal 3D Boss Model Component
const BossMeshEntity: React.FC<{
  boss: BossChallenge;
  battleState: BossBattleState;
}> = ({ boss, battleState }) => {
  const groupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const ring1Ref = useRef<THREE.Mesh>(null);
  const ring2Ref = useRef<THREE.Mesh>(null);
  const satellitesRef = useRef<THREE.Group>(null);
  const attackBeamRef = useRef<THREE.Mesh>(null);

  const primaryCol = useMemo(() => new THREE.Color(boss.visualTheme.primaryColor), [boss]);
  const secondaryCol = useMemo(() => new THREE.Color(boss.visualTheme.secondaryColor), [boss]);
  const glowCol = useMemo(() => new THREE.Color(boss.visualTheme.glowColor), [boss]);

  useFrame((state, delta) => {
    const t = state.clock.getElapsedTime();
    if (!groupRef.current) return;

    // Boss state specific animations
    if (battleState.bossState === 'defeated') {
      // Dissolving and descending
      groupRef.current.position.y = Math.max(-3, groupRef.current.position.y - delta * 1.5);
      groupRef.current.rotation.y += delta * 3.5;
      groupRef.current.scale.multiplyScalar(0.97);
    } else if (battleState.bossState === 'damage') {
      // Shaking violently
      groupRef.current.position.x = (Math.random() - 0.5) * 0.25;
      groupRef.current.position.y = (Math.random() - 0.5) * 0.25;
      groupRef.current.rotation.z = (Math.random() - 0.5) * 0.3;
    } else if (battleState.bossState === 'attack') {
      // Lunging forward toward camera
      groupRef.current.position.z = Math.sin(t * 15) * 0.4 + 0.3;
      groupRef.current.position.x = 0;
      groupRef.current.position.y = 0;
      if (attackBeamRef.current) {
        attackBeamRef.current.scale.set(1 + Math.sin(t * 20) * 0.3, 1, 1);
      }
    } else {
      // Idle floating
      groupRef.current.position.x = 0;
      groupRef.current.position.y = Math.sin(t * 2) * 0.15;
      groupRef.current.position.z = 0;
      groupRef.current.rotation.y += delta * 0.6;
      groupRef.current.rotation.x = Math.sin(t * 1.2) * 0.08;
    }

    // Secondary rotating rings
    if (ring1Ref.current) ring1Ref.current.rotation.x += delta * 1.2;
    if (ring2Ref.current) ring2Ref.current.rotation.z -= delta * 0.9;
    if (satellitesRef.current) satellitesRef.current.rotation.y += delta * 1.5;
  });

  // Unique geometry based on Boss Tier
  const renderBossGeometry = () => {
    switch (boss.tier) {
      case 'html': // DOM Golem / Titan: Sturdy angular monolithic block
        return (
          <group>
            <mesh ref={coreRef} castShadow>
              <boxGeometry args={[1.5, 1.8, 1.4]} />
              <meshStandardMaterial
                color={battleState.bossState === 'damage' ? '#ffffff' : primaryCol}
                roughness={0.3}
                metalness={0.8}
                wireframe={battleState.bossState === 'damage'}
              />
            </mesh>
            {/* Shoulders / Shield blocks */}
            <mesh position={[-1.2, 0.4, 0]}>
              <boxGeometry args={[0.7, 1.0, 0.8]} />
              <meshStandardMaterial color={secondaryCol} metalness={0.9} />
            </mesh>
            <mesh position={[1.2, 0.4, 0]}>
              <boxGeometry args={[0.7, 1.0, 0.8]} />
              <meshStandardMaterial color={secondaryCol} metalness={0.9} />
            </mesh>
            {/* Glowing Eye Visor */}
            <mesh position={[0, 0.4, 0.75]}>
              <boxGeometry args={[0.9, 0.22, 0.1]} />
              <meshBasicMaterial color={glowCol} />
            </mesh>
          </group>
        );

      case 'css': // Flex Hydra: Multiple geometric heads with flexible neck links
        return (
          <group>
            <mesh ref={coreRef}>
              <octahedronGeometry args={[1.1, 0]} />
              <meshStandardMaterial color={primaryCol} roughness={0.2} metalness={0.9} />
            </mesh>
            <group ref={satellitesRef}>
              {[-1.3, 0, 1.3].map((xOffset, i) => (
                <mesh key={i} position={[xOffset, 1.2 + (i % 2) * 0.4, (i - 1) * 0.4]}>
                  <coneGeometry args={[0.45, 1.1, 5]} />
                  <meshStandardMaterial color={secondaryCol} metalness={0.8} />
                </mesh>
              ))}
            </group>
          </group>
        );

      case 'javascript': // Async Leviathan: Serpentine segmented energy body with lightning rings
        return (
          <group>
            <mesh ref={coreRef}>
              <torusKnotGeometry args={[0.85, 0.26, 64, 16]} />
              <meshStandardMaterial color={primaryCol} emissive={secondaryCol} emissiveIntensity={0.6} />
            </mesh>
            <mesh ref={ring1Ref}>
              <torusGeometry args={[1.6, 0.04, 16, 50]} />
              <meshBasicMaterial color={glowCol} />
            </mesh>
          </group>
        );

      case 'react': // React Nexus Core: Atom-like orbital rings with vibrant quantum core
        return (
          <group>
            <mesh ref={coreRef}>
              <sphereGeometry args={[0.8, 32, 32]} />
              <meshStandardMaterial color={primaryCol} emissive={secondaryCol} emissiveIntensity={0.7} />
            </mesh>
            <mesh ref={ring1Ref} rotation={[Math.PI / 4, 0, 0]}>
              <torusGeometry args={[1.6, 0.06, 16, 64]} />
              <meshStandardMaterial color={glowCol} emissive={glowCol} emissiveIntensity={0.9} />
            </mesh>
            <mesh ref={ring2Ref} rotation={[-Math.PI / 4, 0, 0]}>
              <torusGeometry args={[1.6, 0.06, 16, 64]} />
              <meshStandardMaterial color={glowCol} emissive={glowCol} emissiveIntensity={0.9} />
            </mesh>
            <group ref={satellitesRef}>
              <mesh position={[1.6, 0, 0]}>
                <sphereGeometry args={[0.18, 16, 16]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
              <mesh position={[-1.6, 0, 0]}>
                <sphereGeometry args={[0.18, 16, 16]} />
                <meshBasicMaterial color="#ffffff" />
              </mesh>
            </group>
          </group>
        );

      case 'python': // Py-Viper Automaton: High-tech articulated biomechanical predator
        return (
          <group>
            <mesh ref={coreRef}>
              <capsuleGeometry args={[0.65, 1.4, 8, 16]} />
              <meshStandardMaterial color={primaryCol} roughness={0.1} metalness={0.9} />
            </mesh>
            <group ref={satellitesRef}>
              <mesh position={[0, 1.3, 0.3]}>
                <coneGeometry args={[0.5, 0.9, 4]} />
                <meshStandardMaterial color={secondaryCol} metalness={1} />
              </mesh>
              {/* Viper Fangs */}
              <mesh position={[-0.2, 0.8, 0.6]} rotation={[0.4, 0, 0]}>
                <coneGeometry args={[0.08, 0.4, 8]} />
                <meshBasicMaterial color={glowCol} />
              </mesh>
              <mesh position={[0.2, 0.8, 0.6]} rotation={[0.4, 0, 0]}>
                <coneGeometry args={[0.08, 0.4, 8]} />
                <meshBasicMaterial color={glowCol} />
              </mesh>
            </group>
          </group>
        );

      case 'backend': // RESTful Behemoth: Massive iron mech fortress with glowing data ports
        return (
          <group>
            <mesh ref={coreRef}>
              <cylinderGeometry args={[1.1, 1.3, 2.0, 8]} />
              <meshStandardMaterial color={primaryCol} roughness={0.4} metalness={0.9} />
            </mesh>
            <mesh position={[0, 0, 0.9]}>
              <boxGeometry args={[0.9, 0.9, 0.3]} />
              <meshStandardMaterial color={secondaryCol} emissive={secondaryCol} emissiveIntensity={0.8} />
            </mesh>
            <mesh ref={ring1Ref}>
              <cylinderGeometry args={[1.7, 1.7, 0.1, 12]} />
              <meshStandardMaterial color={glowCol} wireframe />
            </mesh>
          </group>
        );

      case 'database': // SQL Kraken: Bio-mechanical crystalline leviathan
        return (
          <group>
            <mesh ref={coreRef}>
              <dodecahedronGeometry args={[1.2, 0]} />
              <meshStandardMaterial color={primaryCol} roughness={0.2} metalness={0.8} />
            </mesh>
            <group ref={satellitesRef}>
              {[0, 1, 2, 3, 4].map((idx) => {
                const angle = (idx / 5) * Math.PI * 2;
                return (
                  <mesh key={idx} position={[Math.cos(angle) * 1.5, -0.6, Math.sin(angle) * 1.5]}>
                    <cylinderGeometry args={[0.08, 0.22, 1.6, 8]} />
                    <meshStandardMaterial color={secondaryCol} metalness={0.9} />
                  </mesh>
                );
              })}
            </group>
          </group>
        );

      case 'ai': // Neural Overlord: Pulsating high-poly crystalline singularity with warp ring
      default:
        return (
          <group>
            <mesh ref={coreRef}>
              <icosahedronGeometry args={[1.3, 1]} />
              <meshStandardMaterial
                color={primaryCol}
                emissive={glowCol}
                emissiveIntensity={battleState.bossState === 'attack' ? 1.5 : 0.8}
                wireframe={battleState.bossState === 'damage'}
              />
            </mesh>
            <mesh ref={ring1Ref} rotation={[Math.PI / 3, 0, 0]}>
              <torusGeometry args={[2.0, 0.05, 16, 64]} />
              <meshBasicMaterial color={glowCol} />
            </mesh>
            <mesh ref={ring2Ref} rotation={[-Math.PI / 3, Math.PI / 4, 0]}>
              <torusGeometry args={[2.3, 0.04, 16, 64]} />
              <meshBasicMaterial color={secondaryCol} />
            </mesh>
          </group>
        );
    }
  };

  return (
    <group ref={groupRef}>
      {renderBossGeometry()}

      {/* Attack Beam FX */}
      {battleState.bossState === 'attack' && (
        <mesh ref={attackBeamRef} position={[0, 0, 2.5]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.2, 0.5, 5, 16]} />
          <meshBasicMaterial color={glowCol} transparent opacity={0.8} />
        </mesh>
      )}

      {/* Dynamic Damage Sparks */}
      {battleState.bossState === 'damage' && (
        <Sparkles count={80} scale={3} size={6} speed={3} color="#ffffff" />
      )}
    </group>
  );
};

export const Boss3DArena: React.FC<Boss3DArenaProps> = ({ boss, battleState }) => {
  const hpPercentage = Math.max(0, Math.min(100, (battleState.bossHp / boss.maxHp) * 100));
  const playerHpPercentage = Math.max(0, Math.min(100, (battleState.playerHp / battleState.maxPlayerHp) * 100));

  return (
    <div className="relative w-full h-[320px] sm:h-[400px] rounded-2xl overflow-hidden bg-gradient-to-b from-card via-background to-black border border-border shadow-2xl select-none">
      {/* 3D Canvas */}
      <Canvas camera={{ position: [0, 0, 5], fov: 50 }}>
        <ambientLight intensity={0.6} />
        <directionalLight position={[5, 8, 5]} intensity={1.4} castShadow />
        <pointLight position={[-5, -2, -2]} color={boss.visualTheme.glowColor} intensity={2.0} />

        <Suspense
          fallback={
            <Html center>
              <div className="text-xs font-mono text-muted-foreground animate-pulse">
                3D Arena yuklanmoqda...
              </div>
            </Html>
          }
        >
          <Float speed={2} rotationIntensity={0.2} floatIntensity={0.3}>
            <BossMeshEntity boss={boss} battleState={battleState} />
          </Float>
          <Sparkles
            count={boss.visualTheme.particleCount}
            scale={6}
            size={2}
            speed={0.8}
            color={boss.visualTheme.glowColor}
          />
        </Suspense>

        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 1.7} minPolarAngle={Math.PI / 2.5} />
      </Canvas>

      {/* Floating HUD: Boss Info & HP Bar */}
      <div className="absolute top-3 left-3 right-3 flex flex-col gap-2 pointer-events-none">
        <div className="flex items-center justify-between bg-black/60 backdrop-blur-md px-3.5 py-2.5 rounded-xl border border-white/10 shadow-lg">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-red-500/20 border border-red-500/40 flex items-center justify-center text-red-400 font-bold">
              <Skull className="w-4 h-4" />
            </div>
            <div>
              <div className="text-xs font-bold text-white tracking-wide flex items-center gap-2">
                {boss.name}
                <span className="text-[10px] px-1.5 py-0.5 rounded bg-red-500/30 text-red-300 font-mono">
                  {boss.tier.toUpperCase()} TIER
                </span>
              </div>
              <div className="text-[10px] text-gray-400 font-mono">
                HP: {battleState.bossHp} / {boss.maxHp} ({Math.round(hpPercentage)}%)
              </div>
            </div>
          </div>

          <div className="text-right">
            <span className="text-[11px] font-bold text-amber-400 font-mono">
              +{boss.xpReward} XP
            </span>
          </div>
        </div>

        {/* Boss HP Bar */}
        <div className="w-full h-3 bg-gray-900/80 rounded-full overflow-hidden border border-white/10 p-[1px] shadow-inner">
          <div
            className="h-full rounded-full transition-all duration-500 ease-out bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 shadow-lg"
            style={{ width: `${hpPercentage}%` }}
          />
        </div>
      </div>

      {/* Floating HUD: Player HP / Shield */}
      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between pointer-events-none">
        <div className="flex items-center gap-2.5 bg-black/60 backdrop-blur-md px-3.5 py-2 rounded-xl border border-white/10">
          <Shield className="w-4 h-4 text-cyan-400" />
          <div>
            <div className="text-[10px] text-gray-400 font-mono">Qalqon Holati</div>
            <div className="w-32 sm:w-44 h-2 bg-gray-900 rounded-full overflow-hidden border border-white/10 mt-0.5">
              <div
                className="h-full rounded-full transition-all duration-300 bg-gradient-to-r from-cyan-500 to-blue-500"
                style={{ width: `${playerHpPercentage}%` }}
              />
            </div>
          </div>
          <span className="text-[10px] font-mono font-bold text-cyan-300">
            {battleState.playerHp}/{battleState.maxPlayerHp}
          </span>
        </div>

        {/* State Badge */}
        <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 flex items-center gap-2">
          {battleState.bossState === 'attack' ? (
            <span className="flex items-center gap-1.5 text-xs font-bold text-red-400 animate-pulse">
              <Flame className="w-3.5 h-3.5" /> Hujum Qilmoqda!
            </span>
          ) : battleState.bossState === 'damage' ? (
            <span className="flex items-center gap-1.5 text-xs font-bold text-amber-400 animate-bounce">
              <Zap className="w-3.5 h-3.5" /> Qalqon Buzildi!
            </span>
          ) : battleState.bossState === 'defeated' ? (
            <span className="flex items-center gap-1.5 text-xs font-bold text-emerald-400">
              🏆 Mag'lub Etildi!
            </span>
          ) : (
            <span className="text-xs text-muted-foreground font-mono">
              Jang kutmoqda...
            </span>
          )}
        </div>
      </div>
    </div>
  );
};
