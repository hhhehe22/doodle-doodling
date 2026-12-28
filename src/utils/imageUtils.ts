import { buildGroundedSystemPrompt, THEORY_META } from '../data/theoryKnowledge';
import { TRANSLATIONS } from '../i18n/translations';
import type { EmotionKey, GradeGroup, Language, ProcessTraceKey, TimelineEntry } from '../types';

export interface ProcessedImageResult {
  analysisDataUrl: string; // max 1024px wide, JPEG 0.85, EXIF stripped via Canvas
  thumbnailDataUrl: string; // max 420px wide, JPEG 0.72, compact for localStorage
}

function loadImageFromFile(file: File): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(img);
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Could not decode image file.'));
    };
    img.src = objectUrl;
  });
}

function renderToJpegDataUrl(img: HTMLImageElement, maxWidth: number, quality: number): string {
  const scale = img.naturalWidth > maxWidth ? maxWidth / img.naturalWidth : 1;
  const width = Math.max(1, Math.round(img.naturalWidth * scale));
  const height = Math.max(1, Math.round(img.naturalHeight * scale));

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Canvas context unavailable.');
  }
  // White backdrop ensures transparent PNGs look clean as JPEG
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);
  return canvas.toDataURL('image/jpeg', quality);
}

/**
 * Strips all EXIF metadata (location, device, timestamp) locally via HTML5 Canvas
 * and resizes to max 1024px wide (JPEG quality 0.85) + a compact thumbnail for localStorage.
 */
export async function processArtworkImage(file: File): Promise<ProcessedImageResult> {
  const img = await loadImageFromFile(file);
  const analysisDataUrl = renderToJpegDataUrl(img, 1024, 0.85);
  const thumbnailDataUrl = renderToJpegDataUrl(img, 420, 0.72);
  return { analysisDataUrl, thumbnailDataUrl };
}

export function buildStandalonePrompt(params: {
  language: Language;
  gradeGroup: GradeGroup;
  studentCode: string;
  emotions: EmotionKey[];
  processTraces: ProcessTraceKey[];
  teacherNote: string;
  previousHistory: TimelineEntry[];
  artworkDescription?: string;
}): string {
  const t = TRANSLATIONS[params.language];
  const gradeLabel = t.grades[params.gradeGroup];
  const emotionList =
    params.emotions.length > 0 ? params.emotions.map((e) => t.emotions[e]).join(', ') : '—';
  const traceList =
    params.processTraces.length > 0
      ? params.processTraces.map((tr) => t.traces[tr]).join(', ')
      : '—';

  const langDirective =
    params.language === 'ko'
      ? '한국어(Korean)'
      : params.language === 'ja'
        ? '日本語(Japanese)'
        : 'English';

  const historyLines =
    params.previousHistory.length > 0
      ? params.previousHistory
          .slice(-5)
          .map(
            (h, idx) =>
              `  ${idx + 1}. ${h.date} | ${h.emotions.map((e) => t.emotions[e]).join(', ') || '—'} | ${
                h.processTraces.map((tr) => t.traces[tr]).join(', ') || '—'
              } | ${h.teacherNote || '—'}`
          )
          .join('\n')
      : '  None (first recorded session)';

  const groundedSystemPrompt = buildGroundedSystemPrompt(params.language, params.gradeGroup);

  return `[Doodle Doodling — Grounded 3-Lens Classroom Art & SEL Prompt]
Please attach the student's artwork photo (NO faces or real names!) together with this prompt.
Respond warmly and practically in ${langDirective}.

${groundedSystemPrompt}

## Classroom Observation Context
- Anonymous Student Code: ${params.studentCode || 'Anonymous'}
- Grade Group: ${gradeLabel}
- Observed Emotions: ${emotionList}
- Process Traces: ${traceList}
- Teacher's 1-Line Note: ${params.teacherNote || '—'}${
    params.artworkDescription ? `\n- Artwork Context: ${params.artworkDescription}` : ''
  }
- Previous History (same anonymous code):
${historyLines}

## Please Format Your Response As:
1. Empathy Prompt (1–2 spoken sentences validating feelings first)
2. Process Praise (1–2 spoken sentences naming specific effort, eraser marks, or choices)
3. Gentle Next Step (1–2 low-pressure sentences to keep the pencil moving)
4. Open SEL Question (1 warm open-ended question)
5. Growth Comparison (if previous history exists)
6. Theoretical Basis (brief Lowenfeld · Studio Habits · CASEL notes)

---
Theory Archive: ${THEORY_META.archiveNotebookUrl} (${THEORY_META.version})`;
}
