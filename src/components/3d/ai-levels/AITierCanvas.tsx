// ============================================================================
// MYTECH ACADEMY — AI TIER 3D INTERACTIVE CANVAS & STAGE
// Professional Three.js / React Three Fiber Studio Stage with PBR Lighting,
// Soft Shadows, Environment Fill, Cyber Pedestal & Smooth Orbit Controls.
// ============================================================================

import React, { Suspense, Component, ErrorInfo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html } from '@react-three/drei';
import { Loader2, AlertTriangle, RefreshCw } from 'lucide-react';
import * as THREE from 'three';
import { AITierLevel, AICharacterState } from '../../../types/aiTier';
import { AI_TIERS_ROSTER } from '../../../data/aiTierData';

// 5 Unique 3D Character Models
import { BasicAI3DCharacter } from './BasicAI3DCharacter';
import { StandardAI3DCharacter } from './StandardAI3DCharacter';
import { AdvancedAI3DCharacter } from './AdvancedAI3DCharacter';
import { ExpertAI3DCharacter } from './ExpertAI3DCharacter';
import { PremiumAI3DCharacter } from './PremiumAI3DCharacter';

interface AITierCanvasProps {
  tier: AITierLevel;
  state?: AICharacterState;
  autoRotate?: boolean;
  enableControls?: boolean;
  scale?: number;
  heightClassName?: string;
  showPedestal?: boolean;
  dpr?: number | [number, number];
}

// In-Canvas Three.js Loading Fallback
const ThreeCanvasLoader: React.FC<{ glowColor: string }> = ({ glowColor }) => (
  <Html center>
    <div className="flex flex-col items-center justify-center p-3.5 rounded-2xl bg-slate-950/85 backdrop-blur-md border border-slate-800 text-center shadow-2xl select-none min-w-[160px]">
      <Loader2 className="w-7 h-7 animate-spin mb-2" style={{ color: glowColor }} />
      <span className="text-xs font-bold text-slate-200">3D Personaj yuklanmoqda...</span>
      <span className="text-[10px] text-slate-400 font-mono mt-0.5">WebGL PBR Three.js</span>
    </div>
  </Html>
);

// WebGL Error Boundary
interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class ThreeErrorBoundary extends Component<{ children: React.ReactNode }, ErrorBoundaryState> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error.message || '3D WebGL xatoligi' };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('Three.js AITierCanvas Error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-950/90 rounded-2xl border border-slate-800 text-center">
          <AlertTriangle className="w-9 h-9 text-amber-400 mb-2" />
          <h4 className="text-xs font-bold text-white mb-1">3D WebGL yuklanishda to'xtaldi</h4>
          <p className="text-[11px] text-slate-400 max-w-xs mb-3">
            Brauzeringiz WebGL resurslari yoki apparat tezlatgichi vaqtincha band.
          </p>
          <button
            onClick={this.handleRetry}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-semibold flex items-center gap-1.5 border border-slate-700 transition"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Qayta yuklash</span>
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

// Holographic Cyber Pedestal with Animated Rings
const HoloPedestal: React.FC<{ glowColor: string; accentColor: string }> = ({
  glowColor,
  accentColor
}) => {
  const outerRingRef = useRef<THREE.Mesh>(null);
  const middleRingRef = useRef<THREE.Mesh>(null);

  useFrame((_, delta) => {
    if (outerRingRef.current) outerRingRef.current.rotation.z += delta * 0.4;
    if (middleRingRef.current) middleRingRef.current.rotation.z -= delta * 0.6;
  });

  return (
    <group position={[0, -0.92, 0]}>
      {/* Outer Cyan/Tier Glow Ring */}
      <mesh ref={outerRingRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.05, 1.15, 48]} />
        <meshBasicMaterial color={glowColor} side={THREE.DoubleSide} transparent opacity={0.8} />
      </mesh>

      {/* Middle Rotating Segmented Ring */}
      <mesh ref={middleRingRef} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.78, 0.86, 36]} />
        <meshBasicMaterial color={accentColor} side={THREE.DoubleSide} transparent opacity={0.7} />
      </mesh>

      {/* Titanium Pedestal Base Disc */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[0.85, 0.92, 0.08, 36]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Inner Pedestal Glowing Core Ring */}
      <mesh position={[0, 0.005, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.68, 32]} />
        <meshStandardMaterial
          color="#020617"
          roughness={0.4}
          metalness={0.8}
        />
      </mesh>

      {/* Ground Soft Contact Shadow Projection */}
      <mesh position={[0, -0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[3.0, 3.0]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.5} />
      </mesh>
    </group>
  );
};

