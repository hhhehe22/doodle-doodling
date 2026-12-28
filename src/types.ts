export type Language = 'ko' | 'en' | 'ja';

export type TabId = 'home' | 'analyze' | 'timeline' | 'wall';

export type GradeGroup = 'lower' | 'upper';

export type EmotionKey =
  | 'stuck'
  | 'overwhelmed'
  | 'frustrated'
  | 'hesitant'
  | 'focused'
  | 'proud';

export type ProcessTraceKey =
  | 'eraser_marks'
  | 'color_hesitation'
  | 'new_paper'
  | 'stopped_midway';

export type SampleSvgId =
  | 'xray-house'
  | 'xray-house-v2'
  | 'big-head-family'
  | 'erased-sneaker';

export interface AnalysisResult {
  empathy_prompt: string;
  process_praise: string;
  next_step: string;
  sel_question: string;
  growth_comparison: string;
  lowenfeld_stage_note: string;
  studio_habit_note: string;
  casel_note: string;
}

export interface GrowthSummaryResult {
  overview: string;
  emotional_shift: string;
  process_growth: string;
  next_class_tip: string;
}

export interface TimelineEntry {
  id: string;
  studentCode: string;
  date: string; // YYYY-MM-DD
  createdAt: number;
  gradeGroup: GradeGroup;
  emotions: EmotionKey[];
  processTraces: ProcessTraceKey[];
  teacherNote: string;
  thumbnailDataUrl?: string;
  sampleSvgId?: SampleSvgId;
  analysis: AnalysisResult;
  isDemo?: boolean;
}

export type WallCategory = 'all' | 'stuck' | 'prompts' | 'ideas';

export type StickyColor = 'mustard' | 'sage' | 'sky' | 'terracotta' | 'cream';

export interface WallPost {
  id: string;
  category: Exclude<WallCategory, 'all'>;
  author: string;
  tag: string;
  content: string;
  localizedContent?: Record<Language, string>;
  localizedAuthor?: Record<Language, string>;
  localizedTag?: Record<Language, string>;
  color: StickyColor;
  cheers: number;
  cheered: boolean;
  createdAt: number;
  isSeed?: boolean;
}

export interface SampleArtwork {
  id: string;
  svgId: SampleSvgId;
  gradeGroup: GradeGroup;
  studentCode: string;
  emotions: EmotionKey[];
  processTraces: ProcessTraceKey[];
  chipLabel: Record<Language, string>;
  title: Record<Language, string>;
  teacherNote: Record<Language, string>;
  descriptionForPrompt: string;
  analysis: Record<Language, AnalysisResult>;
}
