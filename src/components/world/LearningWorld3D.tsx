import React, { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Text } from '@react-three/drei';
import * as THREE from 'three';

export interface WorldAreaInfo {
  id: 'code-city' | 'robotics-island' | 'ai-center' | 'creator-island';
  title: string;
  tagline: string;
  category: string;
  status: 'unlocked' | 'locked' | 'preview';
  progressPercent: number;
  unlockedLevel: number;
  accentColor: string;
  description: string;
  topics: string[];
  route: string;
}

export const WORLD_AREAS: Record<string, WorldAreaInfo> = {
  'code-city': {
    id: 'code-city',
    title: 'Code City',
    tagline: 'Veb va Dasturlash Megapolisi',
    category: 'Frontend & Web Development',
    status: 'unlocked',
    progressPercent: 35,
    unlockedLevel: 1,
    accentColor: '#8AB4FF',
    description: 'HTML5, CSS3, JavaScript va React arxitekturasi bilan qurilgan kiber-shahar. Virtual terminallarni qayta tiklang va shahar energiyasini oshiring.',
    topics: ['HTML5 Semantika', 'CSS Grid & Flexbox', 'JavaScript DOM', 'React Komponentlar'],
    route: '/world/code-city'
  },
  'robotics-island': {
    id: 'robotics-island',
    title: 'Robotics Island',
    tagline: 'Mexatronika va Robototexnika Oroldoshi',
    category: 'Hardware & Embedded Systems',
    status: 'unlocked',
    progressPercent: 20,
    unlockedLevel: 1,
    accentColor: '#C7F36B',
    description: 'Mikrokontrollerlar, sensorlar, motor drayverlar va avtonom robotlar laboratoriyasi. Virtual robotlarni yig\'ing va sinovdan o\'tkazing.',
    topics: ['Arduino & C++', 'L298N Motorlar', 'HC-SR04 Datchigi', '4-DOF Manipulyator'],
    route: '/robotics'
  },
  'ai-center': {
    id: 'ai-center',
    title: 'AI Research Center',
    tagline: 'Neyron Tarmoqlar Ilmiy Markazi',
    category: 'Artificial Intelligence & ML',
    status: 'preview',
    progressPercent: 0,
    unlockedLevel: 3,
    accentColor: '#B9A2FF',
    description: 'Sun\'iy intellekt, katta tilli modellar (LLM) va neyron tarmoqlar o\'rganiladigan ilmiy baza. 3-darajada to\'liq ochiladi.',
    topics: ['Machine Learning', 'Computer Vision', 'NLP Modellar', 'RAG Tizimlari'],
    route: '/mentor'
  },
  'creator-island': {
    id: 'creator-island',
    title: 'Creator Island',
    tagline: 'Kreativ Texnologiya va 3D Studiya',
    category: 'Creative Tech & 3D Design',
    status: 'unlocked',
    progressPercent: 45,
    unlockedLevel: 1,
    accentColor: '#F59E0B',
    description: 'WebGL 3D dizayn, erkin VS Code muharriri va interaktiv loyihalar yaratish maydoni.',
    topics: ['Monaco Studio', 'WebGL 3D Showroom', 'Loyiha Laboratoriyasi', 'Portfolio'],
    route: '/playground'
  }
};

interface WorldSceneProps {
  onSelectArea: (area: WorldAreaInfo) => void;
  selectedAreaId?: string | null;
}

