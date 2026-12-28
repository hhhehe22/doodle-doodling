import { buildDemoTimelineEntries, SEED_WALL_POSTS } from '../data/samples';
import type {
  EmotionKey,
  GradeGroup,
  Language,
  ProcessTraceKey,
  StickyColor,
  TimelineEntry,
  WallPost,
} from '../types';

const KEYS = {
  language: 'dd_language',
  apiKey: 'dd_user_api_key',
  timeline: 'dd_growth_timeline_v1',
  wall: 'dd_teacher_wall_v1',
};

const VALID_EMOTIONS = new Set<EmotionKey>([
  'stuck',
  'overwhelmed',
  'frustrated',
  'hesitant',
  'focused',
  'proud',
]);

const VALID_TRACES = new Set<ProcessTraceKey>([
  'eraser_marks',
  'color_hesitation',
  'new_paper',
  'stopped_midway',
]);

const VALID_COLORS = new Set<StickyColor>(['mustard', 'sage', 'sky', 'terracotta', 'cream']);

export function detectInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem(KEYS.language);
    if (saved === 'ko' || saved === 'en' || saved === 'ja') {
      return saved;
    }
  } catch {
    // ignore storage errors
  }

  if (typeof navigator !== 'undefined') {
    const lang = (navigator.language || '').toLowerCase();
    if (lang.startsWith('ja')) return 'ja';
    if (lang.startsWith('en')) return 'en';
    if (lang.startsWith('ko')) return 'ko';
  }
  return 'ko';
}

export function saveLanguage(lang: Language): void {
  try {
    localStorage.setItem(KEYS.language, lang);
  } catch {
    // ignore
  }
}

export function getUserApiKey(): string {
  try {
    return (localStorage.getItem(KEYS.apiKey) || '').trim();
  } catch {
    return '';
  }
}

export function saveUserApiKey(key: string): void {
  try {
    const trimmed = key.trim();
    if (trimmed) {
      localStorage.setItem(KEYS.apiKey, trimmed);
    } else {
      localStorage.removeItem(KEYS.apiKey);
    }
  } catch {
    // ignore
  }
}

export function loadTimelineEntries(language: Language): TimelineEntry[] {
  const demoEntries = buildDemoTimelineEntries(language);
  try {
    const raw = localStorage.getItem(KEYS.timeline);
    if (!raw) return demoEntries;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return demoEntries;

    const userEntries = parsed.filter(
      (item): item is TimelineEntry =>
        Boolean(item) && typeof item === 'object' && !item.isDemo && typeof item.id === 'string'
    );
    return [...demoEntries, ...userEntries].sort((a, b) => a.createdAt - b.createdAt);
  } catch {
    return demoEntries;
  }
}

export function saveTimelineEntries(entries: TimelineEntry[]): boolean {
  try {
    const userOnly = entries.filter((e) => !e.isDemo);
    localStorage.setItem(KEYS.timeline, JSON.stringify(userOnly));
    return true;
  } catch {
    return false;
  }
}

function sanitizeImageDataUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined;
  if (/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(value)) {
    return value;
  }
  return undefined;
}

