export interface RoboticsProject {
  id: string;
  name: string;
  robotType: '2WD Mobile Rover' | 'Line Follower' | 'Obstacle Avoidance Car' | 'Robotic Arm 4-DOF' | 'ESP32 IoT Rover' | 'MicroPython Robot' | 'Custom Prototype';
  description: string;
  lessonId?: string;
  lessonTitle?: string;
  simulatorUrl?: string;
  simulatorPlatform: 'wokwi' | 'spyral' | 'internal_3d';
  status: 'draft' | 'in_progress' | 'completed' | 'verified';
  lastUpdated: string;
  createdAt: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  tags: string[];
  codeSnippet: string;
  schematicSummary: string;
}

export const DEFAULT_ROBOTICS_PROJECTS: RoboticsProject[] = [
  {
    id: 'proj-rob-01',
    name: 'Smart Line Follower Robot (2-IR Array)',
    robotType: 'Line Follower',
    description: 'Ikki dona infraqizil (IR) sensor yordamida qora chiziqni yo\'qotmasdan avtonom harakatlanuvchi differentsial robot.',
    lessonId: 'rob-06',
    lessonTitle: '6. Chiziq Bo\'ylab Harakatlanuvchi Robot',
    simulatorUrl: 'https://wokwi.com/projects/new/arduino-uno',
    simulatorPlatform: 'wokwi',
    status: 'in_progress',
    lastUpdated: '2026-11-26',
    createdAt: '2026-11-20',
    difficulty: 'Intermediate',
    tags: ['Arduino', 'L298N', 'TCRT5000', 'IR Sensors'],
    schematicSummary: 'Arduino Uno + L298N + 2x TCRT5000 IR + 2x DC TT Motors + 7.4V Li-ion',
    codeSnippet: `// Line Follower Starter Code
const int S_LEFT = A0;
const int S_RIGHT = A1;
const int IN1 = 2, IN2 = 3, IN3 = 4, IN4 = 5;

void setup() {
  pinMode(S_LEFT, INPUT);
  pinMode(S_RIGHT, INPUT);
  pinMode(IN1, OUTPUT); pinMode(IN2, OUTPUT);
  pinMode(IN3, OUTPUT); pinMode(IN4, OUTPUT);
}

void loop() {
  int l = digitalRead(S_LEFT);
  int r = digitalRead(S_RIGHT);
  if (!l && !r) {
    digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);
    digitalWrite(IN3, HIGH); digitalWrite(IN4, LOW);
  }
}`
  },
  {
    id: 'proj-rob-02',
    name: 'Radar Obstacle Avoidance Car with Servo Scanner',
    robotType: 'Obstacle Avoidance Car',
    description: 'HC-SR04 ultratovush sensori va SG90 servo motori bilan atrofni 180° skanerlab, to\'qnashuvsiz marshrut tanlaydigan aravacha.',
    lessonId: 'rob-07',
    lessonTitle: '7. To\'siqlardan Mustaqil Qochuvchi Robot',
    simulatorUrl: 'https://tryspyral.com/robotics-lab',
    simulatorPlatform: 'spyral',
    status: 'verified',
    lastUpdated: '2026-11-25',
    createdAt: '2026-11-18',
    difficulty: 'Intermediate',
    tags: ['Ultrasonic', 'SG90 Servo', 'Autonomous', 'Radar'],
    schematicSummary: 'Arduino Uno + HC-SR04 on SG90 Servo + L298N Driver + 4WD Chassis',
    codeSnippet: `// Obstacle Avoidance Rover
#include <Servo.h>
Servo neck;
const int TRIG = 10, ECHO = 11;

void setup() {
  neck.attach(9);
  neck.write(90);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
}

void loop() {
  // Ultrasonic scan logic
}`
  },
  {
    id: 'proj-rob-03',
    name: '4-DOF Articulated Robotic Arm Manipulator',
    robotType: 'Robotic Arm 4-DOF',
    description: '4 ta servo motor bilan inson qo\'li bo\'g\'inlarini takrorlovchi, narsalarni ushlab joyini o\'zgartiruvchi mexanik manipulyator.',
    lessonId: 'rob-08',
    lessonTitle: '8. Manipulyator Robot Qo\'llar va Kinematika',
    simulatorUrl: 'https://wokwi.com/projects/new/arduino-uno',
    simulatorPlatform: 'wokwi',
    status: 'completed',
    lastUpdated: '2026-11-24',
    createdAt: '2026-11-15',
    difficulty: 'Advanced',
    tags: ['Servo 4-DOF', 'Kinematics', 'Manipulator', 'PWM'],
    schematicSummary: 'Arduino Uno + 4x MG996R Servos + PCA9685 PWM Driver + External 5V 4A Supply',
    codeSnippet: `// 4-DOF Arm Controller
#include <Servo.h>
Servo base, shoulder, elbow, gripper;

void setup() {
  base.attach(3);
  shoulder.attach(5);
  elbow.attach(6);
  gripper.attach(9);
}`
  },
  {
    id: 'proj-rob-04',
    name: 'ESP32 Wi-Fi Telemetry & Web-Controlled Rover',
    robotType: 'ESP32 IoT Rover',
    description: 'ESP32 ichki veb-serveri orqali smartfon brauzeridan masofadan turib boshqariluvchi IoT robot.',
    lessonId: 'rob-09',
    lessonTitle: '9. ESP32: Wi-Fi va IoT Boshqaruvli Robotlar',
    simulatorUrl: 'https://wokwi.com/projects/new/esp32',
    simulatorPlatform: 'wokwi',
    status: 'draft',
    lastUpdated: '2026-11-26',
    createdAt: '2026-11-26',
    difficulty: 'Advanced',
    tags: ['ESP32', 'Wi-Fi AP', 'WebSockets', 'IoT Telemetry'],
    schematicSummary: 'ESP32 DevKit v1 + L298N + 2x DC TT Motors + Step-down Buck Converter',
    codeSnippet: `// ESP32 Web Server Robot
#include <WiFi.h>
#include <WebServer.h>
WebServer server(80);

void setup() {
  WiFi.softAP("MYTECH_ROBOT_AP", "12345678");
  server.begin();
}`
  }
];