// 1. Code City 3D Island Model
const CodeCityIsland: React.FC<{
  hovered: boolean;
  selected: boolean;
  onClick: () => void;
  onPointerOver: () => void;
  onPointerOut: () => void;
}> = ({ hovered, selected, onClick, onPointerOver, onPointerOut }) => {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 1.2) * 0.1;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[-3.3, 0, 0.8]}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      scale={hovered ? 1.08 : selected ? 1.05 : 1}
    >
      {/* Island Pedestal Base */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[1.5, 1.8, 0.5, 6]} />
        <meshStandardMaterial color="#111A29" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Cyber Grid Base Top */}
      <mesh position={[0, -0.34, 0]}>
        <cylinderGeometry args={[1.45, 1.45, 0.05, 6]} />
        <meshStandardMaterial color="#151E2C" roughness={0.4} />
      </mesh>

      {/* Skyscraper 1 (HTML Tower) */}
      <mesh position={[-0.4, 0.35, -0.3]}>
        <boxGeometry args={[0.35, 1.3, 0.35]} />
        <meshStandardMaterial color="#8AB4FF" metalness={0.8} roughness={0.2} />
      </mesh>

      {/* Skyscraper 2 (CSS Spire) */}
      <mesh position={[0.4, 0.55, -0.2]}>
        <boxGeometry args={[0.3, 1.7, 0.3]} />
        <meshStandardMaterial color="#253148" metalness={0.9} roughness={0.2} />
      </mesh>

      {/* Central Terminal Matrix Building */}
      <mesh position={[0.05, 0.2, 0.3]}>
        <boxGeometry args={[0.5, 0.9, 0.5]} />
        <meshStandardMaterial color="#151E2C" roughness={0.3} />
      </mesh>

      {/* Glowing Beacon Antenna */}
      <mesh position={[0.4, 1.45, -0.2]}>
        <cylinderGeometry args={[0.02, 0.04, 0.6, 8]} />
        <meshStandardMaterial color="#8AB4FF" />
      </mesh>

      {/* Hover Light Ring */}
      {hovered && (
        <mesh position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.55, 1.65, 32]} />
          <meshBasicMaterial color="#8AB4FF" side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Island Label */}
      <Text
        position={[0, -1.05, 0]}
        fontSize={0.22}
        color="#F3F6FC"
        anchorX="center"
        anchorY="middle"
      >
        CODE CITY
      </Text>
    </group>
  );
};

// 2. Robotics Island 3D Model
const RoboticsIsland: React.FC<{
  hovered: boolean;
  selected: boolean;
  onClick: () => void;
  onPointerOver: () => void;
  onPointerOut: () => void;
}> = ({ hovered, selected, onClick, onPointerOver, onPointerOut }) => {
  const groupRef = useRef<THREE.Group>(null);
  const radarRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.position.y = Math.cos(state.clock.elapsedTime * 1.1) * 0.1;
    }
    if (radarRef.current) {
      radarRef.current.rotation.y = state.clock.elapsedTime * 2.5;
    }
  });

  return (
    <group
      ref={groupRef}
      position={[3.3, 0, 0.8]}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      scale={hovered ? 1.08 : selected ? 1.05 : 1}
    >
      {/* Pedestal */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[1.6, 1.8, 0.5, 8]} />
        <meshStandardMaterial color="#111A29" metalness={0.8} roughness={0.3} />
      </mesh>

      {/* Industrial Turntable */}
      <mesh position={[0, -0.32, 0]}>
        <cylinderGeometry args={[1.4, 1.4, 0.08, 8]} />
        <meshStandardMaterial color="#253148" roughness={0.5} />
      </mesh>

      {/* Robotic Arm Base Column */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.3, 0.4, 0.7, 16]} />
        <meshStandardMaterial color="#C7F36B" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Arm Joint 1 */}
      <mesh position={[0.2, 0.55, 0]} rotation={[0, 0, -Math.PI / 4]}>
        <boxGeometry args={[0.15, 0.8, 0.15]} />
        <meshStandardMaterial color="#151E2C" />
      </mesh>

      {/* Ultrasonic Sonar Radar Dome */}
      <mesh ref={radarRef} position={[-0.4, 0.25, -0.4]}>
        <cylinderGeometry args={[0.2, 0.2, 0.15, 12]} />
        <meshStandardMaterial color="#C7F36B" />
      </mesh>

      {/* Hover Ring */}
      {hovered && (
        <mesh position={[0, -0.3, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.65, 1.75, 32]} />
          <meshBasicMaterial color="#C7F36B" side={THREE.DoubleSide} />
        </mesh>
      )}

      {/* Label */}
      <Text
        position={[0, -1.05, 0]}
        fontSize={0.22}
        color="#F3F6FC"
        anchorX="center"
        anchorY="middle"
      >
        ROBOTICS ISLAND
      </Text>
    </group>
  );
};

