import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  BookmarkCheck,
  Camera,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  ImagePlus,
  Loader2,
  Paperclip,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { SAMPLE_ARTWORKS } from '../data/samples';
import { CORE_REFERENCES, THEORY_META } from '../data/theoryKnowledge';
import { TRANSLATIONS } from '../i18n/translations';
import type {
  AnalysisResult,
  EmotionKey,
  GradeGroup,
  Language,
  ProcessTraceKey,
  SampleArtwork,
  SampleSvgId,
  TimelineEntry,
} from '../types';
import { runArtworkAnalysis } from '../utils/aiClient';
import { buildStandalonePrompt, processArtworkImage } from '../utils/imageUtils';
import { SampleArtworkSvg } from './SampleArtworkSvg';

interface AnalyzeTabProps {
  language: Language;
  timelineEntries: TimelineEntry[];
  userApiKey: string;
  hasServerKey: boolean;
  resetSignal: number;
  prefillTarget?: { code: string; gradeGroup: GradeGroup; nonce: number } | null;
  autoSampleNonce?: number;
  onSaveEntry: (entry: TimelineEntry) => boolean;
  onRequireKeyGuide: () => void;
  onToast: (message: string, link?: { label: string; href: string }) => void;
}

const ALL_EMOTIONS: EmotionKey[] = [
  'stuck',
  'overwhelmed',
  'frustrated',
  'hesitant',
  'focused',
  'proud',
];

const ALL_TRACES: ProcessTraceKey[] = [
  'eraser_marks',
  'color_hesitation',
  'new_paper',
  'stopped_midway',
];

