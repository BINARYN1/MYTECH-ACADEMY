// ============================================================================
// MYTECH ACADEMY — KNOWLEDGE GRAPH SERVICE
// Real Dependency Tracking, Prerequisite Checks & Verified Mastery Calculation
// ============================================================================

import { KnowledgeNode, NodeMasteryState, NodeMasteryStatus, KnowledgeDomain } from '../types/knowledgeGraph';
import { loadProgress } from '../lib/storage';

export const KNOWLEDGE_GRAPH_NODES: KnowledgeNode[] = [
  // --------------------------------------------------------------------------
  // WEB & FRONTEND TRACK
  // --------------------------------------------------------------------------
  {
    id: 'kg-html-syntax',
    name: 'HTML5 Syntax & Document Tree',
    nameUz: 'HTML5 Boshlang\'ich Daraxti va Teglar',
    domain: 'frontend',
    level: 1,
    description: '<!DOCTYPE html>, <html>, <head> va <body> teglari orqali to\'g\'ri hujjat tuzilmasini yaratish.',
    prerequisites: [],
    linkedLessonIds: ['html-01'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 50, y: 100 }
  },
  {
    id: 'kg-html-semantics',
    name: 'Semantic HTML5 Architecture',
    nameUz: 'Semantik HTML5 Me\'morchiligi',
    domain: 'frontend',
    level: 1,
    description: '<header>, <nav>, <main>, <article>, <section> va <footer> teglaridan to\'g\'ri foydalanish.',
    prerequisites: ['kg-html-syntax'],
    linkedLessonIds: ['html-06'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 180, y: 100 }
  },
  {
    id: 'kg-css-boxmodel',
    name: 'CSS Box Model & Spacing',
    nameUz: 'CSS Box Model (Margin, Padding, Border)',
    domain: 'frontend',
    level: 1,
    description: 'Elementlarning o\'lchamlari, box-sizing: border-box va bo\'shliqlar boshqaruvi.',
    prerequisites: ['kg-html-semantics'],
    linkedLessonIds: ['css-01'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 310, y: 100 }
  },
  {
    id: 'kg-css-flexbox',
    name: 'CSS Flexbox Layouts',
    nameUz: 'CSS Flexbox Bir O\'lchovli Tartiblash',
    domain: 'frontend',
    level: 2,
    description: 'justify-content, align-items, flex-direction va flex-wrap yordamida moslashuvchan interfeyslar.',
    prerequisites: ['kg-css-boxmodel'],
    linkedLessonIds: ['css-05'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 440, y: 100 }
  },
  {
    id: 'kg-js-basics',
    name: 'JavaScript Fundamentals',
    nameUz: 'JavaScript O\'zgaruvchilar va Tiplar',
    domain: 'javascript',
    level: 2,
    description: 'const/let, Primitive vs Reference tiplar, shart operatorlari va massivlar.',
    prerequisites: ['kg-html-semantics'],
    linkedLessonIds: ['js-01'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 180, y: 220 }
  },
  {
    id: 'kg-js-dom',
    name: 'DOM Manipulation & Events',
    nameUz: 'DOM Manipulyatsiyasi va Voqealar',
    domain: 'javascript',
    level: 2,
    description: 'querySelector, addEventListener, elementlarni dinamik yaratish va o\'chirish.',
    prerequisites: ['kg-js-basics', 'kg-css-boxmodel'],
    linkedLessonIds: ['js-05'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 310, y: 220 }
  },
  {
    id: 'kg-js-async',
    name: 'Async JavaScript & Fetch API',
    nameUz: 'Asinxron Dasturlash (Promise & Async/Await)',
    domain: 'javascript',
    level: 3,
    description: 'Event Loop, Promises, async/await va serverdan ma\'lumotlarni olish (Fetch API).',
    prerequisites: ['kg-js-dom'],
    linkedLessonIds: ['js-10'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 440, y: 220 }
  },
  {
    id: 'kg-react-components',
    name: 'React Components & JSX',
    nameUz: 'React Komponentlar va JSX Sintaksisi',
    domain: 'react',
    level: 3,
    description: 'Funksional komponentlar, Props, bolalar elementlari va deklarativ UI.',
    prerequisites: ['kg-js-async', 'kg-css-flexbox'],
    linkedLessonIds: ['react-01'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 570, y: 160 }
  },
  {
    id: 'kg-react-hooks',
    name: 'React Hooks & State Management',
    nameUz: 'React Hooks (useState, useEffect) & Holat',
    domain: 'react',
    level: 3,
    description: 'useState, useEffect, Rules of Hooks va reaktiv holatni to\'g\'ri boshqarish.',
    prerequisites: ['kg-react-components'],
    linkedLessonIds: ['react-05'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 700, y: 160 }
  },

  // --------------------------------------------------------------------------
  // PYTHON & AI TRACK
  // --------------------------------------------------------------------------
  {
    id: 'kg-py-basics',
    name: 'Python Fundamentals',
    nameUz: 'Python Sintaksisi va Ma\'lumotlar Tuzilmalari',
    domain: 'python',
    level: 2,
    description: 'O\'zgaruvchilar, list, tuple, dict, for/while tsikllari va funksiyalar.',
    prerequisites: [],
    linkedLessonIds: ['py-01'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 50, y: 340 }
  },
  {
    id: 'kg-py-oop',
    name: 'Python OOP & Modularity',
    nameUz: 'Obyektga Yo\'naltirilgan Dasturlash (OOP)',
    domain: 'python',
    level: 3,
    description: 'Klasslar, obyektlar, vorislik (Inheritance) va inkapsulyatsiya.',
    prerequisites: ['kg-py-basics'],
    linkedLessonIds: ['py-05'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 200, y: 340 }
  },
  {
    id: 'kg-ai-neural',
    name: 'Neural Networks & Perceptrons',
    nameUz: 'Neyron Tarmoqlar va Perseptronlar',
    domain: 'ai',
    level: 4,
    description: 'Vaznlar (Weights), siljish (Bias), faollashtirish funksiyalari va gradient tushishi.',
    prerequisites: ['kg-py-oop', 'kg-js-async'],
    linkedLessonIds: ['ai-01'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 380, y: 340 }
  },
  {
    id: 'kg-ai-rag',
    name: 'Large Language Models & RAG',
    nameUz: 'LLM, Prompt Muhandisligi va RAG Tizimlari',
    domain: 'ai',
    level: 5,
    description: 'Vektorli indekslash, kiber-xavfsiz AI agentlar va katta tilli modellar integratsiyasi.',
    prerequisites: ['kg-ai-neural'],
    linkedLessonIds: ['ai-05'],
    verificationCriteria: { minQuizScore: 80 },
    coordinates: { x: 550, y: 340 }
  }
];

