// ============================================================================
// MYTECH ACADEMY — ADMIN VOICE MANAGEMENT & DIAGNOSTICS PAGE
// Voice Engine Health, Language Matrix, AI Companion Voice Mapping & Diagnostics
// ============================================================================

import React, { useState, useEffect } from 'react';
import {
  Volume2,
  VolumeX,
  Play,
  Square,
  Sparkles,
  Bot,
  Sliders,
  Check,
  AlertCircle,
  Info,
  Radio,
  Cpu,
  ShieldCheck,
  Globe,
  Activity,
  Layers,
  HeartPulse
} from 'lucide-react';
import { voiceManager } from '../../services/voice/voiceManager';
import { VoiceProviderStatus, VoiceDefinition } from '../../types/voice';
import { COMPANION_VOICE_PERSONALITIES } from '../../services/voice/companionVoiceProfiles';
import { SUPPORTED_LANGUAGES } from '../../data/languages/myLangCurriculum';
import { AITierLevel } from '../../types/aiTier';

export const AdminVoicePage: React.FC = () => {
  const [status, setStatus] = useState<VoiceProviderStatus>(() => voiceManager.getProviderStatus());
  const [allVoices, setAllVoices] = useState<VoiceDefinition[]>([]);
  const [testingVoiceId, setTestingVoiceId] = useState<string | null>(null);
  const [selectedLang, setSelectedLang] = useState<string>('uz');

  useEffect(() => {
    voiceManager.getVoices().then(voices => {
      setAllVoices(voices);
      setStatus(voiceManager.getProviderStatus());
    });
  }, []);

  const handleTestVoice = async (voice: VoiceDefinition) => {
    setTestingVoiceId(voice.id);
    await voiceManager.testVoice(voice.id, 'MYTECH ACADEMY Super Admin ovoz tizimi sinovi muvaffaqiyatli.', voice.langCode, 'Expert');
    setTestingVoiceId(null);
  };

  const naturalVoices = allVoices.filter(v => v.isNatural);

  const languagesList = [
    { code: 'uz', name: 'O‘zbek tili', flag: '🇺🇿' },
    ...SUPPORTED_LANGUAGES.map(l => ({ code: l.code, name: l.nameUz, flag: l.flag }))
  ];

  const tiers: AITierLevel[] = ['Basic', 'Standard', 'Advanced', 'Expert', 'Premium'];

  return (
    <div className="space-y-6 pb-12 antialiased">
      {/* Header Banner */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-semibold text-cyan-400">
            <Volume2 className="w-4 h-4" />
            <span>ADMINISTRATOR OVOZ VA AKUSTIKA BOSHQARUVI</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-foreground tracking-tight mt-1">
            Voice System Diagnostics & Mapping
          </h1>
          <p className="text-xs sm:text-sm text-muted-foreground mt-1">
            5 ta AI Companion ovoz xarakterlari, ko‘p tilli nutq sintezi va tabiiy Edge/WebSpeech dvigateli nazorati.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-bold">
            Dvigatel Faol
          </span>
        </div>
      </div>

      {/* 1. Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground font-medium">Jami Aniqlangan Ovozlar</span>
          <div className="text-2xl font-black text-foreground font-mono">{allVoices.length} ta</div>
          <span className="text-[11px] text-cyan-400">Tizim va onlayn kutubxona</span>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground font-medium">Tabiiy / Neural Ovozlar</span>
          <div className="text-2xl font-black text-cyan-400 font-mono">{naturalVoices.length} ta</div>
          <span className="text-[11px] text-muted-foreground">High-Definition Natural</span>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground font-medium">Qo‘llab-quvvatlanuvchi Tillar</span>
          <div className="text-2xl font-black text-purple-400 font-mono">{languagesList.length} ta til</div>
          <span className="text-[11px] text-muted-foreground">MYLANG va O‘zbek tili</span>
        </div>

        <div className="p-4 rounded-2xl bg-card border border-border shadow-sm space-y-1">
          <span className="text-xs text-muted-foreground font-medium">Moliya & Resurs Xarajati</span>
          <div className="text-2xl font-black text-emerald-400 font-mono">0.00 $ (Bepul)</div>
          <span className="text-[11px] text-emerald-400/80">RAM: ~0 MB (OS Native)</span>
        </div>
      </div>

      {/* 2. Companion Voice Mapping Table */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-4">
        <div>
          <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
            <Bot className="w-4 h-4 text-cyan-400" />
            <span>5 Ta AI Companion Ovoz Arxitekturasi va Mappingi</span>
          </h2>
          <p className="text-xs text-muted-foreground">
            Har bir daraja uchun belgilangan xarakter, ohang va modulyatsiya parametrlari.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs text-left">
            <thead>
              <tr className="border-b border-border text-muted-foreground font-mono uppercase text-[10px]">
                <th className="py-2.5 px-3">Daraja</th>
                <th className="py-2.5 px-3">Xarakter Nomi</th>
                <th className="py-2.5 px-3">Arxetip</th>
                <th className="py-2.5 px-3">Jins / Gender</th>
                <th className="py-2.5 px-3">Pitch</th>
                <th className="py-2.5 px-3">Rate</th>
                <th className="py-2.5 px-3">Ohang Xususiyati</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/60">
              {tiers.map((tier) => {
                const p = COMPANION_VOICE_PERSONALITIES[tier];
                return (
                  <tr key={tier} className="hover:bg-muted/30 transition">
                    <td className="py-3 px-3 font-mono font-bold text-cyan-400">Tier {tier}</td>
                    <td className="py-3 px-3 font-bold text-foreground">{p.characterName}</td>
                    <td className="py-3 px-3 text-muted-foreground">{p.archetype}</td>
                    <td className="py-3 px-3 font-mono capitalize">{p.preferredGender}</td>
                    <td className="py-3 px-3 font-mono">{p.basePitch}x</td>
                    <td className="py-3 px-3 font-mono">{p.baseRate}x</td>
                    <td className="py-3 px-3 text-muted-foreground max-w-xs truncate">{p.toneUz}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* 3. Language Coverage & Voice Testing Matrix */}
      <div className="p-6 rounded-3xl bg-card border border-border shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-bold text-foreground flex items-center gap-2">
              <Globe className="w-4 h-4 text-cyan-400" />
              <span>Tillar Bo‘yicha Ovozlar Qamrovi (Coverage Matrix)</span>
            </h2>
            <p className="text-xs text-muted-foreground">
              Tizimdagi mavjud ovozlarni har bir til bo‘yicha tekshiring va sinovdan o‘tkazing.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {languagesList.map(l => (
              <button
                key={l.code}
                onClick={() => setSelectedLang(l.code)}
                className={`px-2.5 py-1 rounded-xl text-xs font-semibold border transition flex items-center gap-1.5 ${
                  selectedLang === l.code
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm'
                    : 'bg-muted/40 text-muted-foreground hover:text-foreground border-border'
                }`}
              >
                <span>{l.flag}</span>
                <span>{l.code.toUpperCase()}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Voices Table for Selected Language */}
        <div className="pt-2">
          {(() => {
            const matches = allVoices.filter(v => v.langCode === selectedLang);
            if (matches.length === 0) {
              return (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-amber-500 text-xs flex items-center gap-2 font-medium">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>
                    Ushbu brauzerda <b>{selectedLang.toUpperCase()}</b> tili uchun tizim ovozi o‘rnatilmagan.
                  </span>
                </div>
              );
            }

            return (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {matches.map(v => (
                  <div key={v.id} className="p-3.5 rounded-2xl bg-muted/20 border border-border flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-foreground text-xs truncate">{v.displayName}</span>
                        {v.isNatural && (
                          <span className="text-[9px] px-1.5 py-0.5 rounded bg-cyan-500/20 text-cyan-400 font-bold border border-cyan-500/30">
                            Natural
                          </span>
                        )}
                      </div>
                      <span className="text-[10px] text-muted-foreground font-mono">
                        {v.lang} • {v.gender} • Provider: {v.provider}
                      </span>
                    </div>

                    <button
                      onClick={() => handleTestVoice(v)}
                      className="p-2 rounded-xl bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 transition shrink-0"
                      title="Sinash"
                    >
                      {testingVoiceId === v.id ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    </button>
                  </div>
                ))}
              </div>
            );
          })()}
        </div>
      </div>

      {/* 4. Privacy & Access Note */}
      <div className="p-4 rounded-2xl bg-muted/40 border border-border text-xs text-muted-foreground flex items-center gap-2.5">
        <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
        <span>
          <b>Maxfiylik himoyasi:</b> Administrator tizim ovozlari va dvigatel holatini to‘liq nazorat qiladi, ammo oddiy talabaning shaxsiy nutq tezligi va shaxsiy tanlagan ovozlarini ruxsatsiz o‘zgartira olmaydi.
        </span>
      </div>
    </div>
  );
};
