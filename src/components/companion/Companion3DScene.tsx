// ============================================================================
// MYTECH ACADEMY — 3D COMPANION SCENE & ENVIRONMENT
// Three.js Canvas with OrbitControls, Holo Pedestal, Lighting Presets & Error Boundary
// ============================================================================

import React, { Suspense, Component, ErrorInfo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Html } from '@react-three/drei';
import { Anime3DCompanionMesh } from './Anime3DCompanionMesh';
import { CompanionId, EvolutionTier, EmotionState, EnvironmentTheme } from '../../types/companion';
import { COMPANIONS_ROSTER } from '../../data/companionsData';
import { Loader2, AlertTriangle, RefreshCw } from 'lucide-react';

interface Companion3DSceneProps {
  companionId: CompanionId;
  tier: EvolutionTier;
  emotion: EmotionState;
  theme?: EnvironmentTheme;
  autoRotate?: boolean;
  enableControls?: boolean;
  scale?: number;
}

// 3D In-Canvas Loading Fallback
const ThreeCanvasLoader: React.FC<{ glowColor: string }> = ({ glowColor }) => {
  return (
    <Html center>
      <div className="flex flex-col items-center justify-center p-4 rounded-2xl bg-slate-950/80 backdrop-blur-md border border-slate-800 text-center shadow-xl select-none">
        <Loader2 className="w-8 h-8 animate-spin mb-2" style={{ color: glowColor }} />
        <span className="text-xs font-bold text-slate-200">3D Model yuklanmoqda...</span>
        <span className="text-[10px] text-slate-400 font-mono mt-0.5">Three.js Engine</span>
      </div>
    </Html>
  );
};

// WebGL & Canvas Error Boundary
interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

class ThreeErrorBoundary extends Component<{ children: React.ReactNode; glowColor: string }, ErrorBoundaryState> {
  constructor(props: any) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { hasError: true, errorMessage: error.message || '3D WebGL xatoligi' };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.warn('Three.js 3D Scene Error:', error, errorInfo);
  }

  handleRetry = () => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  render() {
    if (this.state.hasError) {
      return (
        <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-slate-950/90 rounded-2xl border border-slate-800 text-center">
          <AlertTriangle className="w-10 h-10 text-amber-400 mb-3" />
          <h4 className="text-sm font-bold text-white mb-1">3D WebGL yuklanishda to'xtaldi</h4>
          <p className="text-xs text-slate-400 max-w-xs mb-4">
            Brauzeringiz apparat tezlatgichi (hardware acceleration) yoki WebGL resurslari vaqtincha band.
          </p>
          <button
            onClick={this.handleRetry}
            className="px-3.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-400 text-xs font-semibold flex items-center gap-2 border border-slate-700 transition"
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

// Holographic Pedestal underneath the companion
const HoloPedestal: React.FC<{ glowColor: string }> = ({ glowColor }) => {
  return (
    <group position={[0, -0.65, 0]}>
      {/* Outer Glow Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.95, 1.05, 48]} />
        <meshBasicMaterial color={glowColor} side={2} transparent opacity={0.8} />
      </mesh>

      {/* Inner Rotating Ring */}
      <mesh rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.7, 0.76, 36]} />
        <meshBasicMaterial color="#ffffff" side={2} transparent opacity={0.5} />
      </mesh>

      {/* Pedestal Base Disc */}
      <mesh position={[0, -0.05, 0]}>
        <cylinderGeometry args={[1.1, 1.2, 0.1, 32]} />
        <meshStandardMaterial
          color="#090d16"
          metalness={0.9}
          roughness={0.2}
        />
      </mesh>

      {/* Cyberpunk Grid lines on floor */}
      <gridHelper args={[4, 16, glowColor, '#1e293b']} position={[0, -0.1, 0]} />
    </group>
  );
};

export const Companion3DScene: React.FC<Companion3DSceneProps> = ({
  companionId,
  tier,
  emotion,
  theme = 'cyberpunk',
  autoRotate = false,
  enableControls = true,
  scale = 1.0
}) => {
  const profile = COMPANIONS_ROSTER[companionId] || COMPANIONS_ROSTER.shadow_ninja;
  const glow = profile.colors.glow;

  // Environment lighting colors based on theme
  const getLighting = () => {
    switch (theme) {
      case 'cyberpunk':
        return {
          ambient: '#090e17',
          mainLight: '#00f0ff',
          rimLight: '#ff0055',
          intensity: 1.8
        };
      case 'dojo':
        return {
          ambient: '#1c1917',
          mainLight: '#f59e0b',
          rimLight: '#a855f7',
          intensity: 1.5
        };
      case 'deep_space':
        return {
          ambient: '#030712',
          mainLight: '#38bdf8',
          rimLight: '#818cf8',
          intensity: 1.6
        };
      case 'arcane':
        return {
          ambient: '#18070d',
          mainLight: '#f43f5e',
          rimLight: '#c084fc',
          intensity: 2.0
        };
      case 'clean_studio':
      default:
        return {
          ambient: '#1e293b',
          mainLight: '#ffffff',
          rimLight: '#94a3b8',
          intensity: 1.4
        };
    }
  };

  const lights = getLighting();

  return (
    <ThreeErrorBoundary glowColor={glow}>
      <div className="w-full h-full relative select-none">
        <Canvas
          className="w-full h-full"
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        >
          <PerspectiveCamera makeDefault position={[0, 0.4, 3.2]} fov={45} />

          {/* Ambient base */}
          <ambientLight color={lights.ambient} intensity={lights.intensity} />

          {/* Key Light */}
          <directionalLight
            position={[3, 5, 4]}
            color={lights.mainLight}
            intensity={2.2}
            castShadow={false}
          />

          {/* Rim Back Light */}
          <directionalLight
            position={[-3, 3, -4]}
            color={lights.rimLight}
            intensity={2.5}
          />

          {/* Fill Point Light at Feet */}
          <pointLight position={[0, -0.4, 1.2]} color={glow} intensity={1.5} distance={3} />

          <Suspense fallback={<ThreeCanvasLoader glowColor={glow} />}>
            <HoloPedestal glowColor={glow} />
            <Anime3DCompanionMesh
              companionId={companionId}
              tier={tier}
              emotion={emotion}
              scale={scale}
            />
          </Suspense>

          {enableControls && (
            <OrbitControls
              enablePan={false}
              enableZoom={true}
              minDistance={2.0}
              maxDistance={5.0}
              minPolarAngle={Math.PI / 4}
              maxPolarAngle={Math.PI / 1.8}
              autoRotate={autoRotate}
              autoRotateSpeed={1.5}
            />
          )}
        </Canvas>
      </div>
    </ThreeErrorBoundary>
  );
};
