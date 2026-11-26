// ==========================================
// MYTECH ACADEMY — DEDICATED WOKWI WORKSPACE & EMBED ENGINE
// Official Wokwi Embed API Integration with Starter Templates & External Bridge
// ==========================================

import React, { useState } from 'react';
import { 
  Cpu, 
  ExternalLink, 
  Copy, 
  Check, 
  RotateCcw, 
  ShieldCheck, 
  AlertTriangle, 
  Play, 
  Code2, 
  Layers, 
  Info,
  Maximize2,
  Terminal,
  RefreshCw
} from 'lucide-react';
import { Card, Badge, Button } from '../ui';
import { useToast } from '../../context/ModalContext';

export interface WokwiTemplate {
  id: string;
  titleUz: string;
  mcu: 'arduino' | 'esp32';
  embedUrl: string;
  externalUrl: string;
  descUz: string;
  starterCode: string;
  schematicUz: string;
}

export const WOKWI_TEMPLATES: WokwiTemplate[] = [
  {
    id: 'tmpl-obstacle-robot',
    titleUz: '1. HC-SR04 Ultratovush To\'siqdan Qochuvchi Robot',
    mcu: 'arduino',
    embedUrl: 'https://wokwi.com/projects/new/arduino-uno?embed=1',
    externalUrl: 'https://wokwi.com/projects/new/arduino-uno',
    descUz: 'Arduino Uno + HC-SR04 ultratovush datchigi + L298N motor drayveri simulyatsiyasi.',
    schematicUz: 'Trig -> Pin 9, Echo -> Pin 10, Motor Left PWM -> Pin 5, Motor Right PWM -> Pin 6, IN1-4 -> Pin 7, 8, 11, 12',
    starterCode: `// MYTECH ACADEMY — WOKWI ROBOT TEST
#define TRIG_PIN 9
#define ECHO_PIN 10
#define MOTOR_L_PWM 5
#define MOTOR_R_PWM 6
#define IN1 7
#define IN2 8

void setup() {
  Serial.begin(9600);
  pinMode(TRIG_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  pinMode(MOTOR_L_PWM, OUTPUT);
  pinMode(MOTOR_R_PWM, OUTPUT);
  pinMode(IN1, OUTPUT);
  pinMode(IN2, OUTPUT);
  Serial.println("Robot tizimi ishga tushdi!");
}

void loop() {
  digitalWrite(TRIG_PIN, LOW);
  delayMicroseconds(2);
  digitalWrite(TRIG_PIN, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG_PIN, LOW);
  
  long duration = pulseIn(ECHO_PIN, HIGH);
  long distance = (duration * 0.0343) / 2;
  
  Serial.print("Masofa: ");
  Serial.print(distance);
  Serial.println(" sm");
  
  if (distance < 25) {
    analogWrite(MOTOR_L_PWM, 0);
    analogWrite(MOTOR_R_PWM, 0);
    Serial.println("TO'SIQ! To'xtash buyrug'i.");
  } else {
    analogWrite(MOTOR_L_PWM, 200);
    analogWrite(MOTOR_R_PWM, 200);
    digitalWrite(IN1, HIGH);
    digitalWrite(IN2, LOW);
  }
  delay(150);
}`
  },
  {
    id: 'tmpl-servo-sweep',
    titleUz: '2. Servo Motor Radari (Ultrasonic Pan/Tilt)',
    mcu: 'arduino',
    embedUrl: 'https://wokwi.com/projects/new/arduino-uno?embed=1',
    externalUrl: 'https://wokwi.com/projects/new/arduino-uno',
    descUz: 'Arduino Uno + SG90 / MG996R servo motorining 0° dan 180° gacha burchak ostida skanerlashi.',
    schematicUz: 'Servo Signal Pin -> Pin 9 (PWM), VCC -> 5V, GND -> GND',
    starterCode: `#include <Servo.h>
Servo myServo;

void setup() {
  myServo.attach(9);
  Serial.begin(9600);
  Serial.println("Servo Radar faollashtirildi.");
}

void loop() {
  for (int pos = 0; pos <= 180; pos += 10) {
    myServo.write(pos);
    delay(40);
  }
  for (int pos = 180; pos >= 0; pos -= 10) {
    myServo.write(pos);
    delay(40);
  }
}`
  },
  {
    id: 'tmpl-esp32-iot',
    titleUz: '3. ESP32 Wi-Fi & Bluetooth Smart Node',
    mcu: 'esp32',
    embedUrl: 'https://wokwi.com/projects/new/esp32?embed=1',
    externalUrl: 'https://wokwi.com/projects/new/esp32',
    descUz: 'ESP32 Dual Core mikrokontrollerida Wi-Fi telemetriya va analog datchiklarni o\'qish.',
    schematicUz: 'LED / NeoPixel -> GPIO 2, LDR Sensor -> GPIO 34 (ADC1)',
    starterCode: `#include <WiFi.h>

void setup() {
  Serial.begin(115200);
  pinMode(2, OUTPUT);
  Serial.println("ESP32 IoT Node ishga tushdi!");
  Serial.println("Wi-Fi tarmoqlari skanerlanmoqda...");
  WiFi.mode(WIFI_STA);
  WiFi.disconnect();
  delay(100);
}

void loop() {
  digitalWrite(2, HIGH);
  delay(500);
  digitalWrite(2, LOW);
  delay(500);
  int n = WiFi.scanNetworks();
  Serial.printf("%d ta Wi-Fi topildi\\n", n);
  delay(4000);
}`
  }
];

