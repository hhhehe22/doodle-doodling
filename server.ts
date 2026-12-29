import express, { type Request, type Response } from 'express';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { buildGroundedSystemPrompt } from './src/data/theoryKnowledge';
import type { GradeGroup, Language } from './src/types';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MODEL_NAME = 'gemini-helium';
const PORT = Number(process.env.PORT) || 3000;
const ALLOWED_LANGUAGES = new Set(['ko', 'en', 'ja']);
const ALLOWED_GRADES = new Set(['lower', 'upper']);
const ALLOWED_MIME_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const ALLOWED_EMOTIONS = new Set([
  'stuck',
  'overwhelmed',
  'frustrated',
  'hesitant',
  'focused',
  'proud',
]);
const ALLOWED_TRACES = new Set([
  'eraser_marks',
  'color_hesitation',
  'new_paper',
  'stopped_midway',
]);

const LANGUAGE_LABELS: Record<string, string> = {
  ko: 'Korean (한국어)',
  en: 'English',
  ja: 'Japanese (日本語)',
};

const EMOTION_DESCRIPTIONS: Record<string, string> = {
  stuck: 'Stuck',
  overwhelmed: 'Overwhelmed',
  frustrated: 'Frustrated',
  hesitant: 'Hesitant',
  focused: 'Focused',
  proud: 'Proud',
};

const TRACE_DESCRIPTIONS: Record<string, string> = {
  eraser_marks: 'Multiple eraser marks / redrawing lines',
  color_hesitation: 'Hesitated when choosing colors',
  new_paper: 'Asked for new paper',
  stopped_midway: 'Stopped mid-drawing',
};

