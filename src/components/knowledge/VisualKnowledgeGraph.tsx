import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Network, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  AlertTriangle, 
  ArrowRight, 
  BookOpen, 
  Layers,
  ChevronRight,
  Zap
} from 'lucide-react';
import { 
  KNOWLEDGE_GRAPH_NODES, 
  KnowledgeGraphService 
} from '../../services/knowledgeGraphService';
import { KnowledgeNode, NodeMasteryState } from '../../types/knowledgeGraph';
import { Card, Badge, Button, ProgressBar } from '../ui';

export const VisualKnowledgeGraph: React.FC = () => {
  const navigate = useNavigate();

  const [selectedDomain, setSelectedDomain] = useState<string>('all');
  const [selectedNodeId, setSelectedNodeId] = useState<string>('kg-html-syntax');

  const nodeStates = useMemo(() => {
    return KnowledgeGraphService.evaluateAllNodes();
  }, []);

  const nodes = useMemo(() => {
    if (selectedDomain === 'all') return KNOWLEDGE_GRAPH_NODES;
    return KNOWLEDGE_GRAPH_NODES.filter((n) => n.domain === selectedDomain);
  }, [selectedDomain]);

  const selectedNode = KNOWLEDGE_GRAPH_NODES.find((n) => n.id === selectedNodeId) || KNOWLEDGE_GRAPH_NODES[0];
  const activeState: NodeMasteryState = nodeStates[selectedNode.id] || {
    nodeId: selectedNode.id,
    status: 'locked',
    score: 0,
    missingPrereqNames: [],
    completedPrereqsCount: 0,
    totalPrereqsCount: selectedNode.prerequisites.length
  };

  const totalMastered = Object.values(nodeStates).filter((s) => s.status === 'mastered').length;
  const totalNodes = KNOWLEDGE_GRAPH_NODES.length;
  const masteryPercentage = Math.round((totalMastered / totalNodes) * 100);

  const handleStartNodeLesson = () => {
    if (selectedNode.linkedLessonIds.length > 0) {
      navigate(`/lesson/${selectedNode.linkedLessonIds[0]}`);
    } else {
      navigate('/courses');
    }
  };

  return (
    <div className="space-y-6">
      {/* Top Filter & Overall Mastery Stats */}
      <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4 p-4 bg-[#111A29] rounded-xl border border-[#253148]">
        {/* Domain Filter */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 md:pb-0 scrollbar-none">
          {[
            { id: 'all', label: 'Barcha Yo\'nalishlar' },
            { id: 'frontend', label: 'HTML & CSS' },
            { id: 'javascript', label: 'JavaScript' },
            { id: 'react', label: 'React SPA' },
            { id: 'python', label: 'Python & OOP' },
            { id: 'ai', label: 'AI & Neyron Tarmoqlar' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedDomain(cat.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono whitespace-nowrap transition-colors ${
                selectedDomain === cat.id
                  ? 'bg-[#151E2C] text-[#8AB4FF] border border-[#8AB4FF]'
                  : 'bg-[#080B12] text-[#9AA8BD] border border-[#253148] hover:text-[#F3F6FC]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Global Graph Stats */}
        <div className="flex items-center gap-3 shrink-0 text-xs font-mono">
          <span className="text-[#9AA8BD]">Graf O'zlashtirilishi:</span>
          <span className="text-[#10B981] font-bold">{totalMastered} / {totalNodes} ({masteryPercentage}%)</span>
        </div>
      </div>

      {/* Visual Canvas and Node Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Column: Interactive Knowledge Graph SVG Canvas (8 Cols) */}
        <div className="lg:col-span-8">
          <Card className="p-4 bg-[#111A29] border-[#253148] relative overflow-hidden shadow-2xl">
            <div className="w-full h-[480px] bg-[#080B12] rounded-xl overflow-auto border border-[#253148] relative p-4">
              
              {/* SVG Connector Lines */}
              <svg className="absolute inset-0 w-[820px] h-[460px] pointer-events-none">
                {KNOWLEDGE_GRAPH_NODES.map((node) => {
                  return node.prerequisites.map((pId) => {
                    const parent = KNOWLEDGE_GRAPH_NODES.find((n) => n.id === pId);
                    if (!parent) return null;
                    const isParentMastered = nodeStates[parent.id]?.status === 'mastered';

                    return (
                      <line
                        key={`${parent.id}->${node.id}`}
                        x1={parent.coordinates.x + 55}
                        y1={parent.coordinates.y + 25}
                        x2={node.coordinates.x + 55}
                        y2={node.coordinates.y + 25}
                        stroke={isParentMastered ? '#10B981' : '#253148'}
                        strokeWidth={isParentMastered ? 2 : 1.5}
                        strokeDasharray={isParentMastered ? 'none' : '4,4'}
                      />
                    );
                  });
                })}
              </svg>

              {/* Render Nodes as Interactive Badges on Canvas */}
              <div className="relative w-[820px] h-[460px]">
                {nodes.map((node) => {
                  const state = nodeStates[node.id] || { status: 'locked' };
                  const isSelected = selectedNodeId === node.id;
                  const isMastered = state.status === 'mastered';
                  const isReady = state.status === 'ready_to_learn';

                  return (
                    <button
                      key={node.id}
                      onClick={() => setSelectedNodeId(node.id)}
                      style={{
                        position: 'absolute',
                        left: `${node.coordinates.x}px`,
                        top: `${node.coordinates.y}px`
                      }}
                      className={`w-32 p-2.5 rounded-xl border text-left transition-all flex flex-col justify-between space-y-1 ${
                        isSelected
                          ? 'bg-[#151E2C] border-[#8AB4FF] ring-2 ring-[#8AB4FF]/40 shadow-lg'
                          : isMastered
                          ? 'bg-[#080B12] border-[#10B981]/50 hover:border-[#10B981]'
                          : isReady
                          ? 'bg-[#080B12] border-[#38BDF8]/60 hover:border-[#38BDF8]'
                          : 'bg-[#080B12]/60 border-[#253148] text-[#9AA8BD]/40 cursor-pointer'
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="text-[10px] font-mono uppercase text-[#9AA8BD]">
                          LVL {node.level}
                        </span>
                        {isMastered ? (
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
                        ) : isReady ? (
                          <span className="w-2 h-2 rounded-full bg-[#38BDF8] animate-ping" />
                        ) : (
                          <Lock className="w-3.5 h-3.5 text-[#9AA8BD]/50" />
                        )}
                      </div>

                      <div className="text-xs font-mono font-bold truncate text-[#F3F6FC]">
                        {node.name}
                      </div>

                      <div className="text-[9px] font-mono text-[#9AA8BD] truncate">
                        {isMastered ? '✓ O\'zlashtirildi' : isReady ? '● Ochiq' : 'Qulfli'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Canvas Legend */}
            <div className="flex items-center gap-4 text-xs font-mono text-[#9AA8BD] pt-3 px-2">
              <span className="flex items-center gap-1.5 text-[#10B981]">
                <CheckCircle2 className="w-3.5 h-3.5" /> O'zlashtirilgan
              </span>
              <span className="flex items-center gap-1.5 text-[#38BDF8]">
                <span className="w-2 h-2 rounded-full bg-[#38BDF8]" /> O'rganishga Tayyor
              </span>
              <span className="flex items-center gap-1.5 text-[#9AA8BD]">
                <Lock className="w-3.5 h-3.5" /> Prerekvizit Kutilmoqda
              </span>
            </div>
          </Card>
        </div>

        {/* Right Column: Node Inspector & Missing Prerequisite Detective (4 Cols) */}
        <div className="lg:col-span-4 space-y-4">
          <Card className="p-5 bg-[#111A29] border-[#253148] space-y-4 shadow-xl">
            <div className="flex items-center justify-between border-b border-[#253148] pb-3">
              <Badge
                variant={
                  activeState.status === 'mastered'
                    ? 'success'
                    : activeState.status === 'ready_to_learn'
                    ? 'cyan'
                    : 'secondary'
                }
                size="sm"
              >
                {activeState.status === 'mastered'
                  ? 'TASDIQLANDI (MASTERED)'
                  : activeState.status === 'ready_to_learn'
                  ? 'OCHIQ (READY)'
                  : 'QULFLANGAN (LOCKED)'}
              </Badge>
              <span className="text-xs font-mono text-[#9AA8BD]">DARAJA: {selectedNode.level}</span>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-bold font-mono text-[#F3F6FC]">
                {selectedNode.nameUz}
              </h3>
              <p className="text-xs text-[#9AA8BD] leading-relaxed">
                {selectedNode.description}
              </p>
            </div>

            {/* Missing Prerequisites Warning (if locked) */}
            {activeState.status === 'locked' && (
              <div className="p-3 bg-[#151E2C] rounded-xl border border-[#EF4444]/40 space-y-2">
                <div className="flex items-center gap-1.5 text-xs font-mono font-bold text-[#EF4444]">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Yetishmayotgan Prerekvizitlar ({activeState.missingPrereqNames.length}):</span>
                </div>
                <div className="space-y-1 pl-5 text-xs font-mono text-[#EF4444]">
                  {activeState.missingPrereqNames.map((name, i) => (
                    <div key={i}>• {name}</div>
                  ))}
                </div>
                <p className="text-[11px] text-[#9AA8BD] pt-1">
                  Ushbu konseptni chuqur tushunish uchun avval yuqoridagi poydevor mavzularni o'rganish zarur.
                </p>
              </div>
            )}

            {/* Prerequisites Satisfied Info */}
            {selectedNode.prerequisites.length > 0 && activeState.status !== 'locked' && (
              <div className="p-3 bg-[#080B12] rounded-xl border border-[#253148] text-xs font-mono space-y-1">
                <span className="text-[#10B981] font-bold block">
                  ✓ Barcha Prerekvizitlar Qanoatlantirildi:
                </span>
                <span className="text-[#9AA8BD]">
                  {selectedNode.prerequisites.length} ta poydevor tushunchasi to'liq o'zlashtirilgan.
                </span>
              </div>
            )}

            {/* Action CTA */}
            <Button
              variant={activeState.status === 'locked' ? 'outline' : 'primary'}
              size="md"
              disabled={activeState.status === 'locked'}
              onClick={handleStartNodeLesson}
              icon={<ArrowRight className="w-4 h-4" />}
              className="w-full text-xs font-mono"
            >
              {activeState.status === 'mastered'
                ? 'Mavzuni Qayta Takrorlash'
                : activeState.status === 'locked'
                ? 'Prerekvizitlar Kutilmoqda'
                : 'Mavzuni O\'rganishni Boshlash'}
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};
