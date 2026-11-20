// ==========================================
// MYTECH ACADEMY — 3D PERSONAL ROOM THREE.JS SCENE
// Optimized 60 FPS Procedural Tech Dev Room
// ==========================================

import React, { useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { UserRoomConfig } from '../../types/rpg';

interface ThreeDPersonalRoomProps {
  config: UserRoomConfig;
  autoRotate?: boolean;
}

// 1. Room Architecture: Walls, Floor, Baseboards
const RoomShell: React.FC<{ wallColor: string; floorColor: string; neonColor: string }> = ({
  wallColor,
  floorColor,
  neonColor
}) => {
  return (
    <group position={[0, 0, 0]}>
      {/* Floor */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]} receiveShadow>
        <planeGeometry args={[4.4, 4.4]} />
        <meshStandardMaterial color={floorColor} roughness={0.4} metalness={0.2} />
      </mesh>

      {/* Floor Base Grid */}
      <gridHelper args={[4.4, 16, neonColor, '#1e293b']} position={[0, 0.005, 0]} />

      {/* Back Wall */}
      <mesh position={[0, 1.5, -2.2]} receiveShadow>
        <planeGeometry args={[4.4, 3]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} />
      </mesh>

      {/* Left Wall */}
      <mesh position={[-2.2, 1.5, 0]} rotation={[0, Math.PI / 2, 0]} receiveShadow>
        <planeGeometry args={[4.4, 3]} />
        <meshStandardMaterial color={wallColor} roughness={0.8} />
      </mesh>

      {/* Baseboard Corner Accent Strip */}
      <mesh position={[0, 0.03, -2.18]}>
        <boxGeometry args={[4.4, 0.06, 0.04]} />
        <meshStandardMaterial color={neonColor} emissive={neonColor} emissiveIntensity={0.6} />
      </mesh>
      <mesh position={[-2.18, 0.03, 0]} rotation={[0, Math.PI / 2, 0]}>
        <boxGeometry args={[4.4, 0.06, 0.04]} />
        <meshStandardMaterial color={neonColor} emissive={neonColor} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
};

// 2. Procedural Desk
const ProceduralDesk: React.FC<{ color: string; neonColor: string }> = ({ color, neonColor }) => {
  return (
    <group position={[0, 0, -0.4]}>
      {/* Tabletop */}
      <mesh position={[0, 0.72, 0]} castShadow>
        <boxGeometry args={[1.8, 0.05, 0.85]} />
        <meshStandardMaterial color={color} metalness={0.4} roughness={0.3} />
      </mesh>

      {/* RGB Underglow Strip */}
      <mesh position={[0, 0.69, 0]}>
        <boxGeometry args={[1.76, 0.015, 0.81]} />
        <meshStandardMaterial color={neonColor} emissive={neonColor} emissiveIntensity={2.5} />
      </mesh>

      {/* 4 Metal Legs */}
      {[
        [-0.82, -0.36],
        [0.82, -0.36],
        [-0.82, 0.36],
        [0.82, 0.36]
      ].map(([x, z], i) => (
        <mesh key={i} position={[x, 0.36, z]} castShadow>
          <cylinderGeometry args={[0.025, 0.025, 0.72, 12]} />
          <meshStandardMaterial color="#0f172a" metalness={0.9} roughness={0.1} />
        </mesh>
      ))}
    </group>
  );
};

// 3. Procedural Gaming/Office Chair
const ProceduralChair: React.FC<{ color: string; position: [number, number, number] }> = ({
  color,
  position
}) => {
  return (
    <group position={position}>
      {/* Seat Cushion */}
      <mesh position={[0, 0.46, 0]} castShadow>
        <boxGeometry args={[0.52, 0.08, 0.52]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>

      {/* Backrest */}
      <mesh position={[0, 0.82, 0.22]} rotation={[-0.1, 0, 0]} castShadow>
        <boxGeometry args={[0.48, 0.68, 0.08]} />
        <meshStandardMaterial color={color} roughness={0.4} />
      </mesh>

      {/* Headrest Pillow */}
      <mesh position={[0, 1.15, 0.25]}>
        <boxGeometry args={[0.28, 0.12, 0.08]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>

      {/* Armrests */}
      {[-0.28, 0.28].map((x, i) => (
        <group key={i} position={[x, 0.58, 0]}>
          <mesh position={[0, -0.06, 0]}>
            <cylinderGeometry args={[0.02, 0.02, 0.16, 8]} />
            <meshStandardMaterial color="#334155" metalness={0.8} />
          </mesh>
          <mesh position={[0, 0.02, 0]}>
            <boxGeometry args={[0.06, 0.03, 0.28]} />
            <meshStandardMaterial color="#0f172a" />
          </mesh>
        </group>
      ))}

      {/* Center Column & Base */}
      <mesh position={[0, 0.23, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.38, 12]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} />
      </mesh>

      {/* Star 5-Wheels Base */}
      <mesh position={[0, 0.05, 0]}>
        <cylinderGeometry args={[0.3, 0.3, 0.03, 5]} />
        <meshStandardMaterial color="#334155" metalness={0.8} />
      </mesh>
    </group>
  );
};

// 4. Procedural Monitors
const ProceduralMonitors: React.FC<{
  isDual?: boolean;
  neonColor: string;
}> = ({ isDual = false, neonColor }) => {
  return (
    <group position={[0, 0.75, -0.45]}>
      {/* Stand Base */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[0.32, 0.015, 0.2]} />
        <meshStandardMaterial color="#0f172a" metalness={0.9} />
      </mesh>
      {/* Vertical Arm */}
      <mesh position={[0, 0.22, -0.05]}>
        <cylinderGeometry args={[0.025, 0.025, 0.42, 8]} />
        <meshStandardMaterial color="#1e293b" metalness={0.9} />
      </mesh>

      {/* Main Ultra-wide Screen */}
      <group position={[0, 0.32, 0]}>
        <mesh>
          <boxGeometry args={[1.0, 0.48, 0.03]} />
          <meshStandardMaterial color="#020617" />
        </mesh>
        {/* Illuminated Code Display */}
        <mesh position={[0, 0, 0.018]}>
          <planeGeometry args={[0.96, 0.44]} />
          <meshStandardMaterial
            color={neonColor}
            emissive={neonColor}
            emissiveIntensity={1.8}
            roughness={0.1}
          />
        </mesh>
      </group>

      {/* Secondary Vertical Screen if Dual */}
      {isDual && (
        <group position={[0.7, 0.38, -0.05]} rotation={[0, -0.35, 0]}>
          <mesh>
            <boxGeometry args={[0.35, 0.65, 0.03]} />
            <meshStandardMaterial color="#020617" />
          </mesh>
          <mesh position={[0, 0, 0.018]}>
            <planeGeometry args={[0.32, 0.61]} />
            <meshStandardMaterial
              color="#00f0ff"
              emissive="#00f0ff"
              emissiveIntensity={1.4}
            />
          </mesh>
        </group>
      )}
    </group>
  );
};

// 5. Procedural Bookshelf
const ProceduralBookshelf: React.FC<{ color: string }> = ({ color }) => {
  return (
    <group position={[-1.7, 0, 0]}>
      {/* Frame Outer */}
      <mesh position={[0, 0.9, 0]}>
        <boxGeometry args={[0.45, 1.8, 0.7]} />
        <meshStandardMaterial color={color} roughness={0.6} />
      </mesh>

      {/* Shelves & Books */}
      {[-0.4, 0, 0.4].map((y, i) => (
        <group key={i} position={[0, 0.9 + y, 0]}>
          {/* Books row */}
          {[-0.15, -0.05, 0.05, 0.15].map((z, j) => (
            <mesh key={j} position={[0, 0.12, z]} rotation={[0, 0, j === 2 ? 0.15 : 0]}>
              <boxGeometry args={[0.26, 0.22, 0.06]} />
              <meshStandardMaterial
                color={['#ef4444', '#3b82f6', '#10b981', '#f59e0b'][j % 4]}
              />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  );
};

// 6. Wall Poster
const ProceduralPoster: React.FC<{ position: [number, number, number]; color: string }> = ({
  position,
  color
}) => {
  return (
    <group position={position}>
      {/* Frame */}
      <mesh>
        <boxGeometry args={[0.9, 1.2, 0.02]} />
        <meshStandardMaterial color="#020617" />
      </mesh>
      {/* Graphic Art Plane */}
      <mesh position={[0, 0, 0.012]}>
        <planeGeometry args={[0.84, 1.14]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={1.2}
          roughness={0.2}
        />
      </mesh>
    </group>
  );
};

// 7. Desk Lamp
const ProceduralDeskLamp: React.FC<{ position: [number, number, number]; lightColor: string }> = ({
  position,
  lightColor
}) => {
  return (
    <group position={position}>
      {/* Base */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.07, 0.07, 0.02, 16]} />
        <meshStandardMaterial color="#334155" />
      </mesh>
      {/* Angled Pole */}
      <mesh position={[0, 0.14, -0.02]} rotation={[0.3, 0, 0]}>
        <cylinderGeometry args={[0.015, 0.015, 0.28, 8]} />
        <meshStandardMaterial color="#0f172a" />
      </mesh>
      {/* Lamp Head */}
      <mesh position={[0, 0.28, 0.06]} rotation={[Math.PI * 0.7, 0, 0]}>
        <coneGeometry args={[0.07, 0.12, 16]} />
        <meshStandardMaterial color="#1e293b" />
      </mesh>
      {/* Light Bulb Spot */}
      <pointLight position={[0, 0.25, 0.06]} color={lightColor} intensity={2.0} distance={1.8} />
    </group>
  );
};

// 8. Rug / Carpet
const ProceduralRug: React.FC<{ color: string }> = ({ color }) => {
  return (
    <mesh position={[0, 0.01, 0.5]} rotation={[-Math.PI / 2, 0, 0]}>
      <planeGeometry args={[1.6, 1.6]} />
      <meshStandardMaterial color={color} roughness={0.9} />
    </mesh>
  );
};

// 9. Plant (Bonsai / Indoor)
const ProceduralPlant: React.FC<{ position: [number, number, number] }> = ({ position }) => {
  return (
    <group position={position}>
      {/* Pot */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[0.06, 0.04, 0.08, 12]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.3} />
      </mesh>
      {/* Foliage */}
      <mesh position={[0, 0.14, 0]}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshStandardMaterial color="#16a34a" roughness={0.6} />
      </mesh>
    </group>
  );
};

export const ThreeDPersonalRoom: React.FC<ThreeDPersonalRoomProps> = ({
  config,
  autoRotate = false
}) => {
  const items = config.placedItems;

  return (
    <div className="w-full h-full relative select-none">
      <Canvas
        className="w-full h-full"
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      >
        <PerspectiveCamera makeDefault position={[3.2, 2.8, 3.8]} fov={42} />

        {/* Lighting Setup */}
        <ambientLight color="#1e293b" intensity={1.2} />
        
        {/* Main Ceiling Light */}
        <directionalLight
          position={[2, 4, 2]}
          color="#ffffff"
          intensity={1.8}
          castShadow
        />

        {/* Ambient Neon Glow */}
        <pointLight
          position={[0, 1.8, -1.0]}
          color={config.ambientLightColor}
          intensity={2.2}
          distance={4}
        />

        <Suspense fallback={null}>
          {/* Room Shell (Floor & Walls) */}
          <RoomShell
            wallColor={config.wallColor}
            floorColor={config.floorColor}
            neonColor={config.ambientLightColor}
          />

          {/* Rug */}
          {items.rug_cyber_hex?.active && (
            <ProceduralRug color={items.rug_cyber_hex.color || '#1e293b'} />
          )}

          {/* Desk */}
          {items.desk_starter?.active && (
            <ProceduralDesk
              color={items.desk_starter.color || '#334155'}
              neonColor={config.ambientLightColor}
            />
          )}

          {/* Chair */}
          {items.chair_ergo?.active && (
            <ProceduralChair
              color={items.chair_ergo.color || '#1e293b'}
              position={items.chair_ergo.position || [0, 0, 0.35]}
            />
          )}

          {/* Monitor */}
          {items.mon_single_curved?.active && (
            <ProceduralMonitors
              isDual={!!items.mon_dual_pro?.active}
              neonColor={items.mon_single_curved.color || config.ambientLightColor}
            />
          )}

          {/* Desk Lamp */}
          {items.light_desk_lamp?.active && (
            <ProceduralDeskLamp
              position={items.light_desk_lamp.position || [-0.6, 0.72, -0.45]}
              lightColor={items.light_desk_lamp.color || '#fef08a'}
            />
          )}

          {/* Bookshelf */}
          {items.shelf_books?.active && (
            <ProceduralBookshelf color={items.shelf_books.color || '#78350f'} />
          )}

          {/* Wall Poster */}
          {items.art_matrix_code?.active && (
            <ProceduralPoster
              position={items.art_matrix_code.position || [0, 1.5, -2.18]}
              color={items.art_matrix_code.color || '#00ff66'}
            />
          )}

          {/* Plant */}
          {items.plant_bonsai?.active && (
            <ProceduralPlant position={items.plant_bonsai.position || [0.65, 0.72, -0.4]} />
          )}

          {/* Ambient Sparkles */}
          <Sparkles count={25} scale={4} size={1.8} speed={0.4} color={config.ambientLightColor} />
        </Suspense>

        <OrbitControls
          enablePan={false}
          enableZoom={true}
          minDistance={2.5}
          maxDistance={6.0}
          minPolarAngle={Math.PI / 6}
          maxPolarAngle={Math.PI / 2.1}
          autoRotate={autoRotate}
          autoRotateSpeed={0.8}
        />
      </Canvas>
    </div>
  );
};
