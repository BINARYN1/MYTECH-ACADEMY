// ============================================================================
// MYTECH ACADEMY — CENTRAL AI BRAIN MASTER ORCHESTRATOR
// Coordinates Companion, Mentor, Universe, Lessons, Code, Robotics & Career
// ============================================================================

import { 
  BrainQueryRequest, 
  BrainQueryResponse, 
  BrainSuggestedAction 
} from '../../types/aiBrain';
import { EmotionState } from '../../types/companion';
import { AIClient } from '../aiClient';
import { LearningContextEngine } from './learningContextEngine';
import { AIMemoryManager } from './aiMemoryManager';
import { AIRouter } from './aiRouter';
import { ActivityLoggerService } from '../activityLoggerService';

export class CentralAIBrain {
  /**
   * Primary entry point for all AI interactions across the entire platform
   */
  public static async queryBrain(request: BrainQueryRequest): Promise<BrainQueryResponse> {
    const startTime = performance.now();

    // 1. Gather real user learning context snapshot
    const contextSnapshot = LearningContextEngine.getContextSnapshot(request.context);
    const contextPrompt = LearningContextEngine.formatContextForPrompt(contextSnapshot);

    // 2. Retrieve structured memory anchor
    const memoryPrompt = AIMemoryManager.getMemorySummaryForPrompt();

    // 3. Intelligently route domain and select persona
    const routing = AIRouter.routeQuery(request);

    // 4. Assemble system instructions
    const systemPrompt = `
${routing.systemPrompt}

${contextPrompt}

${memoryPrompt}

KO'RSATMA:
- O'quvchining joriy bilim darajasiga moslash.
- Barcha javoblarni ravon, tushunarli o'zbek tilida ber.
- Kod berish kerak bo'lsa, toza va xavfsiz namuna ko'rsat.
- Agar topshiriq bo'lsa, shunchaki yechimni berib qo'ymasdan, yo'nalish ko'rsat.
- Javobing oxirida bitta emotsiyani quyidagi formatda ko'rsat: [EMOTION: happy/thinking/celebrating/comforting/idle]
`.trim();

    // 5. Construct full user prompt with code & error context
    let enrichedPrompt = `Foydalanuvchi murojaati: "${request.query}"`;
    if (request.context?.lessonTitle) {
      enrichedPrompt += `\n[Joriy Dars: ${request.context.lessonTitle}]`;
    }
    if (request.context?.error) {
      enrichedPrompt += `\n[Yuz bergan Xatolik: ${request.context.error}]`;
    }
    if (request.context?.code) {
      enrichedPrompt += `\n[O'quvchi KODI (${request.context.language || 'text'}):\n\`\`\`\n${request.context.code}\n\`\`\`]`;
    }
    if (request.context?.customInstructions) {
      enrichedPrompt += `\n[Qo'shimcha Ko'rsatma: ${request.context.customInstructions}]`;
    }

    // 6. Execute AI via secure server-side proxy or Bring-Your-Own-Key
    const selectedTier = request.requestedTier || routing.recommendedTier;
    const aiResult = await AIClient.requestAI({
      prompt: enrichedPrompt,
      systemPrompt,
      modelTier: selectedTier,
      maxTokens: 1000,
      temperature: 0.7
    });

    // 7. Parse response text and extract Companion Emotion
    let responseText = aiResult.text.trim();
    let detectedEmotion: EmotionState = 'happy';

    const emotionMatch = responseText.match(/\[EMOTION:\s*(happy|thinking|celebrating|comforting|idle)\]/i);
    if (emotionMatch) {
      detectedEmotion = emotionMatch[1].toLowerCase() as EmotionState;
      responseText = responseText.replace(/\[EMOTION:\s*(happy|thinking|celebrating|comforting|idle)\]/i, '').trim();
    }

    // 8. Generate dynamic suggested actions
    const suggestedActions = this.generateSuggestedActions(routing.domain, request);

    // 9. Calculate token metrics
    const promptTokens = Math.round((systemPrompt.length + enrichedPrompt.length) / 4);
    const completionTokens = Math.round(responseText.length / 4);
    const totalTokens = promptTokens + completionTokens;
    const latencyMs = Math.round(performance.now() - startTime);

    // 10. Log usage securely
    await ActivityLoggerService.logAIUsage({
      aiModelCode: `ai_${selectedTier.toLowerCase()}`,
      modelName: aiResult.modelUsed,
      status: 'success',
      promptTokens,
      completionTokens,
      latencyMs,
      actionType: routing.domain === 'coding' ? 'code_review' : 'chat'
    });

    return {
      text: responseText,
      routedDomain: routing.domain,
      modelUsed: aiResult.modelUsed,
      companionEmotion: detectedEmotion,
      suggestedActions,
      latencyMs,
      tokenEstimate: {
        promptTokens,
        completionTokens,
        totalTokens
      },
      source: aiResult.source
    };
  }

  /**
   * Generates helpful next action chips based on routed domain
   */
  private static generateSuggestedActions(
    domain: string,
    request: BrainQueryRequest
  ): BrainSuggestedAction[] {
    const actions: BrainSuggestedAction[] = [];

    if (domain === 'coding') {
      actions.push({
        id: 'action-code-explain',
        label: 'Kodni satrma-satr tushuntir',
        actionType: 'custom',
        payload: { command: 'explain_code' }
      });
      actions.push({
        id: 'action-code-optimize',
        label: 'Kodni optimallashtirish',
        actionType: 'custom',
        payload: { command: 'optimize_code' }
      });
    } else if (domain === 'robotics') {
      actions.push({
        id: 'action-robotics-lab',
        label: 'Robototexnika laboratoriyasiga o\'tish',
        actionType: 'navigate_lesson',
        targetRoute: '/robotics'
      });
    } else if (domain === 'project') {
      actions.push({
        id: 'action-project-lab',
        label: 'Project Lab ni ochish',
        actionType: 'open_editor',
        targetRoute: '/project-lab'
      });
    } else {
      actions.push({
        id: 'action-universe-map',
        label: '3D Koinot Xaritasiga o\'tish',
        actionType: 'navigate_lesson',
        targetRoute: '/world'
      });
    }

    return actions;
  }
}
