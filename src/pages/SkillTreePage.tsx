// ==========================================
// MYTECH ACADEMY — RPG SKILL TREE PAGE (UNIFIED THEME)
// Light & Dark Mode Compatible, Responsive Design System
// ==========================================

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  GitBranch,
  CheckCircle,
  Lock,
  Play,
  ArrowRight,
  Zap,
  Sparkles,
  ArrowLeft,
  Info,
  BookOpen,
  ChevronRight,
  Layers,
  Award
} from 'lucide-react';
import { useRPG } from '../context/RPGContext';
import { SkillBranchId, SkillNode } from '../types/rpg';
import { VisualKnowledgeGraph } from '../components/knowledge/VisualKnowledgeGraph';

export const SkillTreePage: React.FC = () => {
  const navigate = useNavigate();
  const { skillBranches, selectedSkillNode, setSelectedSkillNode, userLevel } = useRPG();

  const [viewMode, setViewMode] = useState<'graph' | 'tree'>('graph');
  const [activeBranchId, setActiveBranchId] = useState<SkillBranchId>('frontend');

  const currentBranch =
    skillBranches.find((b) => b.id === activeBranchId) || skillBranches[0];

  const activeNode = selectedSkillNode || currentBranch.nodes[0];

  // Group nodes by tier (1 to 5)
  const tiers = [1, 2, 3, 4, 5];

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Top Banner Card */}
      <div className="p-4 sm:p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate('/courses')}
            className="p-2 rounded-xl bg-muted hover:bg-muted/80 text-muted-foreground hover:text-foreground border border-border transition flex items-center gap-2 text-xs font-semibold"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Darslarga qaytish</span>
          </button>

          <div className="h-5 w-[1px] bg-border hidden sm:block" />

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center font-bold shadow-xs">
              <GitBranch className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-bold text-sm sm:text-base text-foreground tracking-wide">
                  Bilimlar Daraxti (Skill Tree)
                </h1>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-mono font-bold">
                  RPG Tree
                </span>
              </div>
              <p className="text-[11px] text-muted-foreground font-mono">
                Texnologik ko'nikmalaringizni bosqichma-bosqich rivojlantiring
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs font-mono self-end sm:self-auto">
          <div className="flex items-center gap-1 p-1 bg-muted rounded-xl border border-border">
            <button
              onClick={() => setViewMode('graph')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                viewMode === 'graph'
                  ? 'bg-card text-foreground font-bold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              Knowledge Graph
            </button>
            <button
              onClick={() => setViewMode('tree')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                viewMode === 'tree'
                  ? 'bg-card text-foreground font-bold shadow-xs'
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              RPG Tree
            </button>
          </div>

          <div className="px-3 py-1.5 rounded-xl bg-muted/60 border border-border text-muted-foreground">
            Joriy Daraja: <span className="font-bold text-foreground">Level {userLevel}</span>
          </div>
        </div>
      </div>

      {viewMode === 'graph' ? (
        <VisualKnowledgeGraph />
      ) : (
        <>

      {/* Branch Tabs */}
      <div className="p-2 rounded-2xl bg-card border border-border shadow-xs overflow-x-auto flex items-center gap-2 no-scrollbar">
        {skillBranches.map((branch) => {
          const isSelected = branch.id === activeBranchId;
          return (
            <button
              key={branch.id}
              onClick={() => {
                setActiveBranchId(branch.id);
                setSelectedSkillNode(branch.nodes[0] || null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 shrink-0 border ${
                isSelected
                  ? 'bg-primary text-primary-foreground border-primary shadow-xs'
                  : 'bg-muted/40 hover:bg-muted text-muted-foreground hover:text-foreground border-border'
              }`}
            >
              <span>{branch.icon}</span>
              <span>{branch.nameUz}</span>
            </button>
          );
        })}
      </div>

      {/* Main Container: Split Graph & Node Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Interactive Visual Tree (8 Cols) */}
        <div className="lg:col-span-8 p-5 rounded-xl bg-card border border-border shadow-sm flex flex-col space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-border pb-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary font-mono">
                {currentBranch.nameEn}
              </span>
              <h2 className="text-xl font-extrabold text-foreground mt-0.5">
                {currentBranch.nameUz}
              </h2>
            </div>

            {/* Legend */}
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-muted-foreground font-mono">
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 inline-block" /> Tugallangan
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-cyan-500 inline-block animate-pulse" /> O'rganilmoqda
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 inline-block" /> Mavjud
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-muted-foreground/40 inline-block" /> Qulflangan
              </span>
            </div>
          </div>

          {/* Tier-by-Tier Progression Layout */}
          <div className="space-y-6 relative py-2">
            {tiers.map((tierNum) => {
              const tierNodes = currentBranch.nodes.filter((n) => n.tier === tierNum);
              if (tierNodes.length === 0) return null;

              return (
                <div key={tierNum} className="space-y-2.5">
                  <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground font-bold">
                    <span>TIER {tierNum}</span>
                    <div className="flex-1 h-[1px] bg-border" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {tierNodes.map((node) => {
                      const isSelected = activeNode?.id === node.id;
                      const isCompleted = node.status === 'completed';
                      const isInProgress = node.status === 'in_progress';
                      const isAvailable = node.status === 'available';
                      const isLocked = node.status === 'locked';

                      return (
                        <div
                          key={node.id}
                          onClick={() => setSelectedSkillNode(node)}
                          className={`p-4 rounded-2xl border transition-all cursor-pointer relative overflow-hidden group ${
                            isSelected
                              ? 'bg-muted/80 border-primary shadow-md scale-[1.01]'
                              : isCompleted
                              ? 'bg-card border-emerald-500/50 hover:border-emerald-500'
                              : isInProgress
                              ? 'bg-card border-cyan-500/50 hover:border-cyan-500'
                              : isAvailable
                              ? 'bg-card border-amber-500/40 hover:border-amber-500/80'
                              : 'bg-muted/30 border-border opacity-60'
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              {/* Status Icon */}
                              <div
                                className={`w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs ${
                                  isCompleted
                                    ? 'bg-emerald-500 text-white'
                                    : isInProgress
                                    ? 'bg-cyan-500 text-slate-950 font-bold'
                                    : isAvailable
                                    ? 'bg-amber-500/15 text-amber-500 border border-amber-500/30'
                                    : 'bg-muted text-muted-foreground'
                                }`}
                              >
                                {isCompleted ? (
                                  <CheckCircle className="w-5 h-5" />
                                ) : isLocked ? (
                                  <Lock className="w-4 h-4" />
                                ) : (
                                  <Zap className="w-4 h-4" />
                                )}
                              </div>

                              <div>
                                <h4 className="font-bold text-sm text-foreground group-hover:text-primary transition">
                                  {node.titleUz}
                                </h4>
                                <span className="text-[11px] text-muted-foreground block truncate max-w-xs">
                                  {node.keyConcepts.slice(0, 2).join(' • ')}
                                </span>
                              </div>
                            </div>

                            <span className="text-xs font-mono font-bold text-amber-500">
                              +{node.xpReward} XP
                            </span>
                          </div>

                          {/* Mini Progress Bar if in progress */}
                          {isInProgress && (
                            <div className="mt-3 w-full h-1.5 rounded-full bg-muted overflow-hidden">
                              <div
                                className="h-full bg-cyan-500 rounded-full transition-all duration-300"
                                style={{ width: `${node.masteryPercentage}%` }}
                              />
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Column: Node Inspector Drawer (4 Cols) */}
        <aside className="lg:col-span-4 p-5 rounded-xl bg-card border border-border shadow-sm flex flex-col space-y-5 h-fit sticky top-24">
          {activeNode ? (
            <>
              <div>
                <div className="flex items-center justify-between text-xs text-muted-foreground mb-1 font-mono">
                  <span>Tier {activeNode.tier} Ko'nikmasi</span>
                  <span
                    className={`font-bold capitalize ${
                      activeNode.status === 'completed'
                        ? 'text-emerald-500'
                        : activeNode.status === 'in_progress'
                        ? 'text-cyan-500'
                        : activeNode.status === 'available'
                        ? 'text-amber-500'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {activeNode.status.replace('_', ' ')}
                  </span>
                </div>
                <h3 className="text-xl font-extrabold text-foreground">
                  {activeNode.titleUz}
                </h3>
                <p className="text-xs text-muted-foreground mt-2 leading-relaxed">
                  {activeNode.descriptionUz}
                </p>
              </div>

              {/* Key Concepts */}
              <div className="space-y-2">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground font-mono">
                  Asosiy Tushunchalar:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {activeNode.keyConcepts.map((c, i) => (
                    <span
                      key={i}
                      className="px-2.5 py-1 rounded-lg bg-muted text-foreground text-xs font-mono border border-border"
                    >
                      ✦ {c}
                    </span>
                  ))}
                </div>
              </div>

              {/* Prerequisites Card */}
              {activeNode.prerequisites.length > 0 && (
                <div className="p-3.5 rounded-2xl bg-muted/40 border border-border space-y-1 text-xs">
                  <span className="text-muted-foreground font-bold block">Oldingi talablar:</span>
                  <span className="text-foreground font-medium">
                    {activeNode.prerequisites.join(', ')}
                  </span>
                </div>
              )}

              {/* Action Button */}
              <div className="pt-2">
                {activeNode.associatedLessonIds.length > 0 ? (
                  <button
                    onClick={() => navigate(`/lesson/${activeNode.associatedLessonIds[0]}`)}
                    className="w-full py-3 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition active:scale-98"
                  >
                    <span>Darsni Boshlash</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => navigate('/courses')}
                    className="w-full py-3 rounded-2xl bg-muted hover:bg-muted/80 text-foreground font-bold text-xs flex items-center justify-center gap-2 border border-border transition"
                  >
                    <span>O'quv rejasiga o'tish</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                )}
              </div>
            </>
          ) : (
            <p className="text-xs text-muted-foreground text-center py-10">
              Ko'nikma tafsilotlarini ko'rish uchun chapdagi tugunlardan birini tanlang.
            </p>
          )}
        </aside>
      </div>
      </>
      )}
    </div>
  );
};