// 3. AI Research Center Model (Polyhedral Core)
const AICenterIsland: React.FC<{
  hovered: boolean;
  selected: boolean;
  onClick: () => void;
  onPointerOver: () => void;
  onPointerOut: () => void;
}> = ({ hovered, selected, onClick, onPointerOver, onPointerOut }) => {
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (coreRef.current) {
      coreRef.current.rotation.x = state.clock.elapsedTime * 0.4;
      coreRef.current.rotation.y = state.clock.elapsedTime * 0.6;
    }
  });

  return (
    <group
      position={[-2.2, 1.2, -2.8]}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      scale={hovered ? 1.08 : 1}
    >
      {/* Floating Floating Island Base */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[1.3, 1.5, 0.4, 6]} />
        <meshStandardMaterial color="#111A29" roughness={0.4} />
      </mesh>

      {/* Polyhedral Rotating Neural Core */}
      <mesh ref={coreRef} position={[0, 0.5, 0]}>
        <icosahedronGeometry args={[0.55, 1]} />
        <meshStandardMaterial color="#B9A2FF" wireframe={true} />
      </mesh>

      <Text
        position={[0, -0.9, 0]}
        fontSize={0.2}
        color="#9AA8BD"
        anchorX="center"
        anchorY="middle"
      >
        AI RESEARCH (LVL 3)
      </Text>
    </group>
  );
};

// 4. Creator Island (Studio Monolith)
const CreatorIsland: React.FC<{
  hovered: boolean;
  selected: boolean;
  onClick: () => void;
  onPointerOver: () => void;
  onPointerOut: () => void;
}> = ({ hovered, selected, onClick, onPointerOver, onPointerOut }) => {
  const prismRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (prismRef.current) {
      prismRef.current.rotation.y = state.clock.elapsedTime * 0.8;
    }
  });

  return (
    <group
      position={[2.2, 1.2, -2.8]}
      onClick={onClick}
      onPointerOver={onPointerOver}
      onPointerOut={onPointerOut}
      scale={hovered ? 1.08 : 1}
    >
      {/* Island Base */}
      <mesh position={[0, -0.5, 0]}>
        <cylinderGeometry args={[1.3, 1.5, 0.4, 8]} />
        <meshStandardMaterial color="#111A29" roughness={0.4} />
      </mesh>

      {/* Floating Monolith Prism */}
      <mesh ref={prismRef} position={[0, 0.5, 0]}>
        <octahedronGeometry args={[0.5, 0]} />
        <meshStandardMaterial color="#F59E0B" metalness={0.8} roughness={0.2} />
      </mesh>

      <Text
        position={[0, -0.9, 0]}
        fontSize={0.2}
        color="#F3F6FC"
        anchorX="center"
        anchorY="middle"
      >
        CREATOR ISLAND
      </Text>
    </group>
  );
};

// Main 3D World Scene
export const LearningWorld3D: React.FC<WorldSceneProps> = ({ onSelectArea, selectedAreaId }) => {
  const [hoveredArea, setHoveredArea] = useState<string | null>(null);

  return (
    <group position={[0, 0, 0]}>
      {/* Central Ambient Grid Lines */}
      <gridHelper args={[16, 16, '#253148', '#151E2C']} position={[0, -1.2, 0]} />

      {/* 1. Code City Island */}
      <CodeCityIsland
        hovered={hoveredArea === 'code-city'}
        selected={selectedAreaId === 'code-city'}
        onClick={() => onSelectArea(WORLD_AREAS['code-city'])}
        onPointerOver={() => setHoveredArea('code-city')}
        onPointerOut={() => setHoveredArea(null)}
      />

      {/* 2. Robotics Island */}
      <RoboticsIsland
        hovered={hoveredArea === 'robotics-island'}
        selected={selectedAreaId === 'robotics-island'}
        onClick={() => onSelectArea(WORLD_AREAS['robotics-island'])}
        onPointerOver={() => setHoveredArea('robotics-island')}
        onPointerOut={() => setHoveredArea(null)}
      />

      {/* 3. AI Research Center */}
      <AICenterIsland
        hovered={hoveredArea === 'ai-center'}
        selected={selectedAreaId === 'ai-center'}
        onClick={() => onSelectArea(WORLD_AREAS['ai-center'])}
        onPointerOver={() => setHoveredArea('ai-center')}
        onPointerOut={() => setHoveredArea(null)}
      />

      {/* 4. Creator Island */}
      <CreatorIsland
        hovered={hoveredArea === 'creator-island'}
        selected={selectedAreaId === 'creator-island'}
        onClick={() => onSelectArea(WORLD_AREAS['creator-island'])}
        onPointerOver={() => setHoveredArea('creator-island')}
        onPointerOut={() => setHoveredArea(null)}
      />
    </group>
  );
};
