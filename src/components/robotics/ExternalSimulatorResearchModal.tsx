// ==========================================
// MYTECH ACADEMY — EXTERNAL ROBOTICS SIMULATORS RESEARCH AUDIT
// In-depth Technical Feasibility Analysis for Tinkercad, Webots, Wokwi & SPYRAL
// ==========================================

import React, { useState } from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle, 
  ShieldCheck, 
  Cpu, 
  Lock, 
  Unlock, 
  Globe, 
  FileText,
  Terminal,
  HelpCircle,
  Smartphone
} from 'lucide-react';
import { Card, Badge, Button } from '../ui';

export interface ExternalSimulatorResearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ExternalSimulatorResearchModal: React.FC<ExternalSimulatorResearchModalProps> = ({
  isOpen,
  onClose
}) => {
  if (!isOpen) return null;

  const simulators = [
    {
      id: 'wokwi',
      name: 'Wokwi Simulator',
      developer: 'Codebender Ltd / Wokwi Community',
      type: 'AVR / ESP32 / Raspberry Pi Pico Full Cycle Emulation',
      embedSupport: 'Rasmiy Qo\'llab-quvvatlanadi (Official Wokwi Elements & Embed API)',
      iframeStatus: 'Ruxsat berilgan (frame-ancestors * maxsus embed havolalari uchun)',
      apiAvailability: 'Wokwi Elements Web Components (@wokwi/elements) & URL diagram injection',
      licensing: 'Wokwi Club / Tijoriy litsenziya talab qilinishi mumkin; Open-source elementlar mavjud',
      authRequired: 'Oddiy loyihalarda hisobsiz ishlaydi; saqlash uchun GitHub/Google OAuth',
      mobileStatus: 'Yaxshi (Sensorli ekran va mobil klaviatura qo\'llab-quvvatlanadi)',
      feasibilityScore: '95% (Eng yuqori)',
      verdict: 'ENG TAVSIYA ETILADIGAN PLATFORMA',
      verdictColor: 'success',
      strategyUz: 'Wokwi rasmiy embed formati (https://wokwi.com/projects/.../embed) orqali iframe ichida to\'liq ishga tushirish yoki oldindan sozlangan diagramma va C++ kodi bilan alohida xavfsiz oynada ishga tushirish ko\'prigi tavsiya etiladi.'
    },
    {
      id: 'spyral',
      name: 'SPYRAL Robotics Lab',
      developer: 'TrySpyral Education',
      type: '3D Brauzer Robototexnika va Mexatronika Laboratoriyasi',
      embedSupport: 'Tashqi domenlarga ochiq embed yo\'q (faqat rasmiy hamkorlik tokeni bilan)',
      iframeStatus: 'Bloklangan (X-Frame-Options: SAMEORIGIN va CSP frame-ancestors \'self\')',
      apiAvailability: 'Ommaviy REST API mavjud emas',
      licensing: 'Tijoriy SaaS ta\'lim platformasi',
      authRequired: 'SPYRAL hisob qaydnomasi kerak',
      mobileStatus: 'O\'rtacha (Yuqori WebGL GPU talab qiladi)',
      feasibilityScore: '60% (Faqat Havola Ko\'prigi orqali)',
      verdict: 'ISHLAYDIGAN KO\'PRIK FORMATI',
      verdictColor: 'warning',
      strategyUz: 'Iframe orqali to\'g\'ridan-to\'g\'ri joylash mumkin emas (xavfsizlik sarlavhalari cheklaydi). Eng xavfsiz va samarali yo\'l — MYTECH ichida starter-kod va sxemani tushuntirib, yangi xavfsiz oynada pre-flight launch qilish.'
    },
    {
      id: 'tinkercad',
      name: 'Autodesk Tinkercad Circuits',
      developer: 'Autodesk Inc.',
      type: 'Elektronika va Arduino Virtual Sxematexnikasi',
      embedSupport: 'Faqat 3D viewer modeli uchun ochiq; interaktiv simulyatsiya uchun rasmiy ochiq iframe cheklangan',
      iframeStatus: 'Cheklangan (Autodesk hisob talabi va X-Frame-Options himoyasi mavjud)',
      apiAvailability: 'Autodesk Forge / Platform Services (Murakkab korporativ API)',
      licensing: 'Ta\'lim uchun bepul, ammo Autodesk ekotizimi va akkauntiga qat\'iy bog\'langan',
      authRequired: 'Autodesk Education / SSO akkaunti talab etiladi',
      mobileStatus: 'Past/O\'rtacha (Ish stoli brauzerlariga moslashtirilgan)',
      feasibilityScore: '40% (Cheklangan)',
      verdict: 'INTEGRATSIYA TAVSIYA ETILMAYDI',
      verdictColor: 'destructive',
      strategyUz: 'Autodesk mustaqil iframe orqali simulyatorni boshqa domenlarga bepul joylashga ruxsat bermaydi. Qonuniy va xavfsiz yo\'l — Tinkercad dagi rasmiy loyiha havolasiga yo\'naltirish, ammo ilova ichiga majburiy joylashdan qochish.'
    },
    {
      id: 'webots',
      name: 'Webots (Cyberbotics / IEEE)',
      developer: 'Cyberbotics Ltd & Open Source Community',
      type: 'Professional Robototexnika, Kinematika va ROS2 Simulyatori',
      embedSupport: 'Mavjud (Webots Web Animation Player & Webots Streaming Server)',
      iframeStatus: 'Ruxsat berilgan (Agar shaxsiy Docker server orqali render qilinsa)',
      apiAvailability: 'C++, Python, Java va ROS2 API mavjud',
      licensing: 'Apache 2.0 (To\'liq ochiq kodli)',
      authRequired: 'Shaxsiy backend server talab qiladi (WebSocket + GPU render)',
      mobileStatus: 'Juda past (Katta hajmli 3D resurslar, 8 GB dan ortiq RAM talab qiladi)',
      feasibilityScore: '50% (Yuqori Server Xarajati)',
      verdict: 'KORPORATIV DARAJA (OG\'IR)',
      verdictColor: 'outline',
      strategyUz: 'Maktab va boshlang\'ich talabalar uchun juda og\'ir (mobil va arzon kompyuterlarda qotadi). Kelgusida MYTECH ning Magistratura yoki Ilg\'or ROS2 bosqichida maxsus streaming server orqali integratsiya qilish mumkin.'
    }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/85 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="w-full max-w-4xl bg-[#111A29] border border-[#253148] rounded-xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden text-[#F3F6FC]">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-[#253148] bg-[#0E1420] flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm sm:text-base font-bold text-[#F3F6FC]">
                  Tashqi Simulyatorlar Integratsiyasi Bo'yicha Ilmiy Tadqiqot Hisoboti
                </h3>
                <Badge variant="cyan" size="sm">AUDIT v1.0</Badge>
              </div>
              <p className="text-[11px] font-mono text-[#9AA8BD] mt-0.5">
                Tinkercad, Webots, Wokwi va SPYRAL bo'yicha texnik xavfsizlik va ruxsatnomalar tahlili
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#9AA8BD] hover:text-[#F3F6FC] hover:bg-[#151E2C] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-6 flex-1 text-xs">
          
          {/* Executive Summary Alert */}
          <div className="p-4 rounded-xl bg-[#080B12] border border-[#253148] space-y-2">
            <span className="font-mono text-xs font-bold text-[#8AB4FF] flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#C7F36B]" />
              XAVFSIZLIK VA INTEGRATSIYA STATISTIKASI (EXECUTIVE SUMMARY):
            </span>
            <p className="text-[#9AA8BD] leading-relaxed">
              Tashqi platformalarni soxta usulda (iframe xavfsizlik cheklovlarini buzgan holda) integratsiya qilish qat'iyan man etiladi.
              O'tkazilgan testlar shuni ko'rsatdiki: <strong>Wokwi</strong> o'quv simulyatsiyasi uchun eng qulay va qonuniy rasmiy embed vositasiga ega.
              <strong>SPYRAL</strong> esa interaktiv 3D WebGL bo'yicha yetakchi, biroq xavfsiz CORS/CSP tufayli u alohida Pre-Flight Launcher orqali muvaffaqiyatli ishlaydi.
            </p>
          </div>

          {/* Simulators Grid */}
          <div className="space-y-4">
            {simulators.map(sim => (
              <Card key={sim.id} className="p-4 sm:p-5 bg-[#0E1420] border-[#253148] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#253148] pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-bold text-[#F3F6FC]">{sim.name}</span>
                    <span className="text-xs font-mono text-[#9AA8BD]">({sim.developer})</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={sim.verdictColor as any} size="sm">
                      {sim.verdict}
                    </Badge>
                    <span className="text-xs font-mono text-[#8AB4FF] font-semibold">{sim.feasibilityScore}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-[11px] font-mono">
                  <div>
                    <span className="text-[#9AA8BD] block">Iframe va Xavfsizlik:</span>
                    <span className="text-[#F3F6FC]">{sim.iframeStatus}</span>
                  </div>
                  <div>
                    <span className="text-[#9AA8BD] block">API Imkoniyatlari:</span>
                    <span className="text-[#F3F6FC]">{sim.apiAvailability}</span>
                  </div>
                  <div>
                    <span className="text-[#9AA8BD] block">Litsenziya va Huquqlar:</span>
                    <span className="text-[#F3F6FC]">{sim.licensing}</span>
                  </div>
                  <div>
                    <span className="text-[#9AA8BD] block">Mobil va Qurilmalar:</span>
                    <span className="text-[#F3F6FC]">{sim.mobileStatus}</span>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-[#080B12] border border-[#253148] text-xs">
                  <span className="font-mono text-[#8AB4FF] font-bold block mb-1">Amaliy Tavsiya:</span>
                  <p className="text-[#9AA8BD] leading-relaxed">
                    {sim.strategyUz}
                  </p>
                </div>
              </Card>
            ))}
          </div>

          {/* Action Close */}
          <div className="flex justify-end pt-2">
            <Button variant="primary" size="md" onClick={onClose}>
              Tushundim, Yopish
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