export const WokwiWorkspace: React.FC = () => {
  const showToast = useToast();
  const [selectedTemplate, setSelectedTemplate] = useState<WokwiTemplate>(WOKWI_TEMPLATES[0]);
  const [copied, setCopied] = useState(false);
  const [iframeError, setIframeError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(selectedTemplate.starterCode);
      setCopied(true);
      showToast('C++ kodi xotiraga nusxalandi!', 'success');
      setTimeout(() => setCopied(false), 2000);
    } catch (_) {}
  };

  const handleLaunchExternal = () => {
    window.open(selectedTemplate.externalUrl, '_blank', 'noopener,noreferrer');
    showToast('Wokwi yangi oynada ochildi', 'info');
  };

  return (
    <Card className="p-5 sm:p-6 bg-[#111A29] border-[#253148] space-y-6">
      {/* Workspace Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-[#8AB4FF]/10 text-[#8AB4FF] flex items-center justify-center font-bold">
            <Cpu className="w-4 h-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold text-[#F3F6FC]">
                Wokwi Rasmiy Hardware Simulyator Ish Maydoni
              </span>
              <Badge variant="cyan" size="sm">
                OFFICIAL EMBED API
              </Badge>
            </div>
            <span className="text-[11px] font-mono text-[#9AA8BD]">
              Arduino Uno va ESP32 to'liq davrli elektronika va C++ emulyatori
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={handleCopyCode}
            icon={copied ? <Check className="w-3.5 h-3.5 text-[#C7F36B]" /> : <Copy className="w-3.5 h-3.5" />}
          >
            {copied ? 'Kodni Nusxalash' : 'Starter Kodni Olish'}
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleLaunchExternal}
            icon={<ExternalLink className="w-3.5 h-3.5" />}
          >
            Tashqi Oynada Ochish
          </Button>
        </div>
      </div>

      {/* Template Chooser Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 text-xs font-mono">
        <span className="text-[#9AA8BD] text-[11px] shrink-0 font-bold uppercase">Stablonlar:</span>
        {WOKWI_TEMPLATES.map(t => (
          <button
            key={t.id}
            type="button"
            onClick={() => {
              setSelectedTemplate(t);
              setReloadKey(prev => prev + 1);
            }}
            className={`px-3 py-1.5 rounded-lg border whitespace-nowrap transition-all ${
              selectedTemplate.id === t.id
                ? 'bg-[#151E2C] border-[#8AB4FF] text-[#8AB4FF] font-bold'
                : 'bg-[#0E1420] border-[#253148] text-[#9AA8BD] hover:text-[#F3F6FC]'
            }`}
          >
            {t.titleUz.split(':')[0]}
          </button>
        ))}
      </div>

      {/* Template Info & Pin Schematic Bar */}
      <div className="p-3.5 rounded-xl bg-[#080B12] border border-[#253148] flex flex-col md:flex-row md:items-center justify-between gap-3 text-xs font-mono">
        <div>
          <span className="font-bold text-[#F3F6FC]">{selectedTemplate.titleUz}</span>
          <p className="text-[11px] text-[#9AA8BD] mt-0.5">{selectedTemplate.descUz}</p>
        </div>
        <div className="text-[11px] text-[#8AB4FF] bg-[#111A29] px-3 py-1.5 rounded-lg border border-[#253148] shrink-0">
          📍 {selectedTemplate.schematicUz}
        </div>
      </div>

      {/* Main Iframe Embed Container */}
      <div className="h-[460px] sm:h-[520px] rounded-xl bg-[#080B12] border border-[#253148] overflow-hidden relative">
        <iframe
          key={reloadKey}
          title="Wokwi Embedded Simulator"
          src={selectedTemplate.embedUrl}
          sandbox="allow-scripts allow-same-origin allow-forms allow-modals allow-popups"
          className="w-full h-full border-none"
          onError={() => setIframeError(true)}
        />

        {/* Fallback Overlay if browser blocks iframe */}
        {iframeError && (
          <div className="absolute inset-0 bg-[#0E1420]/95 flex flex-col items-center justify-center p-6 text-center space-y-3 text-xs">
            <AlertTriangle className="w-8 h-8 text-amber-400" />
            <h4 className="text-sm font-bold text-[#F3F6FC]">
              Iframe Xavfsizlik Siyosati (Cross-Origin) Cheklovi
            </h4>
            <p className="text-[#9AA8BD] max-w-md">
              Brauzeringiz uchinchi tomon iframe cookies yoki CSP cheklovlari sababli simulyatorni to'g'ridan-to'g'ri ko'rsatmasligi mumkin.
              Simulyatsiyani bemalol yangi xavfsiz oynada ishga tushirishingiz mumkin.
            </p>
            <Button
              variant="primary"
              size="md"
              onClick={handleLaunchExternal}
              icon={<ExternalLink className="w-4 h-4" />}
            >
              Wokwi ni Yangi Oynada Ochish
            </Button>
          </div>
        )}
      </div>

      {/* Educational Footer Note */}
      <div className="p-3.5 rounded-lg bg-[#0E1420] border border-[#253148] text-xs text-[#9AA8BD] flex items-center justify-between">
        <span className="flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4 text-[#C7F36B]" />
          <span>Wokwi Rasmiy Embed API orqali ishlamoqda. Loyihani saqlash va simulyatsiya qilish mutlaqo bepul.</span>
        </span>
        <button
          type="button"
          onClick={() => setReloadKey(prev => prev + 1)}
          className="text-[#8AB4FF] hover:underline flex items-center gap-1 text-[11px] font-mono shrink-0 ml-3"
        >
          <RefreshCw className="w-3 h-3" />
          <span>Qayta Yuklash</span>
        </button>
      </div>
    </Card>
  );
};