export const AITierCanvas: React.FC<AITierCanvasProps> = ({
  tier,
  state = 'idle',
  autoRotate = true,
  enableControls = true,
  scale = 1.0,
  heightClassName = 'h-[380px]',
  showPedestal = true,
  dpr = [1, 1.5]
}) => {
  const definition = AI_TIERS_ROSTER[tier] || AI_TIERS_ROSTER.Basic;
  const visual = definition.visual;

  // Render the distinct 3D Character corresponding to the tier
  const renderCharacter = () => {
    switch (tier) {
      case 'Basic':
        return <BasicAI3DCharacter state={state} scale={scale} />;
      case 'Standard':
        return <StandardAI3DCharacter state={state} scale={scale} />;
      case 'Advanced':
        return <AdvancedAI3DCharacter state={state} scale={scale} />;
      case 'Expert':
        return <ExpertAI3DCharacter state={state} scale={scale} />;
      case 'Premium':
        return <PremiumAI3DCharacter state={state} scale={scale} />;
      default:
        return <BasicAI3DCharacter state={state} scale={scale} />;
    }
  };

  return (
    <div className={`relative w-full ${heightClassName} select-none overflow-hidden rounded-2xl`}>
      <ThreeErrorBoundary>
        <Canvas
          shadows
          dpr={dpr}
          gl={{
            antialias: true,
            alpha: true,
            powerPreference: 'high-performance'
          }}
          className="w-full h-full"
        >
          <PerspectiveCamera makeDefault position={[0, 0.35, 3.2]} fov={45} />

          {/* ============================================================== */}
          {/* PROFESSIONAL THREE-POINT STUDIO LIGHTING RIG                   */}
          {/* ============================================================== */}
          {/* 1. Ambient Soft Fill Light */}
          <ambientLight intensity={0.9} color="#ffffff" />
          
          {/* 2. Key Directional Light (Pure White with Crisp Soft Shadows) */}
          <directionalLight
            position={[3.5, 5.0, 4.0]}
            intensity={2.0}
            color="#ffffff"
            castShadow
            shadow-mapSize={[1024, 1024]}
            shadow-bias={-0.0001}
          />

          {/* 3. Secondary Warm/Accent Fill Light */}
          <directionalLight
            position={[-3.5, 2.5, 3.0]}
            intensity={1.2}
            color={visual.accentColor}
          />

          {/* 4. High-Intensity Rear Silhouette Rim Light */}
          <directionalLight
            position={[0, -1.5, -4.0]}
            intensity={2.4}
            color={visual.primaryColor}
          />

          {/* 5. Underbelly Upward Bounce Light (Prevents pitch-black under parts) */}
          <pointLight
            position={[0, -0.6, 0.8]}
            intensity={1.2}
            color="#ffffff"
            distance={4.5}
          />

          {/* 6. Character Chest / Core Center Aura Light */}
          <pointLight
            position={[0, 0.15, 0.5]}
            intensity={2.0}
            color={visual.primaryColor}
            distance={3.8}
          />

          <Suspense fallback={<ThreeCanvasLoader glowColor={visual.primaryColor} />}>
            {/* The 3D Character */}
            {renderCharacter()}

            {/* Holographic Pedestal */}
            {showPedestal && (
              <HoloPedestal
                glowColor={visual.primaryColor}
                accentColor={visual.accentColor}
              />
            )}
          </Suspense>

          {/* Camera Orbit Controls with Smooth Momentum Damping */}
          <OrbitControls
            enabled={enableControls}
            autoRotate={autoRotate}
            autoRotateSpeed={0.9}
            enableDamping={true}
            dampingFactor={0.06}
            enablePan={false}
            enableZoom={true}
            minDistance={1.6}
            maxDistance={5.2}
            maxPolarAngle={Math.PI / 2 + 0.12}
            minPolarAngle={Math.PI / 6}
          />
        </Canvas>
      </ThreeErrorBoundary>
    </div>
  );
};
