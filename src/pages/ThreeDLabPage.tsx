import React from 'react';
import { TechLabShowroom } from '../components/3d/TechLabShowroom';
import { Zap, Cpu, Sparkles, Box } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import { PageHeader, Card, Button } from '../components/ui';

export const ThreeDLabPage: React.FC = () => {
  const { performanceMode, togglePerformanceMode } = useTheme();

  return (
    <div className="space-y-6 pb-12">
      {/* Header */}
      <PageHeader
        badge="REAL-TIME THREE.JS + WEBGL LABORATORIYASI"
        badgeVariant="cyan"
        title="3D Texnologik Laboratoriya"
        description="Har bir IT yo'nalishi uchun haqiqiy 3D geometriya, kamera va yorug'likka ega interaktiv modellar. Sichqoncha orqali 360° aylantiring va obyektlar bilan muloqot qiling."
        actions={
          <Button
            variant="outline"
            size="sm"
            onClick={togglePerformanceMode}
            icon={<Cpu className="w-4 h-4 text-primary" />}
            className="font-mono text-xs"
          >
            Rejim: {performanceMode === 'eco' ? 'Eco (Tejamkor)' : 'HD 60FPS (Ultra)'}
          </Button>
        }
      />

      {/* Main 3D Lab Showroom */}
      <Card className="overflow-hidden p-3 bg-card shadow-sm">
        <TechLabShowroom initialScene="frontend" />
      </Card>

      {/* 3D Capabilities Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-1">
        <Card className="p-4 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-primary/10 text-primary flex items-center justify-center">
            <Box className="w-4 h-4" />
          </div>
          <h3 className="text-xs sm:text-sm font-bold text-foreground">Haqiqiy 3D Geometriya</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            CSS transform yoki 2D rasmlar emas. Three.js va React Three Fiber orqali hisoblanuvchi haqiqiy mesh, vertex, kamera va materiallar.
          </p>
        </Card>

        <Card className="p-4 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-ai/10 text-ai flex items-center justify-center">
            <Cpu className="w-4 h-4" />
          </div>
          <h3 className="text-xs sm:text-sm font-bold text-foreground">FPS va Tejamkorlik Nazorati</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Past quvvatli kompyuterlarda ham qotmasdan ishlashi uchun moslashuvchan DPR (Device Pixel Ratio) va Eco rejimi o'rnatilgan.
          </p>
        </Card>

        <Card className="p-4 space-y-2">
          <div className="w-8 h-8 rounded-lg bg-success/10 text-success flex items-center justify-center">
            <Sparkles className="w-4 h-4" />
          </div>
          <h3 className="text-xs sm:text-sm font-bold text-foreground">Mavzuni Vizual Tushunish</h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            Neyron tarmoqlar qanday ishlashi, serverda ma'lumotlar uzatilishi va arxitektura oqimini fazoviy ko'rinishda o'rganing.
          </p>
        </Card>
      </div>
    </div>
  );
};
