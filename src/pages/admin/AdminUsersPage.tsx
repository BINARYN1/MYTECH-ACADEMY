// ============================================================================
// MYTECH ACADEMY — USERS MANAGEMENT TABLE
// Search, Filter by Path/Status/Role, Sort & Direct Profile Inspection
// ============================================================================

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Users,
  Search,
  Filter,
  ArrowUpDown,
  MoreVertical,
  Shield,
  Eye,
  CheckCircle,
  Ban,
  Clock,
  Sparkles,
  Bot,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import { AdminService } from '../../services/adminService';
import { DbUserProfile } from '../../types/admin';
import { useAuth } from '../../context/AuthContext';

export const AdminUsersPage: React.FC = () => {
  const navigate = useNavigate();
  const { user: currentAdmin } = useAuth();

  const [users, setUsers] = useState<DbUserProfile[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [pathFilter, setPathFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'created_desc' | 'xp_desc' | 'level_desc' | 'active_desc'>('created_desc');
  const [statusUpdatingId, setStatusUpdatingId] = useState<string | null>(null);

  const fetchUsers = async () => {
    setIsLoading(true);
    try {
      const res = await AdminService.getUsersList();
      setUsers(res.users);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleToggleStatus = async (user: DbUserProfile) => {
    const newStatus = user.account_status === 'active' ? 'suspended' : 'active';
    setStatusUpdatingId(user.id);
    try {
      const res = await AdminService.updateUserStatus(
        currentAdmin.id,
        currentAdmin.email,
        user.id,
        newStatus
      );
      if (res.success) {
        setUsers(prev =>
          prev.map(u => (u.id === user.id ? { ...u, account_status: newStatus } : u))
        );
      }
    } finally {
      setStatusUpdatingId(null);
    }
  };

  // Filter & Sort
  const filteredUsers = users
    .filter(u => {
      const matchSearch =
        u.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
        u.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchPath = pathFilter === 'all' || u.current_learning_path === pathFilter;
      const matchStatus = statusFilter === 'all' || u.account_status === statusFilter;
      return matchSearch && matchPath && matchStatus;
    })
    .sort((a, b) => {
      if (sortBy === 'created_desc') {
        return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
      if (sortBy === 'xp_desc') {
        return (b.total_xp || 0) - (a.total_xp || 0);
      }
      if (sortBy === 'level_desc') {
        return (b.user_level || 1) - (a.user_level || 1);
      }
      if (sortBy === 'active_desc') {
        return new Date(b.last_active_at).getTime() - new Date(a.last_active_at).getTime();
      }
      return 0;
    });

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black tracking-tight text-foreground">
            Foydalanuvchilar Boshqaruvi
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Jami {users.length} ta ro'yxatdan o'tgan foydalanuvchi hisoblari va darajalari
          </p>
        </div>
        <button
          onClick={fetchUsers}
          disabled={isLoading}
          className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-2 rounded-xl bg-muted hover:bg-muted/80 text-foreground font-semibold text-xs border border-border transition"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
          <span>Ro'yxatni yangilash</span>
        </button>
      </div>

      {/* Filter and Search Bar */}
      <div className="bg-card border border-border rounded-2xl p-4 shadow-sm flex flex-col md:flex-row items-center gap-3">
        {/* Search Input */}
        <div className="relative flex-1 w-full">
          <Search className="w-4 h-4 text-muted-foreground absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Username yoki Email orqali qidirish..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
          />
        </div>

        {/* Path Filter */}
        <div className="w-full md:w-48">
          <select
            value={pathFilter}
            onChange={(e) => setPathFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
          >
            <option value="all">Barcha yo'nalishlar</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="ai">AI & Data</option>
            <option value="cybersecurity">Kiberxavfsizlik</option>
            <option value="robotics">Robototexnika</option>
          </select>
        </div>

        {/* Status Filter */}
        <div className="w-full md:w-40">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
          >
            <option value="all">Barcha statuslar</option>
            <option value="active">Faol (Active)</option>
            <option value="suspended">To'xtatilgan (Suspended)</option>
            <option value="banned">Bloklangan (Banned)</option>
          </select>
        </div>

        {/* Sort */}
        <div className="w-full md:w-44">
          <select
            value={sortBy}
            onChange={(e: any) => setSortBy(e.target.value)}
            className="w-full px-3 py-2 rounded-xl bg-muted/50 border border-border text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary transition"
          >
            <option value="created_desc">Eng so'nggi ro'yxatdan o'tganlar</option>
            <option value="xp_desc">Eng ko'p XP</option>
            <option value="level_desc">Eng yuqori Daraja</option>
            <option value="active_desc">Oxirgi faollik bo'yicha</option>
          </select>
        </div>
      </div>

      {/* Users Table */}
      <div className="bg-card border border-border rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-muted/50 border-b border-border text-muted-foreground font-mono uppercase text-[10px]">
              <tr>
                <th className="py-3.5 px-4">Talaba</th>
                <th className="py-3.5 px-4">Level & XP</th>
                <th className="py-3.5 px-4">Yo'nalish</th>
                <th className="py-3.5 px-4">Hamroh Lvl</th>
                <th className="py-3.5 px-4">AI Modeli</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-4">Oxirgi Faollik</th>
                <th className="py-3.5 px-4 text-right">Amallar</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-muted-foreground">
                    <RefreshCw className="w-6 h-6 animate-spin mx-auto mb-2 text-primary" />
                    <span>Foydalanuvchilar ma'lumotlari yuklanmoqda...</span>
                  </td>
                </tr>
              ) : filteredUsers.length === 0 ? (
                <tr>
                  <td colSpan={8} className="py-12 text-center text-muted-foreground">
                    <Users className="w-8 h-8 mx-auto mb-2 opacity-40" />
                    <p className="font-semibold text-foreground">Foydalanuvchilar topilmadi</p>
                    <p className="text-[11px] mt-1">Qidiruv yoki filtr mezonlarini o'zgartirib ko'ring.</p>
                  </td>
                </tr>
              ) : (
                filteredUsers.map((u) => {
                  const isSuspended = u.account_status === 'suspended';
                  const dateStr = new Date(u.created_at).toLocaleDateString('uz-UZ', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric'
                  });
                  const lastActiveStr = new Date(u.last_active_at).toLocaleDateString('uz-UZ', {
                    day: 'numeric',
                    month: 'short',
                    hour: '2-digit',
                    minute: '2-digit'
                  });

                  return (
                    <tr
                      key={u.id}
                      className="hover:bg-muted/40 transition cursor-pointer group"
                      onClick={() => navigate(`/admin/users/${u.id}`)}
                    >
                      {/* Name & Email */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-xl bg-primary/10 text-primary flex items-center justify-center font-bold text-xs">
                            {u.username.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="font-bold text-foreground group-hover:text-primary transition">
                                {u.username}
                              </span>
                              {u.role === 'admin' && (
                                <span className="px-1.5 py-0.2 rounded bg-amber-500/10 text-amber-500 border border-amber-500/20 text-[9px] font-mono font-bold">
                                  ADMIN
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-muted-foreground font-mono block">
                              {u.email}
                            </span>
                          </div>
                        </div>
                      </td>

                      {/* Level & XP */}
                      <td className="py-3 px-4">
                        <span className="font-bold text-foreground">Lvl {u.user_level}</span>
                        <span className="text-muted-foreground text-[11px] font-mono block">
                          {u.total_xp.toLocaleString()} XP
                        </span>
                      </td>

                      {/* Path */}
                      <td className="py-3 px-4 capitalize">
                        <span className="px-2 py-0.5 rounded-lg bg-muted text-foreground font-medium text-[11px]">
                          {u.current_learning_path}
                        </span>
                      </td>

                      {/* Companion Level */}
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-1 font-mono text-cyan-500">
                          <Bot className="w-3.5 h-3.5" />
                          <span>Tier {u.companion_level}</span>
                        </div>
                      </td>

                      {/* Selected AI */}
                      <td className="py-3 px-4">
                        <span className="px-2 py-0.5 rounded-lg bg-rose-500/10 text-rose-500 border border-rose-500/20 text-[10px] font-mono font-semibold">
                          {u.selected_ai_model || 'AI Basic'}
                        </span>
                      </td>

                      {/* Status */}
                      <td className="py-3 px-4">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                            u.account_status === 'active'
                              ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20'
                              : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'
                          }`}
                        >
                          {u.account_status}
                        </span>
                      </td>

                      {/* Last Active */}
                      <td className="py-3 px-4 text-muted-foreground font-mono text-[11px]">
                        {lastActiveStr}
                      </td>

                      {/* Actions */}
                      <td className="py-3 px-4 text-right" onClick={(e) => e.stopPropagation()}>
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => navigate(`/admin/users/${u.id}`)}
                            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted transition"
                            title="Batafsil ko'rish"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleToggleStatus(u)}
                            disabled={statusUpdatingId === u.id}
                            className={`p-1.5 rounded-lg transition ${
                              isSuspended
                                ? 'text-emerald-500 hover:bg-emerald-500/10'
                                : 'text-rose-500 hover:bg-rose-500/10'
                            }`}
                            title={isSuspended ? 'Faollashtirish' : 'To\'xtatish (Suspend)'}
                          >
                            {isSuspended ? <CheckCircle className="w-4 h-4" /> : <Ban className="w-4 h-4" />}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
