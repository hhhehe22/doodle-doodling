import { GoogleGenAI } from '@google/genai';
import {
  getEffectiveRelayUrl,
  getInviteCode,
  postToRelay,
} from '../config/relayConfig';
import { buildGroundedSystemPrompt } from '../data/theoryKnowledge';
import type {
  AnalysisResult,
  EmotionKey,
  GradeGroup,
  GrowthSummaryResult,
  Language,
  ProcessTraceKey,
} from '../types';

const MODEL_NAME = 'gemini-helium';

const OUTPUT_LANGUAGE_LABELS: Record<Language, string> = {
  ko: 'Korean (한국어)',
  en: 'English',
  ja: 'Japanese (日本語)',
};

const EMOTION_DESCRIPTIONS: Record<EmotionKey, string> = {
  stuck: 'Stuck',
  overwhelmed: 'Overwhelmed',
  frustrated: 'Frustrated',
  hesitant: 'Hesitant',
  focused: 'Focused',
  proud: 'Proud',
};

const TRACE_DESCRIPTIONS: Record<ProcessTraceKey, string> = {
  eraser_marks: 'Multiple eraser marks / redrawing lines',
  color_hesitation: 'Hesitated when choosing colors',
  new_paper: 'Asked for new paper',
  stopped_midway: 'Stopped mid-drawing',
};

export const ANALYSIS_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    empathy_prompt: {
      type: 'string',
      description: '1-2 warm spoken sentences validating the student feeling first.',
    },
    process_praise: {
      type: 'string',
      description:
        '1-2 specific spoken sentences praising visible effort, lines, eraser marks, or choices.',
    },
    next_step: {
      type: 'string',
      description: '1-2 gentle, low-pressure sentences encouraging the next small drawing step.',
    },
    sel_question: {
      type: 'string',
      description: 'One open-ended, human-connecting SEL question to ask the child.',
    },
    growth_comparison: {
      type: 'string',
      description:
        'Comparison against previous_history highlighting concrete growth, or empty string if no prior history exists.',
    },
    lowenfeld_stage_note: {
      type: 'string',
      description:
        'Flexible developmental lens note grounded in Lowenfeld/Brittain, Gardner U-curve, and Wilson visual culture.',
    },
    studio_habit_note: {
      type: 'string',
      description: 'Observation through Harvard Project Zero Studio Habits of Mind.',
    },
    casel_note: {
      type: 'string',
      description: 'Non-clinical educational alignment with CASEL SEL competencies.',
    },
  },
  required: [
    'empathy_prompt',
    'process_praise',
    'next_step',
    'sel_question',
    'growth_comparison',
    'lowenfeld_stage_note',
    'studio_habit_note',
    'casel_note',
  ],
};

export const GROWTH_SUMMARY_RESPONSE_SCHEMA = {
  type: 'object',
  properties: {
    overview: {
      type: 'string',
      description: 'Warm 2-3 sentence summary of growth across sessions.',
    },
    emotional_shift: {
      type: 'string',
      description: 'Observed emotional trend across sessions (non-clinical).',
    },
    process_growth: {
      type: 'string',
      description: 'Visible growth in persistence, risk-taking, or details.',
    },
    next_class_tip: {
      type: 'string',
      description: 'One practical idea for the next art class.',
    },
  },
  required: ['overview', 'emotional_shift', 'process_growth', 'next_class_tip'],
};

export type AiErrorCode =
  | 'NO_API_KEY'
  | 'INVALID_API_KEY'
  | 'RELAY_DISABLED'
  | 'INVALID_INVITE_CODE'
  | 'QUOTA_EXCEEDED'
  | 'SERVICE_UNAVAILABLE'
  | 'UPSTREAM_ERROR';

export interface AiCallOutcome<T> {
  ok: boolean;
  data?: T;
  source?: 'byok' | 'relay' | 'server';
  code?: AiErrorCode;
}

function cleanStr(val: unknown, maxLen: number): string {
  return typeof val === 'string' ? val.trim().slice(0, maxLen) : '';
}