export function parseImportedTimelineJson(rawJson: string): TimelineEntry[] {
  const parsed = JSON.parse(rawJson);
  const candidateList = Array.isArray(parsed)
    ? parsed
    : parsed && typeof parsed === 'object' && Array.isArray((parsed as { entries?: unknown }).entries)
      ? (parsed as { entries: unknown[] }).entries
      : null;

  if (!candidateList) {
    throw new Error('Invalid JSON structure');
  }

  const validEntries: TimelineEntry[] = [];
  for (const item of candidateList) {
    if (!item || typeof item !== 'object') continue;
    const obj = item as Record<string, unknown>;
    if (typeof obj.studentCode !== 'string' || typeof obj.date !== 'string') continue;
    if (!obj.analysis || typeof obj.analysis !== 'object') continue;
    const a = obj.analysis as Record<string, unknown>;
    const gradeGroup: GradeGroup = obj.gradeGroup === 'upper' ? 'upper' : 'lower';
    const emotions = Array.isArray(obj.emotions)
      ? obj.emotions.filter((e): e is EmotionKey => VALID_EMOTIONS.has(e as EmotionKey))
      : [];
    const processTraces = Array.isArray(obj.processTraces)
      ? obj.processTraces.filter((tr): tr is ProcessTraceKey => VALID_TRACES.has(tr as ProcessTraceKey))
      : [];

    validEntries.push({
      id: typeof obj.id === 'string' && obj.id ? obj.id : `imp-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      studentCode: obj.studentCode.trim().slice(0, 24) || 'Imported',
      date: obj.date.slice(0, 10),
      createdAt: typeof obj.createdAt === 'number' ? obj.createdAt : Date.now(),
      gradeGroup,
      emotions,
      processTraces,
      teacherNote: typeof obj.teacherNote === 'string' ? obj.teacherNote.slice(0, 600) : '',
      thumbnailDataUrl: sanitizeImageDataUrl(obj.thumbnailDataUrl),
      sampleSvgId:
        obj.sampleSvgId === 'xray-house' ||
        obj.sampleSvgId === 'xray-house-v2' ||
        obj.sampleSvgId === 'big-head-family' ||
        obj.sampleSvgId === 'erased-sneaker'
          ? obj.sampleSvgId
          : undefined,
      analysis: {
        empathy_prompt: typeof a.empathy_prompt === 'string' ? a.empathy_prompt : '',
        process_praise: typeof a.process_praise === 'string' ? a.process_praise : '',
        next_step: typeof a.next_step === 'string' ? a.next_step : '',
        sel_question: typeof a.sel_question === 'string' ? a.sel_question : '',
        growth_comparison: typeof a.growth_comparison === 'string' ? a.growth_comparison : '',
        lowenfeld_stage_note: typeof a.lowenfeld_stage_note === 'string' ? a.lowenfeld_stage_note : '',
        studio_habit_note: typeof a.studio_habit_note === 'string' ? a.studio_habit_note : '',
        casel_note: typeof a.casel_note === 'string' ? a.casel_note : '',
      },
      isDemo: false,
    });
  }
  return validEntries;
}

function csvSafeCell(value: string): string {
  const neutralized = /^[=+\-@\t\r]/.test(value) ? `'${value}` : value;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function buildTimelineCsv(entries: TimelineEntry[]): string {
  const headers = [
    'Date',
    'Student Code',
    'Grade Group',
    'Emotions',
    'Process Traces',
    'Teacher Note',
    'Empathy Prompt',
    'Process Praise',
    'Next Step',
    'SEL Question',
  ];
  const rows = entries.map((e) => [
    e.date,
    e.studentCode,
    e.gradeGroup,
    e.emotions.join(' / '),
    e.processTraces.join(' / '),
    e.teacherNote,
    e.analysis.empathy_prompt,
    e.analysis.process_praise,
    e.analysis.next_step,
    e.analysis.sel_question,
  ]);
  const lines = [headers.map(csvSafeCell).join(','), ...rows.map((r) => r.map(csvSafeCell).join(','))];
  // Prepend UTF-8 BOM so Excel opens Korean/Japanese cleanly
  return `\uFEFF${lines.join('\r\n')}`;
}

export function triggerFileDownload(content: string, filename: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Teacher Wall storage adapter.
 * Currently persisted locally in browser `localStorage` for zero-setup demo safety.
 * To connect a shared Google Apps Script + Google Sheets backend later:
 *   1. Define `GAS_WEB_APP_URL` (HTTPS endpoint deployed as Web App).
 *   2. Swap `loadPosts()` to `fetch(GAS_WEB_APP_URL)` and `createPost()` / `toggleCheer()`
 *      to POST JSON payloads with server-side validation and moderation.
 */
export const wallService = {
  loadPosts(): WallPost[] {
    try {
      const raw = localStorage.getItem(KEYS.wall);
      if (!raw) return [...SEED_WALL_POSTS].sort((a, b) => b.createdAt - a.createdAt);
      const parsed = JSON.parse(raw);
      if (!Array.isArray(parsed)) {
        return [...SEED_WALL_POSTS].sort((a, b) => b.createdAt - a.createdAt);
      }

      const customPosts = parsed
        .filter((p): p is WallPost => Boolean(p) && typeof p === 'object' && !p.isSeed && typeof p.id === 'string')
        .map((p) => ({
          ...p,
          color: VALID_COLORS.has(p.color) ? p.color : 'mustard',
          cheers: typeof p.cheers === 'number' ? p.cheers : 0,
          cheered: Boolean(p.cheered),
        }));

      const seedCheerMap = new Map<string, { cheers: number; cheered: boolean }>();
      for (const p of parsed) {
        if (p && typeof p === 'object' && p.isSeed && typeof p.id === 'string') {
          seedCheerMap.set(p.id, {
            cheers: typeof p.cheers === 'number' ? p.cheers : 0,
            cheered: Boolean(p.cheered),
          });
        }
      }

      const mergedSeeds = SEED_WALL_POSTS.map((seed) => {
        const override = seedCheerMap.get(seed.id);
        return override ? { ...seed, ...override } : seed;
      });

      return [...customPosts, ...mergedSeeds].sort((a, b) => b.createdAt - a.createdAt);
    } catch {
      return [...SEED_WALL_POSTS].sort((a, b) => b.createdAt - a.createdAt);
    }
  },

  savePosts(posts: WallPost[]): void {
    try {
      const compact = posts.map((p) =>
        p.isSeed ? { id: p.id, isSeed: true, cheers: p.cheers, cheered: p.cheered } : p
      );
      localStorage.setItem(KEYS.wall, JSON.stringify(compact));
    } catch {
      // ignore
    }
  },
};

export function clearAllUserData(): void {
  try {
    localStorage.removeItem(KEYS.timeline);
    localStorage.removeItem(KEYS.wall);
  } catch {
    // ignore
  }
}
