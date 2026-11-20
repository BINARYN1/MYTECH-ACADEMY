// ============================================================================
// MYTECH ACADEMY — VOICE PREVIEW CENTER
// Multi-language audition, 5 AI Companion personalities comparison & settings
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
  Globe
} from 'lucide-react';
import { useVoice } from '../../context/VoiceContext';
import { SUPPORTED_LANGUAGES } from '../../data/languages/myLangCurriculum';
import { COMPANION_VOICE_PERSONALITIES } from '../../services/voice/companionVoiceProfiles';
import { VoiceDefinition } from '../../types/voice';
import { AITierLevel } from '../../types/aiTier';

// Platform tillari: O'zbek tili + 8 ta rasmiy jahon tili
const ALL_VOICE_LANGUAGES = [
  {
    code: 'uz',
    nameUz: 'O‘zbek tili',
    nativeName: 'O‘zbekcha',
    flag: '🇺🇿',
    speechCode: 'uz-UZ',
    descriptionUz: 'MYTECH ACADEMY platformasining asosiy milliy tili.'
  },
  ...SUPPORTED_LANGUAGES.map(l => ({
    code: l.code,
    nameUz: l.nameUz,
    nativeName: l.nativeName,
    flag: l.flag,
    speechCode: l.speechCode,
    descriptionUz: l.descriptionUz
  }))
];

