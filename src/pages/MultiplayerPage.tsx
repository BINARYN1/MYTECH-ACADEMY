import React, { useState, useEffect } from 'react';
import { 
  Users, 
  Plus, 
  LogIn, 
  Code2, 
  Play, 
  CheckCircle2, 
  XCircle, 
  ShieldAlert, 
  Sparkles, 
  RotateCcw, 
  Zap, 
  Share2, 
  ArrowRight,
  Clock,
  Award
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { MultiplayerRoom, RoomParticipant } from '../types/multiplayer';
import { MultiplayerService } from '../services/multiplayerService';
import { MonacoCodeEditor } from '../components/editor/MonacoCodeEditor';
import { XPTransactionService } from '../services/xpTransactionService';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ModalContext';
import { PageHeader, Card, Badge, Button, ProgressBar } from '../components/ui';

export const MultiplayerPage: React.FC = () => {
  const { user } = useAuth();
  const showToast = useToast();

  const [rooms, setRooms] = useState<MultiplayerRoom[]>(() => MultiplayerService.getRooms());
  const [activeRoom, setActiveRoom] = useState<MultiplayerRoom | null>(null);

  // Join Room via Code input
  const [joinCodeInput, setJoinCodeInput] = useState('');

  // Create Room modal
  const [createModalOpen, setCreateModalOpen] = useState(false);
  const [newRoomTitle, setNewRoomTitle] = useState('');
  const [newRoomTopic, setNewRoomTopic] = useState('JavaScript Algoritmlar');
  const [newRoomMax, setNewRoomMax] = useState(4);

  // Active Room Code buffer
  const [roomCode, setRoomCode] = useState('');
  const [testResults, setTestResults] = useState<{ label: string; passed: boolean }[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);

  useEffect(() => {
    if (activeRoom) {
      setRoomCode(activeRoom.sharedCode);
      setTestResults([]);
      setIsCompleted(false);
    }
  }, [activeRoom?.id]);

  const handleCreateRoom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newRoomTitle) return;

    const room = MultiplayerService.createRoom({
      title: newRoomTitle,
      topic: newRoomTopic,
      hostUserId: user?.id || 'host-me',
      hostName: user?.name || 'Mening Profilim',
      maxParticipants: newRoomMax
    });

    const refreshed = MultiplayerService.getRooms();
    setRooms(refreshed);
    setActiveRoom(room);
    setCreateModalOpen(false);
    setNewRoomTitle('');
    showToast('Xona muvaffaqiyatli yaratildi!', 'success');
  };

  const handleJoinByCode = () => {
    if (!joinCodeInput.trim()) return;

    const res = MultiplayerService.joinRoom(joinCodeInput, {
      id: user?.id || `user-${Date.now()}`,
      name: user?.name || 'O\'quvchi'
    });

    if (res.success && res.room) {
      setRooms(MultiplayerService.getRooms());
      setActiveRoom(res.room);
      setJoinCodeInput('');
      showToast('Xonaga muvaffaqiyatli ulandingiz!', 'success');
    } else {
      showToast(res.error || 'Ulanishda xatolik', 'error');
    }
  };

  const handleCodeChange = (newVal: string) => {
    setRoomCode(newVal);
    if (activeRoom) {
      MultiplayerService.updateSharedCode(activeRoom.id, newVal);
    }
  };

  const handleRunTeamTests = async () => {
    if (!activeRoom) return;

    const results = activeRoom.activeChallenge.testCases.map((tc) => {
      return {
        label: tc.label,
        passed: tc.validate(roomCode)
      };
    });

    setTestResults(results);
    const allPassed = results.length > 0 && results.every((r) => r.passed);

    if (allPassed && !isCompleted) {
      setIsCompleted(true);
      try {
        confetti({ particleCount: 75, spread: 65, origin: { y: 0.6 } });
      } catch (_) {}

      // Award idempotent XP
      const txId = `multiplayer_win_${activeRoom.id}`;
      await XPTransactionService.claimIdempotentXP(
        txId,
        'quest_reward',
        activeRoom.id,
        activeRoom.activeChallenge.xpReward
      );

      showToast(`Jamoaviy g'alaba! +${activeRoom.activeChallenge.xpReward} XP qo'shildi.`, 'success');
    }
  };

  const handleReportRoom = () => {
    if (!activeRoom) return;
    MultiplayerService.reportRoom(activeRoom.id);
    showToast('Xona moderatsiya bo\'limiga tekshiruv uchun yuborildi.', 'warning');
  };

  return (
    <div className="space-y-6 pb-16">
      {/* Top Header */}
      <PageHeader
        badge="MYTECH ECOSYSTEM — MULTIPLAYER LEARNING"
        badgeVariant="cyan"
        title="Jamoaviy Hamkorlik va Sinxron Dasturlash"
        description="Boshqa o'quvchilar bilan real vaqtda xonalar tuzing, birgalikda kod yozing, jamoaviy masalalarni hal qiling va natijalarni ulashing."
        actions={
          <div className="flex items-center gap-2">
            <Button
              variant="primary"
              size="sm"
              onClick={() => setCreateModalOpen(true)}
              icon={<Plus className="w-3.5 h-3.5" />}
              className="text-xs font-mono"
            >
              + Xona Yaratish
            </Button>
          </div>
        }
      />

      {/* If No Active Room: Display Lobby & Join Toolbar */}
      {!activeRoom ? (
        <div className="space-y-6">
          {/* Join By Code Toolbar */}
          <div className="p-4 bg-[#111A29] rounded-xl border border-[#253148] flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-[#F3F6FC]">
              <LogIn className="w-4 h-4 text-[#8AB4FF]" />
              <span>Maxsus Xona Kodi Orqali Kirish:</span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="text"
                value={joinCodeInput}
                onChange={(e) => setJoinCodeInput(e.target.value)}
                placeholder="Masalan: ROOM-A9..."
                className="bg-[#080B12] border border-[#253148] rounded-lg px-3 py-1.5 text-xs font-mono text-[#F3F6FC] uppercase focus:outline-none focus:border-[#8AB4FF]"
              />
              <Button variant="primary" size="sm" onClick={handleJoinByCode} className="text-xs font-mono">
                Kirish
              </Button>
            </div>
          </div>

          {/* Active Rooms Grid */}
          <div className="space-y-3">
            <span className="text-xs font-mono font-bold text-[#9AA8BD] uppercase tracking-wider block">
              Mavjud O'quv Xonalari ({rooms.length})
            </span>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {rooms.map((room) => (
                <Card
                  key={room.id}
                  className="p-5 bg-[#111A29] border-[#253148] flex flex-col justify-between space-y-4 hover:border-[#8AB4FF]/50 transition-all"
                >
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <Badge variant={room.status === 'active' ? 'success' : 'cyan'} size="sm">
                        {room.code}
                      </Badge>
                      <span className="text-[11px] font-mono text-[#9AA8BD] flex items-center gap-1">
                        <Users className="w-3.5 h-3.5 text-[#8AB4FF]" />
                        <span>{room.participants.length} / {room.maxParticipants}</span>
                      </span>
                    </div>

                    <h3 className="text-sm font-bold font-mono text-[#F3F6FC]">{room.title}</h3>
                    <p className="text-xs text-[#9AA8BD]">{room.topic}</p>
                  </div>

                  <div className="pt-3 border-t border-[#253148] flex items-center justify-between">
                    <span className="text-[10px] font-mono text-[#9AA8BD]">
                      Host: <span className="text-[#F3F6FC]">{room.hostName}</span>
                    </span>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveRoom(room)}
                      icon={<ArrowRight className="w-3 h-3" />}
                      className="text-xs font-mono"
                    >
                      Qo'shilish
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      ) : (
        /* If In Active Room: Real-time Collaborative Workspace */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          
          {/* Left Column: Room Members & Shared Challenge (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            
            {/* Room Info Card */}
            <Card className="p-5 bg-[#111A29] border-[#253148] space-y-3">
              <div className="flex items-center justify-between border-b border-[#253148] pb-3">
                <div className="flex items-center gap-2">
                  <Badge variant="cyan" size="sm">{activeRoom.code}</Badge>
                  <span className="text-xs font-mono font-bold text-[#F3F6FC]">{activeRoom.title}</span>
                </div>
                <button
                  onClick={() => setActiveRoom(null)}
                  className="text-xs font-mono text-[#9AA8BD] hover:text-[#EF4444]"
                >
                  Chiqish
                </button>
              </div>

              {/* Members List */}
              <div className="space-y-2">
                <span className="text-[10px] font-mono text-[#9AA8BD] uppercase block">
                  Xona Ishtirokchilari ({activeRoom.participants.length}/{activeRoom.maxParticipants})
                </span>

                <div className="space-y-1.5">
                  {activeRoom.participants.map((p) => (
                    <div
                      key={p.id}
                      className="p-2.5 rounded-lg bg-[#080B12] border border-[#253148] flex items-center justify-between text-xs font-mono"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-[#10B981]" />
                        <span className="text-[#F3F6FC] font-bold">{p.name}</span>
                        {p.role === 'host' && (
                          <span className="text-[9px] px-1.5 py-0.2 rounded bg-[#8AB4FF]/10 text-[#8AB4FF] border border-[#8AB4FF]/30">
                            HOST
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-[#9AA8BD]">{p.lastActive}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Moderation reporting */}
              <div className="pt-2 border-t border-[#253148] flex justify-end">
                <button
                  onClick={handleReportRoom}
                  className="text-[10px] font-mono text-[#9AA8BD] hover:text-[#EF4444] flex items-center gap-1"
                >
                  <ShieldAlert className="w-3 h-3 text-[#EF4444]" />
                  <span>Xulq-atvor bo'yicha shikoyat</span>
                </button>
              </div>
            </Card>

            {/* Shared Challenge Description Card */}
            <Card className="p-5 bg-[#111A29] border-[#253148] space-y-3">
              <div className="flex items-center justify-between border-b border-[#253148] pb-2">
                <span className="text-xs font-mono font-bold text-[#8AB4FF] uppercase">
                  Jamoaviy Vazifa
                </span>
                <span className="text-xs font-mono text-[#F59E0B]">
                  +{activeRoom.activeChallenge.xpReward} XP
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-xs font-mono font-bold text-[#F3F6FC]">
                  {activeRoom.activeChallenge.titleUz}
                </h4>
                <p className="text-xs text-[#9AA8BD] leading-relaxed">
                  {activeRoom.activeChallenge.descriptionUz}
                </p>
              </div>

              {/* Test Cases Results */}
              {testResults.length > 0 && (
                <div className="space-y-1.5 pt-2 border-t border-[#253148]">
                  {testResults.map((tr, idx) => (
                    <div
                      key={idx}
                      className={`p-2 rounded-lg border text-xs font-mono flex items-center gap-2 ${
                        tr.passed
                          ? 'bg-[#080B12] border-[#10B981]/50 text-[#10B981]'
                          : 'bg-[#080B12] border-[#EF4444]/50 text-[#EF4444]'
                      }`}
                    >
                      {tr.passed ? (
                        <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                      ) : (
                        <XCircle className="w-3.5 h-3.5 shrink-0" />
                      )}
                      <span>{tr.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </Card>
          </div>

          {/* Right Column: Shared Collaborative Code Editor (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">
            <Card className="p-3 bg-[#111A29] border-[#253148] space-y-3 shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#253148] pb-2.5 px-2">
                <div className="flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#8AB4FF]" />
                  <span className="text-xs font-mono font-bold text-[#F3F6FC]">
                    Hamkorlikdagi Kod Muharriri (Live Sync)
                  </span>
                </div>
                <Badge variant="cyan" size="sm">REALTIME ACTIVE</Badge>
              </div>

              {/* Shared Monaco Editor */}
              <div className="h-[460px] rounded-xl overflow-hidden border border-[#253148]">
                <MonacoCodeEditor
                  value={roomCode}
                  onChange={handleCodeChange}
                  language={activeRoom.language}
                  height="100%"
                />
              </div>

              {/* Execution Actions */}
              <div className="flex items-center justify-between pt-2 px-2">
                <div>
                  {isCompleted && (
                    <span className="text-xs font-mono text-[#10B981] font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Jamoaviy vazifa muvaffaqiyatli yakunlandi!</span>
                    </span>
                  )}
                </div>

                <Button
                  variant="primary"
                  size="md"
                  onClick={handleRunTeamTests}
                  icon={<Play className="w-4 h-4 fill-current" />}
                  className="font-mono text-xs"
                >
                  Jamoaviy Tekshiruv & Sinov
                </Button>
              </div>
            </Card>
          </div>
        </div>
      )}

      {/* Create Room Modal */}
      {createModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-[#080B12] rounded-2xl border border-[#253148] p-6 space-y-4 shadow-2xl">
            <h3 className="text-base font-bold font-mono text-[#F3F6FC]">
              Yangi O'quv Xonasi Yaratish
            </h3>
            <form onSubmit={handleCreateRoom} className="space-y-3 text-xs font-mono">
              <div>
                <label className="text-[#9AA8BD] block mb-1">Xona nomi:</label>
                <input
                  type="text"
                  value={newRoomTitle}
                  onChange={(e) => setNewRoomTitle(e.target.value)}
                  placeholder="Masalan: Frontend Ninja Jamoasi"
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                  required
                />
              </div>

              <div>
                <label className="text-[#9AA8BD] block mb-1">Mavzu / Yo'nalish:</label>
                <input
                  type="text"
                  value={newRoomTopic}
                  onChange={(e) => setNewRoomTopic(e.target.value)}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                  required
                />
              </div>

              <div>
                <label className="text-[#9AA8BD] block mb-1">Maksimal ishtirokchilar (2-6):</label>
                <input
                  type="number"
                  min={2}
                  max={6}
                  value={newRoomMax}
                  onChange={(e) => setNewRoomMax(Number(e.target.value))}
                  className="w-full bg-[#111A29] border border-[#253148] rounded-lg p-2 text-[#F3F6FC]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2 border-t border-[#253148]">
                <Button variant="outline" size="sm" onClick={() => setCreateModalOpen(false)}>
                  Bekor qilish
                </Button>
                <Button variant="primary" size="sm" type="submit">
                  Xonani Ochish
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