export class KnowledgeGraphService {
  /**
   * Evaluates the mastery state of a single knowledge node based on verified user progress
   */
  public static evaluateNodeMastery(
    node: KnowledgeNode,
    completedLessonIds: Set<string>,
    masteredNodeIds: Set<string>
  ): NodeMasteryState {
    const totalPrereqs = node.prerequisites.length;
    const satisfiedPrereqs = node.prerequisites.filter((pId) => masteredNodeIds.has(pId));
    const missingPrereqs = node.prerequisites.filter((pId) => !masteredNodeIds.has(pId));

    const missingPrereqNames = missingPrereqs.map((pId) => {
      const found = KNOWLEDGE_GRAPH_NODES.find((n) => n.id === pId);
      return found ? found.nameUz : pId;
    });

    // Check if linked lessons are completed
    const linkedCompleted = node.linkedLessonIds.filter((lId) => completedLessonIds.has(lId)).length;
    const isLinkedFullyCompleted = node.linkedLessonIds.length > 0 && linkedCompleted === node.linkedLessonIds.length;

    let status: NodeMasteryStatus = 'locked';
    let score = 0;

    if (totalPrereqs === 0 || satisfiedPrereqs.length === totalPrereqs) {
      if (isLinkedFullyCompleted) {
        status = 'mastered';
        score = 100;
      } else if (linkedCompleted > 0) {
        status = 'in_progress';
        score = Math.round((linkedCompleted / node.linkedLessonIds.length) * 100);
      } else {
        status = 'ready_to_learn';
        score = 0;
      }
    } else {
      status = 'locked';
      score = 0;
    }

    return {
      nodeId: node.id,
      status,
      score,
      missingPrereqNames,
      completedPrereqsCount: satisfiedPrereqs.length,
      totalPrereqsCount: totalPrereqs
    };
  }

  /**
   * Evaluates all nodes in the Knowledge Graph
   */
  public static evaluateAllNodes(): Record<string, NodeMasteryState> {
    const progress = loadProgress();
    const completedLessonIds = new Set(progress.completedLessons || []);
    const masteredNodeIds = new Set<string>();

    const results: Record<string, NodeMasteryState> = {};

    // First pass for zero-prerequisite nodes
    KNOWLEDGE_GRAPH_NODES.forEach((node) => {
      if (node.prerequisites.length === 0) {
        const state = this.evaluateNodeMastery(node, completedLessonIds, masteredNodeIds);
        results[node.id] = state;
        if (state.status === 'mastered') {
          masteredNodeIds.add(node.id);
        }
      }
    });

    // Subsequent passes to resolve dependencies in topological order
    let changed = true;
    let iterations = 0;
    while (changed && iterations < 5) {
      changed = false;
      iterations++;

      KNOWLEDGE_GRAPH_NODES.forEach((node) => {
        if (!results[node.id] || results[node.id].status !== 'mastered') {
          const state = this.evaluateNodeMastery(node, completedLessonIds, masteredNodeIds);
          if (!results[node.id] || results[node.id].status !== state.status) {
            results[node.id] = state;
            if (state.status === 'mastered') {
              masteredNodeIds.add(node.id);
              changed = true;
            }
          }
        }
      });
    }

    return results;
  }

  /**
   * Returns concepts that are ready to learn right now (all prerequisites satisfied)
   */
  public static getReadyToLearnNodes(): KnowledgeNode[] {
    const states = this.evaluateAllNodes();
    return KNOWLEDGE_GRAPH_NODES.filter((n) => states[n.id]?.status === 'ready_to_learn');
  }
}