interface PreviousHistoryItem {
  date: string;
  gradeGroup?: string;
  emotions?: string[];
  processTraces?: string[];
  teacherNote?: string;
  savedEmpathy?: string;
  savedPraise?: string;
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

function resolveApiKey(req: Request): { apiKey: string; source: 'byok' | 'server' } | null {
  const headerKey = req.headers['x-gemini-api-key'];
  if (typeof headerKey === 'string') {
    const trimmed = headerKey.trim();
    if (trimmed.length >= 10 && trimmed.length <= 256 && /^[\x21-\x7E]+$/.test(trimmed)) {
      return { apiKey: trimmed, source: 'byok' };
    }
  }
  const serverKey = (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim();
  if (serverKey.length > 0) {
    return { apiKey: serverKey, source: 'server' };
  }
  return null;
}

function createGeminiClient(apiKey: string) {
  return new GoogleGenAI({
    apiKey,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });
}


function classifyGeminiError(error: unknown): { status: number; code: string; message: string } {
  const err = error as { status?: number; message?: string; code?: string } | undefined;
  const rawMessage = typeof err?.message === 'string' ? err.message : 'Gemini request failed.';
  const statusHint = typeof err?.status === 'number' ? err.status : 0;

  if (
    statusHint === 401 ||
    statusHint === 403 ||
    /API_KEY_INVALID|PERMISSION_DENIED|invalid api key|unauthorized/i.test(rawMessage)
  ) {
    return {
      status: 403,
      code: 'INVALID_API_KEY',
      message: 'API key was rejected or lacks permission. Please verify your key.',
    };
  }
  if (statusHint === 429 || /RESOURCE_EXHAUSTED|quota|rate limit/i.test(rawMessage)) {
    return {
      status: 429,
      code: 'QUOTA_EXCEEDED',
      message: 'API rate limit or quota exceeded. Please wait briefly or use Prompt Copy mode.',
    };
  }
  if (
    statusHint === 503 ||
    /UNAVAILABLE|high demand|overloaded|temporarily unavailable|\b503\b/i.test(rawMessage)
  ) {
    return {
      status: 503,
      code: 'SERVICE_UNAVAILABLE',
      message: 'AI server is temporarily busy due to high demand. Please retry shortly.',
    };
  }
  if (statusHint === 404 || /NOT_FOUND/i.test(rawMessage)) {
    return {
      status: 404,
      code: 'MODEL_NOT_FOUND',
      message: 'Requested Gemini model is temporarily unavailable.',
    };
  }
  return {
    status: 502,
    code: 'UPSTREAM_ERROR',
    message: 'Could not complete analysis right now. Please try again or copy the prompt.',
  };
}

function parseJsonSafe(raw: string | undefined): Record<string, unknown> | null {
  if (!raw) return null;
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

async function createApp() {
  const app = express();
  app.disable('x-powered-by');
  app.use(express.json({ limit: '8mb' }));

  app.get('/api/config', (_req: Request, res: Response) => {
    const serverKey = (process.env.GEMINI_API_KEY || process.env.API_KEY || '').trim();
    res.json({
      hasServerKey: serverKey.length > 0,
      model: MODEL_NAME,
    });
  });

  app.post('/api/analyze', async (req: Request, res: Response) => {
    const keyInfo = resolveApiKey(req);
    if (!keyInfo) {
      res.status(401).json({
        code: 'NO_API_KEY',
        message: 'No Gemini API key configured. Add your key in Guide or use Copy Prompt mode.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ code: 'INVALID_INPUT', message: 'Invalid request body.' });
      return;
    }

    const language = ALLOWED_LANGUAGES.has(String(body.language)) ? String(body.language) : 'ko';
    const gradeGroup = ALLOWED_GRADES.has(String(body.gradeGroup)) ? String(body.gradeGroup) : 'lower';
    const studentCode = cleanString(body.studentCode, 24) || 'Anonymous';
    const teacherNote = cleanString(body.teacherNote, 400);

    const emotions = Array.isArray(body.emotions)
      ? body.emotions
          .map((e) => String(e))
          .filter((e) => ALLOWED_EMOTIONS.has(e))
          .slice(0, 6)
      : [];
    const processTraces = Array.isArray(body.processTraces)
      ? body.processTraces
          .map((t) => String(t))
          .filter((t) => ALLOWED_TRACES.has(t))
          .slice(0, 6)
      : [];

    const rawHistory = Array.isArray(body.previousHistory) ? body.previousHistory : [];
    const previousHistory: PreviousHistoryItem[] = rawHistory
      .slice(0, 5)
      .map((item) => {
        const obj = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
        return {
          date: cleanString(obj.date, 30),
          gradeGroup: ALLOWED_GRADES.has(String(obj.gradeGroup)) ? String(obj.gradeGroup) : undefined,
          emotions: Array.isArray(obj.emotions)
            ? obj.emotions.map((e) => String(e)).filter((e) => ALLOWED_EMOTIONS.has(e))
            : [],
          processTraces: Array.isArray(obj.processTraces)
            ? obj.processTraces.map((t) => String(t)).filter((t) => ALLOWED_TRACES.has(t))
            : [],
          teacherNote: cleanString(obj.teacherNote, 240),
          savedEmpathy: cleanString(obj.savedEmpathy, 240),
          savedPraise: cleanString(obj.savedPraise, 240),
        };
      });

    const imageDataUrl = typeof body.imageDataUrl === 'string' ? body.imageDataUrl.trim() : '';
    const sampleDescription = cleanString(body.sampleDescription, 600);

    let base64Image = '';
    let mimeType = '';
    if (imageDataUrl) {
      const match = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(imageDataUrl);
      if (!match || !ALLOWED_MIME_TYPES.has(match[1])) {
        res.status(400).json({
          code: 'INVALID_INPUT',
          message: 'Please upload a valid JPEG, PNG, or WebP artwork image.',
        });
        return;
      }
      mimeType = match[1];
      base64Image = match[2];
    } else if (!sampleDescription) {
      res.status(400).json({
        code: 'INVALID_INPUT',
        message: 'Please capture or upload an artwork image first.',
      });
      return;
    }

    const gradeText =
      gradeGroup === 'lower'
        ? 'Lower Elementary (Grades 1–3, Preschematic–Schematic stage)'
        : 'Upper Elementary (Grades 4–6, Dawning Realism–Pseudo-Naturalistic stage)';

    const emotionText =
      emotions.length > 0 ? emotions.map((e) => EMOTION_DESCRIPTIONS[e]).join(', ') : 'None selected';
    const traceText =
      processTraces.length > 0
        ? processTraces.map((t) => TRACE_DESCRIPTIONS[t]).join(', ')
        : 'None selected';

    const historyBlock =
      previousHistory.length > 0
        ? `\nprevious_history for anonymous student "${studentCode}" (${previousHistory.length} earlier session(s)):\n${previousHistory
            .map(
              (h, idx) =>
                `- Session ${idx + 1} (${h.date}): Emotions=[${(h.emotions || []).join(', ')}], Traces=[${(h.processTraces || []).join(', ')}], Teacher note="${h.teacherNote || '—'}"`
            )
            .join('\n')}`
        : '\nprevious_history: None (first recorded session for this anonymous code). Set growth_comparison to an empty string "".';

    const textPrompt = `Analyze this elementary student artwork using the grounded 3-lens framework.

Student Anonymous Code: ${studentCode}
Grade Group: ${gradeText}
Observed Emotions: ${emotionText}
Process Traces: ${traceText}
Teacher's 1-Line Note: ${teacherNote || 'Not provided'}
${sampleDescription ? `Artwork Context: ${sampleDescription}` : ''}
${historyBlock}

Return strictly valid JSON following the schema. Write every field naturally in ${LANGUAGE_LABELS[language]}. Keep teacher-spoken prompts warm, brief (1–2 sentences), non-clinical, and focused on process so the child feels encouraged to keep drawing.`;

    try {
      const ai = createGeminiClient(keyInfo.apiKey);
      const inputBlocks: Array<
        | { type: 'image'; mime_type: string; data: string }
        | { type: 'text'; text: string }
      > = [];

      if (base64Image && mimeType) {
        inputBlocks.push({
          type: 'image',
          mime_type: mimeType,
          data: base64Image,
        });
      }
      inputBlocks.push({
        type: 'text',
        text: textPrompt,
      });

      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        store: false,
        system_instruction: buildGroundedSystemPrompt(
          language as Language,
          gradeGroup as GradeGroup
        ),
        input: inputBlocks,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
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
                description:
                  'Non-clinical educational alignment with CASEL SEL competencies.',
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
          },
        },
      });

      const parsed = parseJsonSafe(interaction.output_text);
      if (!parsed) {
        res.status(502).json({
          code: 'INVALID_RESPONSE',
          message: 'Model response could not be parsed. Please try again.',
        });
        return;
      }

      const result = {
        empathy_prompt: cleanString(parsed.empathy_prompt, 800),
        process_praise: cleanString(parsed.process_praise, 800),
        next_step: cleanString(parsed.next_step, 800),
        sel_question: cleanString(parsed.sel_question, 600),
        growth_comparison: previousHistory.length > 0 ? cleanString(parsed.growth_comparison, 800) : '',
        lowenfeld_stage_note: cleanString(parsed.lowenfeld_stage_note, 1000),
        studio_habit_note: cleanString(parsed.studio_habit_note, 1000),
        casel_note: cleanString(parsed.casel_note, 1000),
      };

      if (
        !result.empathy_prompt ||
        !result.process_praise ||
        !result.next_step ||
        !result.sel_question
      ) {
        res.status(503).json({
          code: 'SERVICE_UNAVAILABLE',
          message: 'Model returned incomplete feedback. Please try again shortly.',
        });
        return;
      }

      res.json({ result, keySource: keyInfo.source });
    } catch (error) {
      const classified = classifyGeminiError(error);
      res.status(classified.status).json({
        code: classified.code,
        message: classified.message,
      });
    }
  });

  app.post('/api/growth-summary', async (req: Request, res: Response) => {
    const keyInfo = resolveApiKey(req);
    if (!keyInfo) {
      res.status(401).json({
        code: 'NO_API_KEY',
        message: 'No Gemini API key configured. Add your key in Guide or view the G2-Demo summary.',
      });
      return;
    }

    const body = req.body as Record<string, unknown> | undefined;
    if (!body || typeof body !== 'object') {
      res.status(400).json({ code: 'INVALID_INPUT', message: 'Invalid request body.' });
      return;
    }

    const language = ALLOWED_LANGUAGES.has(String(body.language)) ? String(body.language) : 'ko';
    const studentCode = cleanString(body.studentCode, 24);
    const rawEntries = Array.isArray(body.entries) ? body.entries : [];

    if (!studentCode || rawEntries.length < 2) {
      res.status(400).json({
        code: 'INVALID_INPUT',
        message: 'At least 2 timeline entries for the same anonymous code are required.',
      });
      return;
    }

    const safeEntries = rawEntries.slice(0, 25).map((item, idx) => {
      const obj = (item && typeof item === 'object' ? item : {}) as Record<string, unknown>;
      const emotions = Array.isArray(obj.emotions)
        ? obj.emotions.map((e) => String(e)).filter((e) => ALLOWED_EMOTIONS.has(e))
        : [];
      const traces = Array.isArray(obj.processTraces)
        ? obj.processTraces.map((t) => String(t)).filter((t) => ALLOWED_TRACES.has(t))
        : [];
      return `Session ${idx + 1} (${cleanString(obj.date, 30)}, ${
        ALLOWED_GRADES.has(String(obj.gradeGroup)) ? String(obj.gradeGroup) : 'lower'
      }): Emotions=[${emotions.join(', ')}], ProcessTraces=[${traces.join(', ')}], TeacherNote="${cleanString(
        obj.teacherNote,
        300
      )}", SavedPraise="${cleanString(obj.processPraise, 300)}", SavedNextStep="${cleanString(
        obj.nextStep,
        300
      )}"`;
    });

    const prompt = `Summarize the longitudinal art-process and SEL journey for anonymous elementary student "${studentCode}" based strictly on the chronological observation notes below. Stay warm, tentative, and non-clinical. Write every field in ${LANGUAGE_LABELS[language]}.

${safeEntries.join('\n')}`;

    try {
      const ai = createGeminiClient(keyInfo.apiKey);
      const interaction = await ai.interactions.create({
        model: MODEL_NAME,
        store: false,
        system_instruction: buildGroundedSystemPrompt(language as Language),
        input: prompt,
        response_format: {
          type: 'text',
          mime_type: 'application/json',
          schema: {
            type: 'object',
            properties: {
              overview: { type: 'string', description: 'Warm 2-3 sentence summary of growth across sessions.' },
              emotional_shift: { type: 'string', description: 'Observed emotional trend across sessions (non-clinical).' },
              process_growth: { type: 'string', description: 'Visible growth in persistence, risk-taking, or details.' },
              next_class_tip: { type: 'string', description: 'One practical idea for the next art class.' },
            },
            required: ['overview', 'emotional_shift', 'process_growth', 'next_class_tip'],
          },
        },
      });

      const parsed = parseJsonSafe(interaction.output_text);
      if (!parsed) {
        res.status(502).json({
          code: 'INVALID_RESPONSE',
          message: 'Summary response could not be parsed. Please try again.',
        });
        return;
      }

      const summary = {
        overview: cleanString(parsed.overview, 800),
        emotional_shift: cleanString(parsed.emotional_shift, 600),
        process_growth: cleanString(parsed.process_growth, 600),
        next_class_tip: cleanString(parsed.next_class_tip, 600),
      };

      if (
        !summary.overview ||
        !summary.emotional_shift ||
        !summary.process_growth ||
        !summary.next_class_tip
      ) {
        res.status(503).json({
          code: 'SERVICE_UNAVAILABLE',
          message: 'Model returned incomplete summary. Please try again shortly.',
        });
        return;
      }

      res.json({
        summary,
        keySource: keyInfo.source,
      });
    } catch (error) {
      const classified = classifyGeminiError(error);
      res.status(classified.status).json({
        code: classified.code,
        message: classified.message,
      });
    }
  });

  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    if (fs.existsSync(distPath)) {
      app.use(express.static(distPath));
      app.get('*', (_req: Request, res: Response) => {
        res.sendFile(path.resolve(distPath, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Doodle Doodling server listening on http://localhost:${PORT}`);
  });
}

createApp().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
