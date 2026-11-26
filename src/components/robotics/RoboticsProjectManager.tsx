import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  FolderGit2, 
  Plus, 
  ExternalLink, 
  Cpu, 
  CheckCircle2, 
  Clock, 
  Search, 
  Filter, 
  Code2, 
  Terminal, 
  Box, 
  Play, 
  Trash2, 
  Layers, 
  Award,
  ShieldCheck
} from 'lucide-react';
import { DEFAULT_ROBOTICS_PROJECTS, RoboticsProject } from '../../data/robotics/roboticsProjects';
import { RoboticsSimulatorBridge } from './RoboticsSimulatorBridge';
import { Button, Card, Badge, SearchInput, Modal } from '../ui';
import { useToast } from '../../context/ModalContext';

const STORAGE_PROJECTS_KEY = 'mytech_robotics_projects_v1';

export const RoboticsProjectManager: React.FC = () => {
  const showToast = useToast();
  const [projects, setProjects] = useState<RoboticsProject[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PROJECTS_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return DEFAULT_ROBOTICS_PROJECTS;
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('all');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [activeSimulatorProject, setActiveSimulatorProject] = useState<RoboticsProject | null>(null);
  const [newProjectModalOpen, setNewProjectModalOpen] = useState(false);

  // Form State for new project
  const [newName, setNewName] = useState('');
  const [newType, setNewType] = useState<RoboticsProject['robotType']>('2WD Mobile Rover');
  const [newDesc, setNewDesc] = useState('');
  const [newPlatform, setNewPlatform] = useState<'wokwi' | 'spyral'>('wokwi');
  const [newSimUrl, setNewSimUrl] = useState('');
  const [newCode, setNewCode] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROJECTS_KEY, JSON.stringify(projects));
    } catch {}
  }, [projects]);

  const filteredProjects = projects.filter(proj => {
    const q = searchQuery.toLowerCase();
    const matchesSearch = proj.name.toLowerCase().includes(q) ||
      proj.robotType.toLowerCase().includes(q) ||
      proj.description.toLowerCase().includes(q);
    const matchesType = selectedType === 'all' || proj.robotType === selectedType;
    const matchesStatus = selectedStatus === 'all' || proj.status === selectedStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const handleCreateProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) {
      showToast('Loyiha nomini kiriting', 'error');
      return;
    }

    const newProj: RoboticsProject = {
      id: 'proj-' + Date.now(),
      name: newName.trim(),
      robotType: newType,
      description: newDesc.trim() || 'Foydalanuvchi tomonidan yaratilgan maxsus robot prototipi.',
      simulatorPlatform: newPlatform,
      simulatorUrl: newSimUrl.trim() || (newPlatform === 'wokwi' ? 'https://wokwi.com/projects/new/arduino-uno' : 'https://tryspyral.com/robotics-lab'),
      status: 'in_progress',
      lastUpdated: new Date().toISOString().split('T')[0],
      createdAt: new Date().toISOString().split('T')[0],
      difficulty: 'Intermediate',
      tags: [newType, newPlatform.toUpperCase()],
      codeSnippet: newCode.trim() || '// Custom Robotics Code\nvoid setup() {\n  \n}\n\nvoid loop() {\n  \n}',
      schematicSummary: 'Arduino Uno + L298N + Maxsus sensorlar'
    };

    setProjects(prev => [newProj, ...prev]);
    showToast(`"${newName}" loyihasi muvaffaqiyatli saqlandi!`, 'success');
    setNewProjectModalOpen(false);
    setNewName('');
    setNewDesc('');
    setNewSimUrl('');
    setNewCode('');
  };

  const handleDeleteProject = (id: string, name: string) => {
    setProjects(prev => prev.filter(p => p.id !== id));
    showToast(`"${name}" loyihasi o'chirildi`, 'info');
  };

  return (
    <div className="space-y-6">
      {/* Controls Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="w-full sm:w-80">
          <SearchInput
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            onClear={() => setSearchQuery('')}
            placeholder="Loyiha yoki robot turi (Line Follower, Arm...)"
          />
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="primary"
            size="md"
            onClick={() => setNewProjectModalOpen(true)}
            icon={<Plus className="w-4 h-4" />}
          >
            Yangi Robot Loyihasi
          </Button>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs font-mono">
        {['all', '2WD Mobile Rover', 'Line Follower', 'Obstacle Avoidance Car', 'Robotic Arm 4-DOF', 'ESP32 IoT Rover'].map(type => (
          <button
            key={type}
            onClick={() => setSelectedType(type)}
            className={`px-3 py-1.5 rounded-lg whitespace-nowrap transition-all ${
              selectedType === type
                ? 'bg-[#8AB4FF] text-[#080B12] font-semibold shadow-sm'
                : 'bg-[#111A29] border border-[#253148] text-[#9AA8BD] hover:text-[#F3F6FC]'
            }`}
          >
            {type === 'all' ? `Barchasi (${projects.length})` : type}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredProjects.map(proj => (
          <Card key={proj.id} className="p-5 flex flex-col justify-between space-y-4 bg-[#111A29] border-[#253148]">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <Badge variant="cyan" size="sm">
                    {proj.robotType}
                  </Badge>
                  <h4 className="text-sm sm:text-base font-bold text-[#F3F6FC] mt-1.5">
                    {proj.name}
                  </h4>
                </div>

                <Badge variant={proj.status === 'verified' ? 'success' : proj.status === 'completed' ? 'primary' : 'secondary'} size="sm">
                  {proj.status.toUpperCase()}
                </Badge>
              </div>

              <p className="text-xs text-[#9AA8BD] line-clamp-2 leading-relaxed">
                {proj.description}
              </p>

              {/* Schematic Note */}
              <div className="p-2.5 rounded-lg bg-[#080B12] border border-[#253148] text-[11px] font-mono text-[#8AB4FF] flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5 shrink-0" />
                <span className="truncate">{proj.schematicSummary}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-[#253148] flex items-center justify-between gap-3 text-xs">
              <span className="text-[11px] font-mono text-[#9AA8BD]">
                Yangilandi: {proj.lastUpdated}
              </span>

              <div className="flex items-center gap-2">
                <Button
                  variant="primary"
                  size="sm"
                  onClick={() => setActiveSimulatorProject(proj)}
                  icon={<Play className="w-3 h-3 fill-current" />}
                >
                  Simulyator
                </Button>

                {proj.id.startsWith('proj-') && !DEFAULT_ROBOTICS_PROJECTS.some(d => d.id === proj.id) && (
                  <button
                    onClick={() => handleDeleteProject(proj.id, proj.name)}
                    className="p-2 text-[#9AA8BD] hover:text-rose-400 rounded-lg hover:bg-[#151E2C] transition-colors"
                    title="O'chirish"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Simulator Bridge Modal */}
      {activeSimulatorProject && (
        <RoboticsSimulatorBridge
          isOpen={true}
          onClose={() => setActiveSimulatorProject(null)}
          projectTitle={activeSimulatorProject.name}
          simulatorUrl={activeSimulatorProject.simulatorUrl}
          platform={activeSimulatorProject.simulatorPlatform}
          starterCode={activeSimulatorProject.codeSnippet}
          schematicSummary={activeSimulatorProject.schematicSummary}
        />
      )}

      {/* Create Project Modal */}
      <Modal
        isOpen={newProjectModalOpen}
        onClose={() => setNewProjectModalOpen(false)}
        title="Yangi Robototexnika Loyihasi Yaratish"
        maxWidth="lg"
      >
        <form onSubmit={handleCreateProject} className="space-y-4 text-xs">
          <div>
            <label className="font-semibold text-[#F3F6FC] block mb-1">Loyiha Nomi:</label>
            <input
              type="text"
              required
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              placeholder="Masalan: 4WD Bluetooth Boshqaruvli Robot"
              className="w-full h-9 rounded-lg bg-[#080B12] border border-[#253148] px-3 text-[#F3F6FC] focus:border-[#8AB4FF] outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="font-semibold text-[#F3F6FC] block mb-1">Robot Turi:</label>
              <select
                value={newType}
                onChange={(e) => setNewType(e.target.value as any)}
                className="w-full h-9 rounded-lg bg-[#080B12] border border-[#253148] px-2 text-[#F3F6FC] focus:border-[#8AB4FF] outline-none"
              >
                <option value="2WD Mobile Rover">2WD Mobile Rover</option>
                <option value="Line Follower">Line Follower</option>
                <option value="Obstacle Avoidance Car">Obstacle Avoidance Car</option>
                <option value="Robotic Arm 4-DOF">Robotic Arm 4-DOF</option>
                <option value="ESP32 IoT Rover">ESP32 IoT Rover</option>
                <option value="MicroPython Robot">MicroPython Robot</option>
                <option value="Custom Prototype">Maxsus Prototip</option>
              </select>
            </div>

            <div>
              <label className="font-semibold text-[#F3F6FC] block mb-1">Simulyator Platformasi:</label>
              <select
                value={newPlatform}
                onChange={(e) => setNewPlatform(e.target.value as any)}
                className="w-full h-9 rounded-lg bg-[#080B12] border border-[#253148] px-2 text-[#F3F6FC] focus:border-[#8AB4FF] outline-none"
              >
                <option value="wokwi">Wokwi (Arduino / ESP32)</option>
                <option value="spyral">SPYRAL Robotics Lab</option>
              </select>
            </div>
          </div>

          <div>
            <label className="font-semibold text-[#F3F6FC] block mb-1">Tavsif va Maqsad:</label>
            <textarea
              rows={2}
              value={newDesc}
              onChange={(e) => setNewDesc(e.target.value)}
              placeholder="Robot qanday vazifani bajaradi va qanday sensorlar ishlatiladi?"
              className="w-full rounded-lg bg-[#080B12] border border-[#253148] p-2.5 text-[#F3F6FC] focus:border-[#8AB4FF] outline-none resize-none"
            />
          </div>

          <div>
            <label className="font-semibold text-[#F3F6FC] block mb-1">Boshlang'ich Dastur Kodi (Arduino C++ / Python):</label>
            <textarea
              rows={4}
              value={newCode}
              onChange={(e) => setNewCode(e.target.value)}
              placeholder="// void setup() { ... }"
              className="w-full rounded-lg bg-[#080B12] border border-[#253148] p-2.5 font-mono text-[11px] text-[#8AB4FF] focus:border-[#8AB4FF] outline-none resize-none"
            />
          </div>

          <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#253148]">
            <Button variant="outline" size="sm" type="button" onClick={() => setNewProjectModalOpen(false)}>
              Bekor Qilish
            </Button>
            <Button variant="primary" size="sm" type="submit">
              Loyihani Saqlash
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