export const VoicePreviewCenter: React.FC = () => {
  const {
    isSpeaking,
    isPaused,
    settings,
    updateSettings,
    stop,
    testVoice,
    getVoicesForLanguage,
    providerStatus
  } = useVoice();

  const [selectedLang, setSelectedLang] = useState<string>('uz');
  const [voicesForLang, setVoicesForLang] = useState<VoiceDefinition[]>([]);
  const [testingVoiceId, setTestingVoiceId] = useState<string | null>(null);
  const [testingTier, setTestingTier] = useState<AITierLevel | null>(null);

  // Tanlangan til bo'yicha ovozlarni yuklash
  useEffect(() => {
    let mounted = true;
    getVoicesForLanguage(selectedLang).then(voices => {
      if (mounted) {
        setVoicesForLang(voices);
      }
    });
    return () => {
      mounted = false;
    };
  }, [selectedLang, getVoicesForLanguage]);

  const activeLangMeta = ALL_VOICE_LANGUAGES.find(l => l.code === selectedLang) || ALL_VOICE_LANGUAGES[0];

  const handleAuditionCompanion = async (tier: AITierLevel) => {
    setTestingTier(tier);
    const personality = COMPANION_VOICE_PERSONALITIES[tier];
    const phrase = personality.samplePhrases[selectedLang] || personality.samplePhrases.uz || personality.samplePhrases.en;

    const chosenVoiceId = settings.preferredVoiceIdByLang[selectedLang] || voicesForLang[0]?.id || '';
    await testVoice(chosenVoiceId, phrase, selectedLang, tier);
    setTestingTier(null);
  };

  const handleAuditionSingleVoice = async (voice: VoiceDefinition) => {
    setTestingVoiceId(voice.id);
    const phrase = COMPANION_VOICE_PERSONALITIES.Basic.samplePhrases[selectedLang] || 'Salom, MYTECH ACADEMY ovoz tizimi faol.';
    await testVoice(voice.id, phrase, selectedLang, 'Basic');
    setTestingVoiceId(null);
  };

  const tiersList: AITierLevel[] = ['Basic', 'Standard', 'Advanced', 'Expert', 'Premium'];

  return (
    <div className="space-y-6">
      
      {/* 1. Provider Status Banner */}
      <div className="p-5 rounded-2xl bg-card border border-border shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center font-bold">
            <Volume2 className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-foreground">
                Tabiiy Ovoz Muhiti: {providerStatus.providerType === 'browser_speech' ? 'Web Speech & Edge Natural' : 'AI Voice Engine'}
              </h3>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 font-semibold font-mono">
                100% BEPUL
              </span>
            </div>
            <p className="text-xs text-muted-foreground mt-0.5">
              {providerStatus.details} • RAM sarfi: <span className="font-mono text-cyan-400">{providerStatus.ramUsageEstimate}</span>
            </p>
          </div>
        </div>

        {/* Global Stop Button */}
        {isSpeaking && (
          <button
            onClick={stop}
            className="px-3.5 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-500 border border-rose-500/30 text-xs font-bold transition flex items-center gap-1.5 animate-pulse"
          >
            <Square className="w-3.5 h-3.5 fill-current" />
            <span>Ovozni To‘xtatish</span>
          </button>
        )}
      </div>

      {/* 2. Language Selector Pills */}
      <div className="space-y-2">
        <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1.5">
          <Globe className="w-3.5 h-3.5 text-cyan-400" />
          <span>Ovoz Tilini Tanlang (Mavjud MYTECH Tillari)</span>
        </label>
        <div className="flex flex-wrap gap-2">
          {ALL_VOICE_LANGUAGES.map((lang) => {
            const isSelected = selectedLang === lang.code;
            return (
              <button
                key={lang.code}
                onClick={() => setSelectedLang(lang.code)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all flex items-center gap-2 ${
                  isSelected
                    ? 'bg-primary text-primary-foreground border-primary shadow-sm scale-105'
                    : 'bg-card text-muted-foreground hover:text-foreground border-border hover:bg-muted/50'
                }`}
              >
                <span>{lang.flag}</span>
                <span>{lang.nameUz}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. Missing Voice Warning Notice (if applicable) */}
      {voicesForLang.length === 0 && (
        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-500 text-xs space-y-1.5">
          <div className="flex items-center gap-2 font-bold text-sm">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>Brauzeringizda {activeLangMeta.nameUz} ({activeLangMeta.speechCode}) uchun o‘rnatilgan ovoz topilmadi</span>
          </div>
          <p className="text-muted-foreground leading-relaxed">
            Qoidamizga ko‘ra, tizim bu tilni boshqa til ovozi bilan noto‘g‘ri o‘qitishga majburlamaydi. 
            {selectedLang === 'uz' ? (
              <span className="block mt-1 text-foreground font-medium">
                💡 Maslahat: Microsoft Edge brauzeridan foydalansangiz, uning ichida bepul <b>"Microsoft Madina Online (Natural)"</b> va <b>"Microsoft Sardor Online (Natural)"</b> tabiiy o‘zbekcha ovozlari avtomatik ishlaydi!
              </span>
            ) : (
              <span className="block mt-1 text-foreground font-medium">
                💡 Maslahat: Operatsion tizimingiz sozlamalaridan ushbu til paketini o‘rnatishingiz yoki boshqa tilni tanlashingiz mumkin.
              </span>
            )}
          </p>
        </div>
      )}

      {/* 4. Detected Voices for Selected Language */}
      {voicesForLang.length > 0 && (
        <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
              <span>{activeLangMeta.nameUz} uchun aniqlangan tizim ovozlari ({voicesForLang.length} ta)</span>
            </h3>
            <span className="text-[11px] text-muted-foreground">
              Tinglash uchun mikrofonni bosing
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {voicesForLang.map((voice) => {
              const isPreferred = settings.preferredVoiceIdByLang[selectedLang] === voice.id;
              const isPlayingThis = isSpeaking && testingVoiceId === voice.id;

              return (
                <div
                  key={voice.id}
                  className={`p-3 rounded-xl border transition flex items-center justify-between gap-3 ${
                    isPreferred
                      ? 'bg-cyan-500/10 border-cyan-500/50'
                      : 'bg-muted/30 border-border hover:bg-muted/60'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-bold text-foreground truncate">{voice.displayName}</span>
                      {voice.isNatural && (
                        <span className="text-[9px] px-1.5 py-0.2 rounded-full bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-bold uppercase">
                          Natural
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      {voice.gender === 'female' ? 'Ayol ovozi' : voice.gender === 'male' ? 'Erkak ovozi' : 'Neytral'} • {voice.lang}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      onClick={() => handleAuditionSingleVoice(voice)}
                      className="p-2 rounded-lg bg-cyan-500/15 hover:bg-cyan-500/25 text-cyan-400 transition"
                      title="Ovoz namunasini tinglash"
                    >
                      {isPlayingThis ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    </button>

                    <button
                      onClick={() => {
                        updateSettings({
                          preferredVoiceIdByLang: {
                            ...settings.preferredVoiceIdByLang,
                            [selectedLang]: voice.id
                          }
                        });
                      }}
                      className={`px-2 py-1 rounded-lg text-[11px] font-bold border transition ${
                        isPreferred
                          ? 'bg-cyan-500 text-slate-950 border-cyan-400'
                          : 'bg-muted border-border text-muted-foreground hover:text-foreground'
                      }`}
                    >
                      {isPreferred ? 'Asosiy' : 'Tanlash'}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* 5. Five AI Companion Personalities Comparison */}
      <div className="space-y-3">
        <div>
          <h3 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-cyan-400" />
            <span>5 Ta AI Companion Ovoz Shaxsiyatlari ({activeLangMeta.nameUz}da Tinglash)</span>
          </h3>
          <p className="text-xs text-muted-foreground">
            Har bir sun’iy intellekt darajasi o‘ziga xos intonatsiya, tezlik va xarakterga ega.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-3">
          {tiersList.map((tier) => {
            const personality = COMPANION_VOICE_PERSONALITIES[tier];
            const isPlayingThisTier = isSpeaking && testingTier === tier;

            const tierBadgeColors: Record<AITierLevel, string> = {
              Basic: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
              Standard: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
              Advanced: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/30',
              Expert: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
              Premium: 'bg-purple-500/15 text-purple-400 border-purple-500/30'
            };

            return (
              <div
                key={tier}
                className="p-4 rounded-2xl bg-card border border-border shadow-sm flex flex-col justify-between space-y-3 hover:border-cyan-500/40 transition"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className={`text-[10px] font-mono px-2 py-0.5 rounded-full border font-bold ${tierBadgeColors[tier]}`}>
                      Tier {tier}
                    </span>
                    <span className="text-[10px] text-muted-foreground font-mono">
                      {personality.preferredGender === 'female' ? 'Ayol' : 'Erkak'}
                    </span>
                  </div>

                  <div>
                    <h4 className="text-sm font-black text-foreground">
                      {personality.characterName}
                    </h4>
                    <p className="text-[11px] text-cyan-400 font-semibold mt-0.5">
                      {personality.archetype}
                    </p>
                  </div>

                  <p className="text-[11px] text-muted-foreground leading-relaxed line-clamp-3">
                    {personality.toneUz}
                  </p>
                </div>

                <div className="pt-2 border-t border-border/60 flex items-center justify-between">
                  <div className="text-[10px] font-mono text-muted-foreground">
                    Pitch: {personality.basePitch} • Rate: {personality.baseRate}
                  </div>

                  <button
                    onClick={() => handleAuditionCompanion(tier)}
                    disabled={voicesForLang.length === 0}
                    className="p-2 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground disabled:opacity-30 disabled:cursor-not-allowed transition shadow-sm"
                    title={`${personality.characterName} ovozini tinglash`}
                  >
                    {isPlayingThisTier ? (
                      <Square className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 6. Voice Sliders & Tuning Controls */}
      <div className="p-5 rounded-2xl bg-card border border-border shadow-sm space-y-4">
        <h3 className="text-xs font-bold text-foreground uppercase tracking-wider flex items-center gap-1.5">
          <Sliders className="w-4 h-4 text-cyan-400" />
          <span>Ovoz Parametrlarini Moslashtirish (Shaxsiy Profilingizda Saqlanadi)</span>
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Speed Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-foreground">Nutq Tezligi (Rate)</span>
              <span className="font-mono text-cyan-400 font-bold">{settings.rate}x</span>
            </div>
            <input
              type="range"
              min="0.75"
              max="1.4"
              step="0.05"
              value={settings.rate}
              onChange={(e) => updateSettings({ rate: parseFloat(e.target.value) })}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>Sokin (0.75x)</span>
              <span>Standart (1.0x)</span>
              <span>Tezkor (1.4x)</span>
            </div>
          </div>

          {/* Pitch Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-foreground">Ovoz Balandligi (Pitch)</span>
              <span className="font-mono text-cyan-400 font-bold">{settings.pitch}x</span>
            </div>
            <input
              type="range"
              min="0.8"
              max="1.2"
              step="0.05"
              value={settings.pitch}
              onChange={(e) => updateSettings({ pitch: parseFloat(e.target.value) })}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>Chuqur (0.8x)</span>
              <span>Tabiiy (1.0x)</span>
              <span>Baland (1.2x)</span>
            </div>
          </div>

          {/* Volume Slider */}
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="font-semibold text-foreground">Ovoz Qattiqligi (Volume)</span>
              <span className="font-mono text-cyan-400 font-bold">{Math.round(settings.volume * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.1"
              max="1.0"
              step="0.05"
              value={settings.volume}
              onChange={(e) => updateSettings({ volume: parseFloat(e.target.value) })}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-muted-foreground">
              <span>Past (10%)</span>
              <span>O‘rta (50%)</span>
              <span>Maksimal (100%)</span>
            </div>
          </div>
        </div>

        {/* Auto Speak Toggle */}
        <div className="pt-3 border-t border-border flex items-center justify-between">
          <div>
            <div className="text-xs font-bold text-foreground">AI Javob Berganda Avtomatik Ovozli O‘qish</div>
            <p className="text-[11px] text-muted-foreground">
              Yoniq bo‘lsa, AI har safar javob qaytarganida darhol ovozli ijro etiladi.
            </p>
          </div>

          <button
            onClick={() => updateSettings({ autoSpeak: !settings.autoSpeak })}
            className={`w-12 h-6 rounded-full transition-colors relative p-0.5 ${
              settings.autoSpeak ? 'bg-cyan-500' : 'bg-muted border border-border'
            }`}
          >
            <div
              className={`w-5 h-5 rounded-full bg-white transition-transform ${
                settings.autoSpeak ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>
    </div>
  );
};
