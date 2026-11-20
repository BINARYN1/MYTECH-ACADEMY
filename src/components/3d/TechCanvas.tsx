import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Float } from '@react-three/drei';
import { useTheme } from '../../context/ThemeContext';

interface TechCanvasProps {
  children: React.ReactNode;
  enableOrbit?: boolean;
  cameraPosition?: [number, number, number];
  fov?: number;
  className?: string;
  autoRotate?: boolean;
}

const LoadingSpinner = () => (
  <div className="absolute inset-0 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm z-10">
    <div className="flex flex-col items-center gap-3">
      <div className="w-10 h-10 border-2 border-cyan-500 border-t-transparent rounded-full animate-spin" />
      <span className="text-xs font-mono text-cyan-400">WebGL 3D yuklanmoqda...</span>
    </div>
  </div>
);

export const TechCanvas: React.FC<TechCanvasProps> = ({
  children,
  enableOrbit = true,
  cameraPosition = [0, 0, 5],
  fov = 50,
  className = 'w-full h-full min-h-[300px]',
  autoRotate = false
}) => {
  const { performanceMode } = useTheme();
  const dpr: [number, number] = performanceMode === 'eco' ? [1, 1] : [1, 2];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Suspense fallback={<LoadingSpinner />}>
        <Canvas
          dpr={dpr}
          camera={{ position: cameraPosition, fov }}
          gl={{
            antialias: performanceMode !== 'eco',
            powerPreference: performanceMode === 'eco' ? 'low-power' : 'high-performance',
            alpha: true
          }}
          className="cursor-grab active:cursor-grabbing"
        >
          <ambientLight intensity={0.7} />
          <directionalLight position={[10, 10, 5]} intensity={1.2} />
          <pointLight position={[-10, -10, -10]} intensity={0.5} color="#00f0ff" />
          <pointLight position={[0, 5, 0]} intensity={0.8} color="#8b5cf6" />

          {children}

          {enableOrbit && (
            <OrbitControls
              enableZoom={true}
              enablePan={false}
              autoRotate={autoRotate}
              autoRotateSpeed={1.0}
              maxDistance={12}
              minDistance={2}
            />
          )}
        </Canvas>
      </Suspense>

      <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded text-[10px] font-mono bg-slate-900/80 text-slate-400 border border-slate-800 pointer-events-none select-none">
        Three.js / WebGL • {performanceMode === 'eco' ? 'Eco FPS' : 'HD 60FPS'}
      </div>
    </div>
  );
};