export function AnalyzeTab({
  language,
  timelineEntries,
  userApiKey,
  hasServerKey,
  resetSignal,
  prefillTarget,
  autoSampleNonce = 0,
  onSaveEntry,
  onRequireKeyGuide,
  onToast,
}: AnalyzeTabProps) {
  const t = TRANSLATIONS[language];
  const cameraInputRef = useRef<HTMLInputElement>(null);
  const uploadInputRef = useRef<HTMLInputElement>(null);

  const [selectedSampleId, setSelectedSampleId] = useState<string | null>(null);
  const [imageDataUrl, setImageDataUrl] = useState<string | null>(null);
  const [thumbnailDataUrl, setThumbnailDataUrl] = useState<string | null>(null);
  const [exifStripped, setExifStripped] = useState(false);
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const [studentCode, setStudentCode] = useState('');
  const [gradeGroup, setGradeGroup] = useState<GradeGroup>('lower');
  const [emotions, setEmotions] = useState<EmotionKey[]>([]);
  const [processTraces, setProcessTraces] = useState<ProcessTraceKey[]>([]);
  const [teacherNote, setTeacherNote] = useState('');

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [errorCanRetry, setErrorCanRetry] = useState(false);
  const [resultMode, setResultMode] = useState<'none' | 'sample' | 'live'>('none');
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [editableNote, setEditableNote] = useState('');
  const [showTheory, setShowTheory] = useState(false);
  const [showReferences, setShowReferences] = useState(false);
  const [copiedCard, setCopiedCard] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  const existingCodes = Array.from(
    new Set(timelineEntries.map((e) => e.studentCode).filter(Boolean))
  );

  useEffect(() => {
    if (resultMode === 'sample' && selectedSampleId) {
      const sample = SAMPLE_ARTWORKS.find((s) => s.id === selectedSampleId);
      if (sample) {
        setResult(sample.analysis[language]);
        setTeacherNote(sample.teacherNote[language]);
        setEditableNote(sample.teacherNote[language]);
      }
    }
  }, [language, resultMode, selectedSampleId]);

  const prevResetRef = useRef(resetSignal);
  useEffect(() => {
    if (resetSignal !== prevResetRef.current) {
      prevResetRef.current = resetSignal;
      setSelectedSampleId(null);
      setImageDataUrl(null);
      setThumbnailDataUrl(null);
      setExifStripped(false);
      setStudentCode('');
      setGradeGroup('lower');
      setEmotions([]);
      setProcessTraces([]);
      setTeacherNote('');
      setEditableNote('');
      setResult(null);
      setResultMode('none');
      setShowTheory(false);
      setErrorMsg(null);
      setJustSaved(false);
    }
  }, [resetSignal]);

  const prevPrefillNonceRef = useRef<number | null>(null);
  useEffect(() => {
    if (prefillTarget && prefillTarget.nonce !== prevPrefillNonceRef.current) {
      prevPrefillNonceRef.current = prefillTarget.nonce;
      setSelectedSampleId(null);
      setImageDataUrl(null);
      setThumbnailDataUrl(null);
      setExifStripped(false);
      setStudentCode(prefillTarget.code);
      setGradeGroup(prefillTarget.gradeGroup);
      setEmotions([]);
      setProcessTraces([]);
      setTeacherNote('');
      setEditableNote('');
      setResult(null);
      setResultMode('none');
      setShowTheory(false);
      setErrorMsg(null);
      setJustSaved(false);
    }
  }, [prefillTarget]);

  const prevAutoSampleRef = useRef(0);
  useEffect(() => {
    if (autoSampleNonce > 0 && autoSampleNonce !== prevAutoSampleRef.current) {
      prevAutoSampleRef.current = autoSampleNonce;
      const firstSample = SAMPLE_ARTWORKS[0];
      if (firstSample) {
        handleLoadSample(firstSample);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoSampleNonce]);

  const handleLoadSample = (sample: SampleArtwork) => {
    setSelectedSampleId(sample.id);
    setImageDataUrl(null);
    setThumbnailDataUrl(null);
    setExifStripped(false);
    setStudentCode(sample.studentCode);
    setGradeGroup(sample.gradeGroup);
    setEmotions([...sample.emotions]);
    setProcessTraces([...sample.processTraces]);
    setTeacherNote(sample.teacherNote[language]);
    setEditableNote(sample.teacherNote[language]);
    setResult(sample.analysis[language]);
    setResultMode('sample');
    setShowTheory(false);
    setErrorMsg(null);
    setJustSaved(false);
    onToast(t.analyze.sampleLoadedToast);
  };

  const processFile = async (file: File | undefined) => {
    if (!file || !file.type.startsWith('image/')) return;
    setIsProcessingImage(true);
    setErrorMsg(null);
    try {
      const processed = await processArtworkImage(file);
      setSelectedSampleId(null);
      setImageDataUrl(processed.analysisDataUrl);
      setThumbnailDataUrl(processed.thumbnailDataUrl);
      setExifStripped(true);
      setResultMode('none');
      setResult(null);
      setJustSaved(false);
    } catch {
      setErrorMsg(t.analyze.errorGeneric);
    } finally {
      setIsProcessingImage(false);
    }
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    await processFile(file);
  };

  const handleClearImage = () => {
    setSelectedSampleId(null);
    setImageDataUrl(null);
    setThumbnailDataUrl(null);
    setExifStripped(false);
    setResult(null);
    setResultMode('none');
    setJustSaved(false);
  };

  const toggleEmotion = (key: EmotionKey) => {
    setEmotions((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const toggleTrace = (key: ProcessTraceKey) => {
    setProcessTraces((prev) =>
      prev.includes(key) ? prev.filter((item) => item !== key) : [...prev, key]
    );
  };

  const getPreviousHistoryForCode = (code: string) => {
    const clean = code.trim();
    if (!clean) return [];
    return timelineEntries.filter(
      (entry) => entry.studentCode.toLowerCase() === clean.toLowerCase()
    );
  };

  const activeSample = selectedSampleId
    ? SAMPLE_ARTWORKS.find((s) => s.id === selectedSampleId) || null
    : null;

  const handleAnalyze = async () => {
    if (!imageDataUrl && !activeSample) {
      setErrorMsg(t.analyze.needImageError);
      return;
    }

    setErrorMsg(null);
    setErrorCanRetry(false);
    setIsAnalyzing(true);
    setJustSaved(false);

    const priorEntries = getPreviousHistoryForCode(studentCode).slice(-5);

    try {
      const outcome = await runArtworkAnalysis({
        language,
        gradeGroup,
        studentCode: studentCode.trim() || 'Anonymous',
        emotions,
        processTraces,
        teacherNote,
        imageDataUrl: imageDataUrl || undefined,
        sampleDescription:
          !imageDataUrl && activeSample ? activeSample.descriptionForPrompt : undefined,
        previousHistory: priorEntries.map((entry) => ({
          date: entry.date,
          gradeGroup: entry.gradeGroup,
          emotions: entry.emotions,
          processTraces: entry.processTraces,
          teacherNote: entry.teacherNote,
          savedEmpathy: entry.analysis.empathy_prompt,
          savedPraise: entry.analysis.process_praise,
        })),
        userApiKey,
        hasServerKey,
      });

      const isComplete =
        Boolean(outcome.data) &&
        outcome.data!.empathy_prompt.trim().length > 0 &&
        outcome.data!.process_praise.trim().length > 0 &&
        outcome.data!.next_step.trim().length > 0 &&
        outcome.data!.sel_question.trim().length > 0;

      if (!outcome.ok || !outcome.data || !isComplete) {
        setResult(null);
        setResultMode('none');
        if (outcome.code === 'NO_API_KEY') {
          setErrorMsg(t.analyze.errorNoKey);
          onRequireKeyGuide();
          return;
        }
        if (outcome.code === 'INVALID_API_KEY') {
          setErrorMsg(t.analyze.errorInvalidKey);
          onRequireKeyGuide();
          return;
        }
        if (outcome.code === 'RELAY_DISABLED') {
          setErrorMsg(t.analyze.errorRelayDisabled);
          return;
        }
        if (outcome.code === 'INVALID_INVITE_CODE') {
          setErrorMsg(t.analyze.errorInvalidInviteCode);
          onRequireKeyGuide();
          return;
        }
        if (outcome.code === 'QUOTA_EXCEEDED') {
          setErrorMsg(t.analyze.errorQuota);
          return;
        }
        if (outcome.code === 'SERVICE_UNAVAILABLE' || (outcome.ok && !isComplete)) {
          setErrorMsg(t.analyze.errorServiceUnavailable);
          setErrorCanRetry(true);
          return;
        }
        setErrorMsg(t.analyze.errorGeneric);
        setErrorCanRetry(true);
        return;
      }

      setResult(outcome.data);
      setResultMode('live');
      setEditableNote(teacherNote);
      setShowTheory(false);
    } catch {
      setResult(null);
      setResultMode('none');
      setErrorMsg(t.analyze.errorServiceUnavailable);
      setErrorCanRetry(true);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleCopyPromptForGemini = async () => {
    const prompt = buildStandalonePrompt({
      language,
      gradeGroup,
      studentCode: studentCode.trim() || 'Anonymous',
      emotions,
      processTraces,
      teacherNote,
      previousHistory: getPreviousHistoryForCode(studentCode),
      artworkDescription: activeSample?.descriptionForPrompt,
    });
    try {
      await navigator.clipboard.writeText(prompt);
      onToast(t.analyze.promptCopiedToast, {
        label: t.analyze.openGeminiLink,
        href: 'https://gemini.google.com',
      });
    } catch {
      onToast(t.analyze.promptCopiedToast);
    }
  };

  const handleCopyText = async (cardKey: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedCard(cardKey);
      onToast(t.common.copiedToast);
      window.setTimeout(() => {
        setCopiedCard((prev) => (prev === cardKey ? null : prev));
      }, 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  const handleSaveToTimeline = () => {
    if (!result) return;
    const now = new Date();
    const dateStr = now.toISOString().slice(0, 10);
    const code = studentCode.trim() || 'Student-01';
    const sampleSvgId: SampleSvgId | undefined = activeSample?.svgId;

    const newEntry: TimelineEntry = {
      id: `entry-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      studentCode: code,
      date: dateStr,
      createdAt: now.getTime(),
      gradeGroup,
      emotions: [...emotions],
      processTraces: [...processTraces],
      teacherNote: editableNote.trim(),
      thumbnailDataUrl: thumbnailDataUrl || undefined,
      sampleSvgId,
      analysis: { ...result },
      isDemo: false,
    };

    const ok = onSaveEntry(newEntry);
    if (ok) {
      setJustSaved(true);
      onToast(t.analyze.savedToTimeline);
    }
  };

  const previousMatches = getPreviousHistoryForCode(studentCode);

  return (
    <div className="min-w-0">
      {/* Zone A: Page Header + Instant Sample Selector Bar */}
      <div className="zone-header px-5 py-5 sm:px-6">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h1 className="text-[24px] font-extrabold tracking-tight text-[#111111] leading-tight">
              {t.tabs.analyze}
            </h1>
            <span className="text-[12.5px] font-normal text-[#555555]">
              {t.analyze.inputHeading}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[12px] font-bold text-[#52606D] whitespace-nowrap">
              {t.analyze.sampleStripLabel}
            </span>
            {SAMPLE_ARTWORKS.map((sample) => {
              const isSelected = selectedSampleId === sample.id;
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => handleLoadSample(sample)}
                  className={`min-h-[34px] rounded-[6px] border px-3 py-1 text-xs font-semibold transition-colors ${
                    isSelected
                      ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                      : 'border-[#CBD5E1] bg-[#FFFFFF] text-[#111111] hover:border-[#111111] hover:bg-[#F4F7FA]'
                  }`}
                >
                  {sample.chipLabel[language]}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Zone B: Slate Content Tray hosting Input Card vs Result Cards */}
      <div className="zone-tray p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-start">
          {/* LEFT: Input Card */}
          <section
            className={`record-card min-w-0 p-5 border-l-4 ${
              gradeGroup === 'lower' ? 'border-l-[#2563EB]' : 'border-l-[#0F766E]'
            } lg:col-span-5`}
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3">
              <h2 className="text-[18px] font-extrabold tracking-tight text-[#111111]">
                {t.analyze.inputHeading}
              </h2>
              {(imageDataUrl || activeSample) && (
                <button
                  type="button"
                  onClick={handleClearImage}
                  className="btn-secondary inline-flex min-h-[30px] items-center gap-1 px-2.5 py-1 text-xs"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>{t.analyze.clearImage}</span>
                </button>
              )}
            </div>

            {/* Camera & Upload */}
            <div className="grid grid-cols-2 gap-2.5">
              <input
                ref={cameraInputRef}
                type="file"
                accept="image/*"
                capture="environment"
                onChange={handleFileChange}
                className="hidden"
              />
              <input
                ref={uploadInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => cameraInputRef.current?.click()}
                className="btn-secondary flex min-h-[42px] items-center justify-center gap-1.5 px-2 text-[13px]"
              >
                <Camera className="h-4 w-4 shrink-0" />
                <span>{t.analyze.takePhoto}</span>
              </button>
              <button
                type="button"
                onClick={() => uploadInputRef.current?.click()}
                className="btn-secondary flex min-h-[42px] items-center justify-center gap-1.5 px-2 text-[13px]"
              >
                <ImagePlus className="h-4 w-4 shrink-0" />
                <span>{t.analyze.uploadImage}</span>
              </button>
            </div>

            {/* Thumbnail Frame */}
            <div className="relative mt-4 pt-1.5">
              <span
                className="pointer-events-none absolute right-3 top-0 z-10 text-[#52606D]"
                aria-hidden="true"
              >
                <Paperclip className="h-5 w-5 rotate-12" strokeWidth={1.8} />
              </span>
              <div className="thumb-frame overflow-hidden p-2">
                {isProcessingImage ? (
                  <div className="flex h-44 flex-col items-center justify-center gap-2 text-[12.5px] font-medium text-[#555555]">
                    <Loader2 className="h-5 w-5 animate-spin text-[#2563EB]" />
                    <span>{t.analyze.processingImage}</span>
                  </div>
                ) : imageDataUrl ? (
                  <img
                    src={imageDataUrl}
                    alt="Uploaded student artwork"
                    referrerPolicy="no-referrer"
                    className="h-52 w-full object-contain"
                  />
                ) : activeSample ? (
                  <SampleArtworkSvg svgId={activeSample.svgId} className="h-52 w-full" />
                ) : (
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => uploadInputRef.current?.click()}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        uploadInputRef.current?.click();
                      }
                    }}
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={(e) => {
                      e.preventDefault();
                      setIsDragging(false);
                      void processFile(e.dataTransfer.files?.[0]);
                    }}
                    className={`flex h-40 cursor-pointer flex-col items-center justify-center gap-2 rounded-[6px] border border-dashed px-4 text-center transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-[-2px] ${
                      isDragging
                        ? 'border-[#2563EB] bg-[#EFF6FF]'
                        : 'border-[#CBD5E1] bg-transparent hover:border-[#2563EB] hover:bg-[#F0F6FE]'
                    }`}
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#CBD5E1] bg-[#FFFFFF] text-[#2563EB]">
                      <ImagePlus className="h-5 w-5" strokeWidth={2} />
                    </span>
                    <div className="space-y-1">
                      <p className="text-[14px] font-bold text-[#111111]">
                        {t.analyze.imagePlaceholder}
                      </p>
                      <p className="text-[12.5px] text-[#555555]">
                        {t.analyze.imagePlaceholderHint}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Clean info under print */}
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1.5">
                <p className="min-w-0 truncate text-[14px] font-bold text-[#111111]">
                  {activeSample
                    ? activeSample.title[language]
                    : studentCode.trim()
                      ? studentCode.trim()
                      : t.grades[gradeGroup]}
                </p>
                {exifStripped && (
                  <span className="inline-flex items-center gap-1 rounded-[4px] border border-[#BFDBFE] bg-[#EFF6FF] px-2 py-0.5 text-[11px] font-bold text-[#1D4ED8]">
                    <ShieldCheck className="h-3 w-3 shrink-0" />
                    <span>{t.analyze.exifStripped}</span>
                  </span>
                )}
              </div>
            </div>

            {/* Observation Fields inside subtle compartment */}
            <div className="mt-4 space-y-4 rounded-[8px] border border-[#E2E8F0] bg-[#F4F7FA] p-3.5">
              {/* Student code */}
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <label htmlFor="student-code" className="text-[12px] font-bold text-[#52606D]">
                    {t.analyze.studentCodeLabel}
                  </label>
                  <span className="text-[11px] text-[#555555]">{t.analyze.studentCodeHint}</span>
                </div>
                <input
                  id="student-code"
                  type="text"
                  maxLength={24}
                  value={studentCode}
                  onChange={(e) => setStudentCode(e.target.value)}
                  placeholder={t.analyze.studentCodePlaceholder}
                  className="index-input h-10 w-full px-3 text-[14px] font-medium placeholder:font-normal placeholder:text-[#6B7280]"
                />
                {existingCodes.length > 0 && (
                  <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                    <span className="text-[11px] font-bold text-[#52606D]">
                      {t.analyze.existingCodesLabel}:
                    </span>
                    {existingCodes.slice(0, 6).map((code) => (
                      <button
                        key={code}
                        type="button"
                        onClick={() => setStudentCode(code)}
                        className={`rounded-[4px] px-1.5 py-0.5 text-[11px] font-bold transition-colors ${
                          studentCode.trim() === code
                            ? 'bg-[#111111] text-[#FFFFFF]'
                            : 'bg-[#FFFFFF] border border-[#CBD5E1] text-[#1D4ED8] hover:border-[#2563EB]'
                        }`}
                      >
                        {code}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Grade Group */}
              <div className="space-y-1.5">
                <span className="block text-[12px] font-bold text-[#52606D]">
                  {t.analyze.gradeLabel}
                </span>
                <div className="grid grid-cols-2 overflow-hidden rounded-[6px] border border-[#CBD5E1] bg-[#FFFFFF]">
                  <button
                    type="button"
                    onClick={() => setGradeGroup('lower')}
                    className={`min-h-[38px] px-2 py-1 text-xs font-semibold leading-tight transition-colors ${
                      gradeGroup === 'lower'
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#F4F7FA]'
                    }`}
                  >
                    {t.grades.lower}
                  </button>
                  <button
                    type="button"
                    onClick={() => setGradeGroup('upper')}
                    className={`min-h-[38px] border-l border-[#CBD5E1] px-2 py-1 text-xs font-semibold leading-tight transition-colors ${
                      gradeGroup === 'upper'
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#111111] hover:bg-[#F4F7FA]'
                    }`}
                  >
                    {t.grades.upper}
                  </button>
                </div>
              </div>

              {/* Emotions */}
              <div className="space-y-1.5">
                <span className="block text-[12px] font-bold text-[#52606D]">
                  {t.analyze.emotionsLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {ALL_EMOTIONS.map((key) => {
                    const active = emotions.includes(key);
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleEmotion(key)}
                        className={`min-h-[32px] rounded-[6px] border px-2.5 py-1 text-xs font-semibold transition-colors ${
                          active
                            ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                            : 'border-[#CBD5E1] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
                        }`}
                      >
                        {t.emotions[key]}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Process Traces */}
              <div className="space-y-1.5">
                <span className="block text-[12px] font-bold text-[#52606D]">
                  {t.analyze.tracesLabel}
                </span>
                <div className="grid grid-cols-1 gap-1.5 sm:grid-cols-2">
                  {ALL_TRACES.map((key) => {
                    const checked = processTraces.includes(key);
                    return (
                      <label
                        key={key}
                        className="flex min-h-[32px] cursor-pointer items-center gap-2 text-xs text-[#1F2937]"
                      >
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleTrace(key)}
                          className="h-4 w-4 shrink-0 accent-[#111111]"
                        />
                        <span className={checked ? 'font-bold text-[#111111]' : 'font-normal'}>
                          {t.traces[key]}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* 1-line teacher note */}
              <div className="space-y-1.5">
                <label htmlFor="teacher-note" className="block text-[12px] font-bold text-[#52606D]">
                  {t.analyze.teacherNoteLabel}
                </label>
                <input
                  id="teacher-note"
                  type="text"
                  maxLength={300}
                  value={teacherNote}
                  onChange={(e) => setTeacherNote(e.target.value)}
                  placeholder={t.analyze.teacherNotePlaceholder}
                  className="index-input h-10 w-full px-3 text-[14px] placeholder:text-[#6B7280]"
                />
              </div>
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="mt-3 space-y-2.5 rounded-[6px] border border-[#FCA5A5] bg-[#FEF2F2] px-3.5 py-3 text-xs font-semibold leading-relaxed text-[#991B1B]"
              >
                <p>{errorMsg}</p>
                {errorCanRetry && (
                  <button
                    type="button"
                    disabled={isAnalyzing}
                    onClick={handleAnalyze}
                    className="btn-secondary inline-flex min-h-[34px] items-center justify-center px-3 py-1 text-xs text-[#111111]"
                  >
                    {t.analyze.retryButton}
                  </button>
                )}
              </div>
            )}

            {/* Primary & Secondary CTAs */}
            <div className="mt-4 space-y-2.5">
              <button
                type="button"
                disabled={isAnalyzing}
                onClick={handleAnalyze}
                className="btn-primary-blue flex min-h-[46px] w-full items-center justify-center gap-2 text-[14px]"
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>{t.analyze.analyzingButton}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-4 w-4" />
                    <span>{t.analyze.analyzeButton}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={handleCopyPromptForGemini}
                className="btn-secondary flex min-h-[42px] w-full flex-wrap items-center justify-center gap-1.5 text-center text-xs"
              >
                <Copy className="h-3.5 w-3.5 shrink-0" />
                <span>{t.analyze.copyPromptButton}</span>
                <ExternalLink className="h-3 w-3 shrink-0" />
              </button>
            </div>
          </section>

          {/* RIGHT: Result Cards */}
          <section className="min-w-0 space-y-4 lg:col-span-7">
            {!result && !isAnalyzing ? (
              <div className="record-card flex min-h-[340px] flex-col items-start justify-center gap-3 p-6 sm:p-8">
                <h2 className="max-w-lg text-[18px] font-extrabold tracking-tight text-[#111111]">
                  {t.analyze.emptyResultTitle}
                </h2>
                <p className="max-w-lg text-[14.5px] font-normal leading-[1.65] text-[#1F2937]">
                  {t.analyze.emptyResultBody}
                </p>
                <p className="text-[12.5px] font-semibold text-[#1D4ED8]">
                  {t.analyze.emptyResultHint}
                </p>
              </div>
            ) : isAnalyzing ? (
              <div className="record-card space-y-4 p-6">
                <div className="flex items-center gap-2.5 text-[15px] font-bold text-[#111111]">
                  <Loader2 className="h-5 w-5 animate-spin text-[#2563EB]" />
                  <span>{t.analyze.analyzingButton}</span>
                </div>
                <div className="space-y-4">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="space-y-2 border-t border-[#E2E8F0] pt-4">
                      <div className="h-4 w-32 animate-pulse rounded bg-[#E8EEF4]" />
                      <div className="h-4 w-full animate-pulse rounded bg-[#E8EEF4]" />
                      <div className="h-4 w-4/5 animate-pulse rounded bg-[#E8EEF4]" />
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              result && (
                <>
                  {/* Result Header Card */}
                  <div className="record-card flex flex-wrap items-center justify-between gap-2 px-5 py-3.5">
                    <h2 className="text-[18px] font-extrabold tracking-tight text-[#111111]">
                      {t.analyze.resultHeading}
                    </h2>
                    <span className={resultMode === 'sample' ? 'demo-badge' : 'text-[12.5px] text-[#555555]'}>
                      {resultMode === 'sample'
                        ? t.analyze.samplePreviewNote
                        : t.analyze.liveResultNote}
                      {' · '}
                      {t.gradeShort[gradeGroup]}
                    </span>
                  </div>

                  {/* Growth Comparison Card */}
                  {(result.growth_comparison || previousMatches.length > 0) && (
                    <div className="record-card border-l-4 border-l-[#0F766E] p-4 sm:p-5">
                      <div className="mb-1.5 flex items-center gap-2">
                        <TrendingUp className="h-4 w-4 shrink-0 text-[#0F766E]" />
                        <h3 className="text-[15px] font-bold text-[#111111]">
                          {t.analyze.growthComparisonTitle}
                          {studentCode.trim() ? ` · ${studentCode.trim()}` : ''}
                        </h3>
                      </div>
                      <p className="text-[14.5px] leading-[1.65] text-[#1F2937]">
                        {result.growth_comparison ||
                          `${previousMatches.length} ${
                            language === 'ko'
                              ? '건의 이전 기록이 있어요. 실시간 분석 시 변화를 자동으로 비교해 드립니다.'
                              : language === 'ja'
                                ? '件の過去記録があります。リアルタイム分析で変化を比較します。'
                                : 'earlier session(s) found for this code. Live analysis compares progress automatically.'
                          }`}
                      </p>
                    </div>
                  )}

                  {/* Feedback Cards */}
                  <div className="record-card divide-y divide-[#E2E8F0] px-5 py-1">
                    {[
                      { key: 'empathy', title: t.analyze.empathyTitle, text: result.empathy_prompt },
                      { key: 'praise', title: t.analyze.praiseTitle, text: result.process_praise },
                      { key: 'next', title: t.analyze.nextStepTitle, text: result.next_step },
                      { key: 'sel', title: t.analyze.selQuestionTitle, text: result.sel_question },
                    ].map((item) => {
                      const isCopied = copiedCard === item.key;
                      return (
                        <div key={item.key} className="min-w-0 py-4">
                          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                            <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#111111]">
                              <CheckSquare className="h-4 w-4 shrink-0 text-[#2563EB]" />
                              <span>{item.title}</span>
                            </h3>
                            <button
                              type="button"
                              onClick={() => handleCopyText(item.key, item.text)}
                              className="btn-secondary inline-flex min-h-[30px] shrink-0 items-center gap-1 px-2.5 py-1 text-xs"
                            >
                              {isCopied ? (
                                <>
                                  <Check className="h-3.5 w-3.5 text-[#2563EB]" />
                                  <span>{t.analyze.copied}</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-3.5 w-3.5" />
                                  <span>{t.analyze.copy}</span>
                                </>
                              )}
                            </button>
                          </div>
                          <p className="pl-6 text-[14.5px] font-normal leading-[1.65] text-[#1F2937]">
                            “{item.text}”
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  {/* Collapsible Theoretical Basis Accordion Card */}
                  <div className="record-card overflow-hidden">
                    <div className="p-4 sm:px-5">
                      <button
                        type="button"
                        onClick={() => setShowTheory((prev) => !prev)}
                        aria-expanded={showTheory}
                        className="btn-toggle-link flex w-full items-center justify-between gap-2 text-left text-[13px]"
                      >
                        <span className="min-w-0">
                          {showTheory
                            ? t.analyze.theoryToggleOpen
                            : t.analyze.theoryToggleClosed}
                        </span>
                        {showTheory ? (
                          <ChevronUp className="h-4 w-4 shrink-0" />
                        ) : (
                          <ChevronDown className="h-4 w-4 shrink-0" />
                        )}
                      </button>
                    </div>
                    {showTheory && (
                      <div className="space-y-4 border-t border-[#E2E8F0] bg-[#F4F7FA] p-5 text-[14.5px] leading-[1.65]">
                        <div>
                          <h4 className="text-[12px] font-bold text-[#52606D]">
                            {t.analyze.lowenfeldLabel}
                          </h4>
                          <p className="mt-1 text-[#1F2937]">{result.lowenfeld_stage_note}</p>
                        </div>
                        <div className="border-t border-[#D5DEE8] pt-3.5">
                          <h4 className="text-[12px] font-bold text-[#52606D]">
                            {t.analyze.studioHabitLabel}
                          </h4>
                          <p className="mt-1 text-[#1F2937]">{result.studio_habit_note}</p>
                        </div>
                        <div className="border-t border-[#D5DEE8] pt-3.5">
                          <h4 className="text-[12px] font-bold text-[#52606D]">
                            {t.analyze.caselLabel}
                          </h4>
                          <p className="mt-1 text-[#1F2937]">{result.casel_note}</p>
                        </div>

                        <p className="rounded-[6px] border border-[#CBD5E1] bg-[#FFFFFF] px-3 py-2 text-[12px] leading-relaxed text-[#52606D]">
                          {THEORY_META.nonClinicalDisclaimer[language]}
                        </p>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#D5DEE8] pt-3.5">
                          <button
                            type="button"
                            onClick={() => setShowReferences((prev) => !prev)}
                            aria-expanded={showReferences}
                            className="btn-toggle-link inline-flex items-center gap-1.5 text-xs"
                          >
                            <span>
                              {showReferences
                                ? THEORY_META.referencesToggleCloseLabel[language]
                                : `${THEORY_META.referencesToggleLabel[language]} (${CORE_REFERENCES.length})`}
                            </span>
                            {showReferences ? (
                              <ChevronUp className="h-3.5 w-3.5 shrink-0" />
                            ) : (
                              <ChevronDown className="h-3.5 w-3.5 shrink-0" />
                            )}
                          </button>

                          <a
                            href={THEORY_META.archiveNotebookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-secondary inline-flex min-h-[34px] items-center gap-1.5 px-3 py-1.5 text-xs text-[#1D4ED8] hover:border-[#2563EB] hover:bg-[#EFF6FF]"
                          >
                            <span>{THEORY_META.archiveButtonLabel[language]}</span>
                            <ExternalLink className="h-3.5 w-3.5 shrink-0" />
                          </a>
                        </div>

                        {showReferences && (
                          <div className="rounded-[6px] border border-[#D5DEE8] bg-[#FFFFFF] p-3.5">
                            <ol className="list-decimal space-y-1.5 pl-5 text-[12px] leading-relaxed text-[#334155]">
                              {CORE_REFERENCES.map((ref) => (
                                <li key={ref.id}>{ref.text}</li>
                              ))}
                            </ol>
                            <p className="mt-2.5 text-[11px] text-[#555555]">
                              v{THEORY_META.version} · {THEORY_META.lastUpdated}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Teacher Edit & Save Card */}
                  <div className="record-card p-5">
                    <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2">
                      <label
                        htmlFor="editable-feedback-note"
                        className="text-[12px] font-bold text-[#52606D]"
                      >
                        {t.analyze.editNoteLabel}
                      </label>
                      <span className="text-[12.5px] text-[#555555]">{t.analyze.editNoteHint}</span>
                    </div>
                    <textarea
                      id="editable-feedback-note"
                      rows={3}
                      maxLength={600}
                      value={editableNote}
                      onChange={(e) => {
                        setEditableNote(e.target.value);
                        setJustSaved(false);
                      }}
                      className="index-input w-full p-3 text-[14.5px] leading-[1.65]"
                    />
                    <div className="mt-3 flex justify-end">
                      <button
                        type="button"
                        onClick={handleSaveToTimeline}
                        className="btn-primary-dark inline-flex min-h-[44px] items-center gap-2 text-[14px]"
                      >
                        <BookmarkCheck className="h-4 w-4 shrink-0" />
                        <span>
                          {justSaved ? t.analyze.savedToTimeline : t.analyze.saveToTimeline}
                        </span>
                      </button>
                    </div>
                  </div>
                </>
              )
            )}
          </section>
        </div>
      </div>
    </div>
  );
}