function parseJsonObject(raw: unknown): Record<string, unknown> | null {
  if (raw && typeof raw === 'object' && !Array.isArray(raw)) {
    return raw as Record<string, unknown>;
  }
  if (typeof raw !== 'string') return null;
  const trimmed = raw.trim();
  const unwrapped = trimmed
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/\s*```$/i, '');
  try {
    const parsed = JSON.parse(unwrapped);
    return parsed && typeof parsed === 'object' ? (parsed as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

function classifySdkError(error: unknown): AiErrorCode {
  const err = error as { status?: number; code?: number | string; message?: string } | undefined;
  const msg = typeof err?.message === 'string' ? err.message : '';
  const status = typeof err?.status === 'number' ? err.status : typeof err?.code === 'number' ? err.code : 0;
  if (
    status === 401 ||
    status === 403 ||
    /API_KEY_INVALID|PERMISSION_DENIED|invalid api key|unauthorized/i.test(msg)
  ) {
    return 'INVALID_API_KEY';
  }
  if (status === 429 || /RESOURCE_EXHAUSTED|quota|rate limit/i.test(msg)) {
    return 'QUOTA_EXCEEDED';
  }
  if (
    status === 503 ||
    /UNAVAILABLE|high demand|overloaded|temporarily unavailable|\b503\b/i.test(msg)
  ) {
    return 'SERVICE_UNAVAILABLE';
  }
  return 'UPSTREAM_ERROR';
}

function mapRelayErrorCode(code?: string): AiErrorCode {
  if (code === 'RELAY_DISABLED') return 'RELAY_DISABLED';
  if (code === 'INVALID_INVITE_CODE') return 'INVALID_INVITE_CODE';
  if (code === 'QUOTA_EXCEEDED' || code === '429' || code === 'RESOURCE_EXHAUSTED') {
    return 'QUOTA_EXCEEDED';
  }
  if (
    code === 'SERVICE_UNAVAILABLE' ||
    code === '503' ||
    code === 'UNAVAILABLE' ||
    code === 'OVERLOADED'
  ) {
    return 'SERVICE_UNAVAILABLE';
  }
  if (code === 'INVALID_API_KEY') return 'INVALID_API_KEY';
  return 'UPSTREAM_ERROR';
}

function hasEmbeddedError(obj: Record<string, unknown>): AiErrorCode | null {
  if (!obj.error) return null;
  if (typeof obj.error === 'string') {
    if (/503|UNAVAILABLE|overloaded|high demand/i.test(obj.error)) return 'SERVICE_UNAVAILABLE';
    if (/429|RESOURCE_EXHAUSTED|quota/i.test(obj.error)) return 'QUOTA_EXCEEDED';
    return 'UPSTREAM_ERROR';
  }
  if (typeof obj.error === 'object' && obj.error !== null) {
    const errObj = obj.error as Record<string, unknown>;
    const code = String(errObj.status ?? errObj.code ?? '').toUpperCase();
    const msg = typeof errObj.message === 'string' ? errObj.message : '';
    if (code === '503' || code === 'UNAVAILABLE' || /503|overloaded|high demand/i.test(msg)) {
      return 'SERVICE_UNAVAILABLE';
    }
    if (code === '429' || code === 'RESOURCE_EXHAUSTED' || /quota|rate limit/i.test(msg)) {
      return 'QUOTA_EXCEEDED';
    }
    return 'UPSTREAM_ERROR';
  }
  return 'UPSTREAM_ERROR';
}

function hasAllRequiredAnalysisFields(res: AnalysisResult): boolean {
  return (
    res.empathy_prompt.trim().length > 0 &&
    res.process_praise.trim().length > 0 &&
    res.next_step.trim().length > 0 &&
    res.sel_question.trim().length > 0
  );
}

function hasAllRequiredSummaryFields(res: GrowthSummaryResult): boolean {
  return (
    res.overview.trim().length > 0 &&
    res.emotional_shift.trim().length > 0 &&
    res.process_growth.trim().length > 0 &&
    res.next_class_tip.trim().length > 0
  );
}

function normalizeAnalysisResult(
  obj: Record<string, unknown>,
  hasPreviousHistory: boolean
): AnalysisResult {
  return {
    empathy_prompt: cleanStr(obj.empathy_prompt, 800),
    process_praise: cleanStr(obj.process_praise, 800),
    next_step: cleanStr(obj.next_step, 800),
    sel_question: cleanStr(obj.sel_question, 600),
    growth_comparison: hasPreviousHistory ? cleanStr(obj.growth_comparison, 800) : '',
    lowenfeld_stage_note: cleanStr(obj.lowenfeld_stage_note, 1000),
    studio_habit_note: cleanStr(obj.studio_habit_note, 1000),
    casel_note: cleanStr(obj.casel_note, 1000),
  };
}

function normalizeSummaryResult(obj: Record<string, unknown>): GrowthSummaryResult {
  return {
    overview: cleanStr(obj.overview, 800),
    emotional_shift: cleanStr(obj.emotional_shift, 600),
    process_growth: cleanStr(obj.process_growth, 600),
    next_class_tip: cleanStr(obj.next_class_tip, 600),
  };
}

function splitDataUrl(dataUrl?: string): { mimeType: string; base64: string } | null {
  if (!dataUrl) return null;
  const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(dataUrl.trim());
  if (!match) return null;
  return { mimeType: match[1], base64: match[2] };
}

export interface AnalyzePayloadInput {
  language: Language;
  gradeGroup: GradeGroup;
  studentCode: string;
  emotions: EmotionKey[];
  processTraces: ProcessTraceKey[];
  teacherNote: string;
  imageDataUrl?: string;
  sampleDescription?: string;
  previousHistory: Array<{
    date: string;
    gradeGroup: GradeGroup;
    emotions: EmotionKey[];
    processTraces: ProcessTraceKey[];
    teacherNote: string;
    savedEmpathy: string;
    savedPraise: string;
  }>;
  userApiKey: string;
  hasServerKey: boolean;
}

/**
 * 3-tier AI execution priority:
 * 1) User BYOK Gemini API key (direct browser SDK call)
 * 2) Admin Google Apps Script Relay + Invite Code
 * 3) Server fallback (when running on Express with server key) or NO_API_KEY
 */
export async function runArtworkAnalysis(
  input: AnalyzePayloadInput
): Promise<AiCallOutcome<AnalysisResult>> {
  const systemPrompt = buildGroundedSystemPrompt(input.language, input.gradeGroup);
  const gradeText =
    input.gradeGroup === 'lower'
      ? 'Lower Elementary (Grades 1–3, Preschematic–Schematic stage)'
      : 'Upper Elementary (Grades 4–6, Dawning Realism–Pseudo-Naturalistic stage)';
  const emotionText =
    input.emotions.length > 0
      ? input.emotions.map((e) => EMOTION_DESCRIPTIONS[e]).join(', ')
      : 'None selected';
  const traceText =
    input.processTraces.length > 0
      ? input.processTraces.map((t) => TRACE_DESCRIPTIONS[t]).join(', ')
      : 'None selected';
  const hasHistory = input.previousHistory.length > 0;
  const historyBlock = hasHistory
    ? `\nprevious_history for anonymous student "${input.studentCode}" (${input.previousHistory.length} earlier session(s)):\n${input.previousHistory
        .map(
          (h, idx) =>
            `- Session ${idx + 1} (${h.date}): Emotions=[${h.emotions.join(', ')}], Traces=[${h.processTraces.join(', ')}], Teacher note="${h.teacherNote || '—'}"`
        )
        .join('\n')}`
    : '\nprevious_history: None (first recorded session for this anonymous code). Set growth_comparison to an empty string "".';

  const userPrompt = `Analyze this elementary student artwork using the grounded 3-lens framework.

Student Anonymous Code: ${input.studentCode}
Grade Group: ${gradeText}
Observed Emotions: ${emotionText}
Process Traces: ${traceText}
Teacher's 1-Line Note: ${input.teacherNote || 'Not provided'}
${input.sampleDescription ? `Artwork Context: ${input.sampleDescription}` : ''}
${historyBlock}

Return strictly valid JSON following the schema. Write every field naturally in ${OUTPUT_LANGUAGE_LABELS[input.language]}. Keep teacher-spoken prompts warm, brief (1–2 sentences), non-clinical, and focused on process so the child feels encouraged to keep drawing.`;

  const imgParts = splitDataUrl(input.imageDataUrl);
  const byokKey = input.userApiKey.trim();

  // Priority 1: Direct browser Gemini SDK call with user's own BYOK key
  if (byokKey) {
    try {
      const ai = new GoogleGenAI({ apiKey: byokKey });
      const inputBlocks: Array<
        { type: 'image'; mime_type: string; data: string } | { type: 'text'; text: string }
      > = [];
      if (imgParts) {
        inputBlocks.push({
          type: 'image',
          mime_type: imgParts.mimeType,
          data: imgParts.base64,
        });
      }
      inputBlocks.push({ type: 'text', text: userPrompt });

      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        store: false,
        system_instruction: systemPrompt,
        input: inputBlocks,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: ANALYSIS_RESPONSE_SCHEMA,
        },
      });
      const parsed = parseJsonObject(interaction.output_text);
      if (!parsed) return { ok: false, code: 'UPSTREAM_ERROR' };
      const embeddedErr = hasEmbeddedError(parsed);
      if (embeddedErr) return { ok: false, code: embeddedErr };
      const normalized = normalizeAnalysisResult(parsed, hasHistory);
      if (!hasAllRequiredAnalysisFields(normalized)) {
        return { ok: false, code: 'SERVICE_UNAVAILABLE' };
      }
      return { ok: true, data: normalized, source: 'byok' };
    } catch (error) {
      return { ok: false, code: classifySdkError(error) };
    }
  }

  // Priority 2: Admin Google Apps Script Relay + Invite Code
  const relayUrl = getEffectiveRelayUrl();
  const inviteCode = getInviteCode();
  if (relayUrl && inviteCode) {
    const res = await postToRelay<Record<string, unknown>>({
      action: 'analyze',
      inviteCode,
      lang: input.language,
      systemPrompt,
      userPrompt,
      imageBase64: imgParts ? imgParts.base64 : undefined,
      imageMimeType: imgParts ? imgParts.mimeType : undefined,
      expectJson: true,
      responseSchema: ANALYSIS_RESPONSE_SCHEMA,
    });
    if (!res.ok || !res.data) {
      return { ok: false, code: mapRelayErrorCode(res.code) };
    }
    const candidate =
      res.data.result ?? res.data.data ?? res.data.text ?? res.data.output ?? res.data;
    const parsed = parseJsonObject(candidate);
    if (!parsed) return { ok: false, code: 'SERVICE_UNAVAILABLE' };
    const embeddedErr = hasEmbeddedError(parsed);
    if (embeddedErr) return { ok: false, code: embeddedErr };
    const normalized = normalizeAnalysisResult(parsed, hasHistory);
    if (!hasAllRequiredAnalysisFields(normalized)) {
      return { ok: false, code: 'SERVICE_UNAVAILABLE' };
    }
    return { ok: true, data: normalized, source: 'relay' };
  }

  // Priority 3: Optional server route fallback if running in Express host with server key
  if (input.hasServerKey) {
    try {
      const response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: input.language,
          gradeGroup: input.gradeGroup,
          studentCode: input.studentCode,
          emotions: input.emotions,
          processTraces: input.processTraces,
          teacherNote: input.teacherNote,
          imageDataUrl: input.imageDataUrl || undefined,
          sampleDescription: input.sampleDescription || undefined,
          previousHistory: input.previousHistory,
        }),
      });
      const json = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 503) return { ok: false, code: 'SERVICE_UNAVAILABLE' };
        return { ok: false, code: mapRelayErrorCode(json?.code) };
      }
      const parsed = parseJsonObject(json?.result);
      if (!parsed) return { ok: false, code: 'SERVICE_UNAVAILABLE' };
      const embeddedErr = hasEmbeddedError(parsed);
      if (embeddedErr) return { ok: false, code: embeddedErr };
      const normalized = normalizeAnalysisResult(parsed, hasHistory);
      if (!hasAllRequiredAnalysisFields(normalized)) {
        return { ok: false, code: 'SERVICE_UNAVAILABLE' };
      }
      return { ok: true, data: normalized, source: 'server' };
    } catch {
      return { ok: false, code: 'UPSTREAM_ERROR' };
    }
  }

  return { ok: false, code: 'NO_API_KEY' };
}

export interface GrowthSummaryInput {
  language: Language;
  studentCode: string;
  entries: Array<{
    date: string;
    gradeGroup: GradeGroup;
    emotions: EmotionKey[];
    processTraces: ProcessTraceKey[];
    teacherNote: string;
    processPraise: string;
    nextStep: string;
  }>;
  userApiKey: string;
  hasServerKey: boolean;
}

export async function runGrowthSummary(
  input: GrowthSummaryInput
): Promise<AiCallOutcome<GrowthSummaryResult>> {
  const systemPrompt = buildGroundedSystemPrompt(input.language);
  const safeEntries = input.entries.slice(0, 25).map(
    (e, idx) =>
      `Session ${idx + 1} (${e.date}, ${e.gradeGroup}): Emotions=[${e.emotions.join(', ')}], ProcessTraces=[${e.processTraces.join(', ')}], TeacherNote="${e.teacherNote.slice(0, 300)}", SavedPraise="${e.processPraise.slice(0, 300)}", SavedNextStep="${e.nextStep.slice(0, 300)}"`
  );
  const userPrompt = `Summarize the longitudinal art-process and SEL journey for anonymous elementary student "${input.studentCode}" based strictly on the chronological observation notes below. Stay warm, tentative, and non-clinical. Write every field in ${OUTPUT_LANGUAGE_LABELS[input.language]}.

${safeEntries.join('\n')}`;

  const byokKey = input.userApiKey.trim();

  // Priority 1: Direct browser Gemini SDK call with BYOK key
  if (byokKey) {
    try {
      const ai = new GoogleGenAI({ apiKey: byokKey });
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        store: false,
        system_instruction: systemPrompt,
        input: userPrompt,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: GROWTH_SUMMARY_RESPONSE_SCHEMA,
        },
      });
      const parsed = parseJsonObject(interaction.output_text);
      if (!parsed) return { ok: false, code: 'UPSTREAM_ERROR' };
      const embeddedErr = hasEmbeddedError(parsed);
      if (embeddedErr) return { ok: false, code: embeddedErr };
      const normalized = normalizeSummaryResult(parsed);
      if (!hasAllRequiredSummaryFields(normalized)) {
        return { ok: false, code: 'SERVICE_UNAVAILABLE' };
      }
      return { ok: true, data: normalized, source: 'byok' };
    } catch (error) {
      return { ok: false, code: classifySdkError(error) };
    }
  }

  // Priority 2: Admin Relay + Invite Code
  const relayUrl = getEffectiveRelayUrl();
  const inviteCode = getInviteCode();
  if (relayUrl && inviteCode) {
    const res = await postToRelay<Record<string, unknown>>({
      action: 'analyze',
      inviteCode,
      lang: input.language,
      systemPrompt,
      userPrompt,
      expectJson: true,
      responseSchema: GROWTH_SUMMARY_RESPONSE_SCHEMA,
    });
    if (!res.ok || !res.data) {
      return { ok: false, code: mapRelayErrorCode(res.code) };
    }
    const candidate =
      res.data.summary ?? res.data.result ?? res.data.data ?? res.data.text ?? res.data;
    const parsed = parseJsonObject(candidate);
    if (!parsed) return { ok: false, code: 'SERVICE_UNAVAILABLE' };
    const embeddedErr = hasEmbeddedError(parsed);
    if (embeddedErr) return { ok: false, code: embeddedErr };
    const normalized = normalizeSummaryResult(parsed);
    if (!hasAllRequiredSummaryFields(normalized)) {
      return { ok: false, code: 'SERVICE_UNAVAILABLE' };
    }
    return { ok: true, data: normalized, source: 'relay' };
  }

  // Priority 3: Optional Express server fallback
  if (input.hasServerKey) {
    try {
      const response = await fetch('/api/growth-summary', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: input.language,
          studentCode: input.studentCode,
          entries: input.entries,
        }),
      });
      const json = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 503) return { ok: false, code: 'SERVICE_UNAVAILABLE' };
        return { ok: false, code: mapRelayErrorCode(json?.code) };
      }
      const parsed = parseJsonObject(json?.summary);
      if (!parsed) return { ok: false, code: 'SERVICE_UNAVAILABLE' };
      const embeddedErr = hasEmbeddedError(parsed);
      if (embeddedErr) return { ok: false, code: embeddedErr };
      const normalized = normalizeSummaryResult(parsed);
      if (!hasAllRequiredSummaryFields(normalized)) {
        return { ok: false, code: 'SERVICE_UNAVAILABLE' };
      }
      return { ok: true, data: normalized, source: 'server' };
    } catch {
      return { ok: false, code: 'UPSTREAM_ERROR' };
    }
  }

  return { ok: false, code: 'NO_API_KEY' };
}
