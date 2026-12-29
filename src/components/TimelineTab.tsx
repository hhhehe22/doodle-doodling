import { useMemo, useRef, useState, type ChangeEvent } from 'react';
import {
  ArrowLeft,
  CheckSquare,
  ChevronDown,
  ChevronUp,
  Download,
  FileSpreadsheet,
  Loader2,
  Lock,
  Pencil,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Upload,
} from 'lucide-react';
import { DEMO_GROWTH_SUMMARY, DEMO_STUDENT_CODE } from '../data/samples';
import { TRANSLATIONS } from '../i18n/translations';
import type { GradeGroup, GrowthSummaryResult, Language, TimelineEntry } from '../types';
import { runGrowthSummary } from '../utils/aiClient';
import {
  buildTimelineCsv,
  parseImportedTimelineJson,
  triggerFileDownload,
} from '../utils/storage';
import { SampleArtworkSvg } from './SampleArtworkSvg';

interface TimelineTabProps {
  language: Language;
  entries: TimelineEntry[];
  userApiKey: string;
  hasServerKey: boolean;
  onDeleteEntry: (id: string) => void;
  onUpdateEntry: (id: string, nextNote: string) => void;
  onImportEntries: (entries: TimelineEntry[]) => void;
  onClearAll: () => void;
  onAddArtworkForStudent: (code: string, gradeGroup: GradeGroup) => void;
  onGoToAnalyze: () => void;
  onRequireKeyGuide: () => void;
  onToast: (message: string) => void;
}

interface StudentFolder {
  code: string;
  gradeGroup: GradeGroup;
  entries: TimelineEntry[]; // oldest -> newest
  latestEntry: TimelineEntry;
  earliestEntry: TimelineEntry;
  hasDemo: boolean;
}

type GradeFilter = 'all' | 'lower' | 'upper';

export function TimelineTab({
  language,
  entries,
  userApiKey,
  hasServerKey,
  onDeleteEntry,
  onUpdateEntry,
  onImportEntries,
  onClearAll,
  onAddArtworkForStudent,
  onGoToAnalyze,
  onRequireKeyGuide,
  onToast,
}: TimelineTabProps) {
  const t = TRANSLATIONS[language];
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeStudentCode, setActiveStudentCode] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [gradeFilter, setGradeFilter] = useState<GradeFilter>('all');
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const [expandedEntryIds, setExpandedEntryIds] = useState<Record<string, boolean>>({});
  const [editingEntryId, setEditingEntryId] = useState<string | null>(null);
  const [editingNoteDraft, setEditingNoteDraft] = useState('');

  const [summaryByCode, setSummaryByCode] = useState<Record<string, GrowthSummaryResult>>({});
  const [isSummarizing, setIsSummarizing] = useState(false);
  const [summaryError, setSummaryError] = useState<string | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const studentFolders = useMemo<StudentFolder[]>(() => {
    const map = new Map<string, TimelineEntry[]>();
    for (const entry of entries) {
      const code = (entry.studentCode || 'Anonymous').trim();
      const list = map.get(code) || [];
      list.push(entry);
      map.set(code, list);
    }

    const folders: StudentFolder[] = [];
    for (const [code, list] of map.entries()) {
      const sorted = list.slice().sort((a, b) => a.createdAt - b.createdAt);
      const latestEntry = sorted[sorted.length - 1];
      folders.push({
        code,
        gradeGroup: latestEntry.gradeGroup,
        entries: sorted,
        latestEntry,
        earliestEntry: sorted[0],
        hasDemo: sorted.some((e) => e.isDemo),
      });
    }

    return folders.sort((a, b) => b.latestEntry.createdAt - a.latestEntry.createdAt);
  }, [entries]);

  const filteredFolders = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return studentFolders.filter((folder) => {
      if (gradeFilter !== 'all' && folder.gradeGroup !== gradeFilter) return false;
      if (q && !folder.code.toLowerCase().includes(q)) return false;
      return true;
    });
  }, [studentFolders, searchQuery, gradeFilter]);

  const activeFolder = activeStudentCode
    ? studentFolders.find((f) => f.code === activeStudentCode) || null
    : null;

  const formatEmotionSnippet = (folder: StudentFolder): string => {
    const firstEmotions = folder.earliestEntry.emotions;
    const lastEmotions = folder.latestEntry.emotions;
    const first = firstEmotions[0] ? t.emotions[firstEmotions[0]] : '';
    const last = lastEmotions[lastEmotions.length - 1]
      ? t.emotions[lastEmotions[lastEmotions.length - 1]]
      : lastEmotions[0]
        ? t.emotions[lastEmotions[0]]
        : '';

    if (folder.entries.length >= 2 && first && last && first !== last) {
      return `${first} → ${last}`;
    }
    const list = folder.latestEntry.emotions.map((e) => t.emotions[e]);
    return list.length > 0 ? list.join(' · ') : '—';
  };

  const toggleExpanded = (id: string) => {
    setExpandedEntryIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const startEditingNote = (entry: TimelineEntry) => {
    setEditingEntryId(entry.id);
    setEditingNoteDraft(entry.teacherNote);
  };

  const commitEditingNote = (id: string) => {
    onUpdateEntry(id, editingNoteDraft.trim());
    setEditingEntryId(null);
    setEditingNoteDraft('');
    onToast(t.timeline.noteUpdatedToast);
  };

  const handleGenerateSummary = async (folder: StudentFolder) => {
    if (folder.entries.length < 2) {
      setSummaryError(t.timeline.needTwoEntries);
      return;
    }

    if (folder.code === DEMO_STUDENT_CODE) {
      setSummaryByCode((prev) => ({
        ...prev,
        [DEMO_STUDENT_CODE]: DEMO_GROWTH_SUMMARY[language],
      }));
      setSummaryError(null);
      return;
    }

    setSummaryError(null);
    setIsSummarizing(true);
    try {
      const outcome = await runGrowthSummary({
        language,
        studentCode: folder.code,
        entries: folder.entries.map((e) => ({
          date: e.date,
          gradeGroup: e.gradeGroup,
          emotions: e.emotions,
          processTraces: e.processTraces,
          teacherNote: e.teacherNote,
          processPraise: e.analysis.process_praise,
          nextStep: e.analysis.next_step,
        })),
        userApiKey,
        hasServerKey,
      });

      if (!outcome.ok || !outcome.data) {
        if (outcome.code === 'NO_API_KEY') {
          setSummaryError(t.analyze.errorNoKey);
          onRequireKeyGuide();
          return;
        }
        if (outcome.code === 'INVALID_API_KEY') {
          setSummaryError(t.analyze.errorInvalidKey);
          onRequireKeyGuide();
          return;
        }
        if (outcome.code === 'RELAY_DISABLED') {
          setSummaryError(t.analyze.errorRelayDisabled);
          return;
        }
        if (outcome.code === 'INVALID_INVITE_CODE') {
          setSummaryError(t.analyze.errorInvalidInviteCode);
          onRequireKeyGuide();
          return;
        }
        if (outcome.code === 'QUOTA_EXCEEDED') {
          setSummaryError(t.analyze.errorQuota);
          return;
        }
        if (outcome.code === 'SERVICE_UNAVAILABLE') {
          setSummaryError(t.analyze.errorServiceUnavailable);
          return;
        }
        setSummaryError(t.analyze.errorGeneric);
        return;
      }

      setSummaryByCode((prev) => ({
        ...prev,
        [folder.code]: outcome.data!,
      }));
    } catch {
      setSummaryError(t.analyze.errorGeneric);
    } finally {
      setIsSummarizing(false);
    }
  };

  const handleExportJson = () => {
    const payload = JSON.stringify(
      { app: 'Doodle Doodling', exportedAt: new Date().toISOString(), entries },
      null,
      2
    );
    triggerFileDownload(
      payload,
      `doodle-doodling-backup-${new Date().toISOString().slice(0, 10)}.json`,
      'application/json'
    );
    onToast(t.timeline.exportSuccess);
  };

  const handleExportCsv = () => {
    const targetEntries = activeFolder ? activeFolder.entries : entries;
    const csv = buildTimelineCsv(targetEntries);
    triggerFileDownload(
      csv,
      `doodle-doodling-records-${new Date().toISOString().slice(0, 10)}.csv`,
      'text/csv;charset=utf-8'
    );
    onToast(t.timeline.exportSuccess);
  };

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    try {
      const text = await file.text();
      const imported = parseImportedTimelineJson(text);
      if (imported.length === 0) {
        onToast(t.timeline.importError);
        return;
      }
      onImportEntries(imported);
      onToast(t.timeline.importSuccess(imported.length));
    } catch {
      onToast(t.timeline.importError);
    }
  };

  // ==========================================================
  // LEVEL 2: INDIVIDUAL STUDENT TIMELINE VIEW
  // ==========================================================
  if (activeFolder) {
    const hasMultiple = activeFolder.entries.length >= 2;
    const activeSummary =
      activeFolder.code === DEMO_STUDENT_CODE
        ? DEMO_GROWTH_SUMMARY[language]
        : summaryByCode[activeFolder.code] || null;

    const displayedEntries =
      sortOrder === 'newest'
        ? activeFolder.entries.slice().reverse()
        : activeFolder.entries;

    return (
      <div className="min-w-0">
        {/* Zone A: Detail Page Header & Controls */}
        <div className="zone-header px-5 py-5 sm:px-6">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="min-w-0 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setActiveStudentCode(null);
                  setSummaryError(null);
                  setEditingEntryId(null);
                }}
                className="btn-secondary inline-flex min-h-[40px] items-center gap-1.5 text-xs"
              >
                <ArrowLeft className="h-4 w-4 shrink-0" />
                <span>{t.timeline.backToFolders}</span>
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-[24px] font-extrabold tracking-tight text-[#111111] leading-tight">
                  {activeFolder.code}
                </h1>
                <span
                  className={`rounded-[4px] border px-2 py-0.5 text-[11px] font-bold ${
                    activeFolder.gradeGroup === 'lower'
                      ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]'
                      : 'border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]'
                  }`}
                >
                  {t.gradeShort[activeFolder.gradeGroup]}
                </span>
                {activeFolder.hasDemo && (
                  <span className="demo-badge">{t.timeline.demoTag}</span>
                )}
                <span className="text-[12.5px] text-[#555555] tabular-nums">
                  · {t.timeline.recordCount(activeFolder.entries.length)}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  onAddArtworkForStudent(activeFolder.code, activeFolder.gradeGroup)
                }
                className="btn-primary-blue inline-flex min-h-[44px] items-center justify-center gap-1.5 text-[13.5px]"
              >
                <Plus className="h-4 w-4 shrink-0" />
                <span>{t.timeline.addArtworkForStudent}</span>
              </button>
            </div>
          </div>

          <p className="mt-3 flex items-center gap-1.5 text-[12.5px] text-[#555555]">
            <Lock className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
            <span>{t.timeline.privacyBanner}</span>
          </p>
        </div>

        {/* Zone B: Slate Content Tray */}
        <div className="zone-tray space-y-4 p-4 sm:p-5">
          {/* Cumulative Growth Card */}
          <section className="record-card border-l-4 border-l-[#2563EB] p-5">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 space-y-2">
                <h2 className="text-[18px] font-extrabold text-[#111111]">
                  {t.timeline.emotionTrailLabel}
                </h2>
                <div className="flex flex-wrap items-center gap-1.5 text-[12.5px] font-semibold text-[#111111]">
                  {activeFolder.entries.map((entry, idx) => (
                    <span key={entry.id} className="inline-flex items-center gap-1.5">
                      {idx > 0 && (
                        <span className="font-bold text-[#52606D]" aria-hidden="true">
                          →
                        </span>
                      )}
                      <span className="rounded-[6px] border border-[#E2E8F0] bg-[#F4F7FA] px-2.5 py-1">
                        <span className="mr-1.5 text-[11px] font-normal text-[#555555] tabular-nums">
                          {entry.date.slice(5)}
                        </span>
                        {entry.emotions.length > 0
                          ? entry.emotions.map((e) => t.emotions[e]).join('/')
                          : '—'}
                      </span>
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => handleGenerateSummary(activeFolder)}
                disabled={!hasMultiple || isSummarizing}
                className="btn-primary-blue inline-flex min-h-[42px] shrink-0 items-center justify-center gap-1.5 text-[13px] whitespace-nowrap"
              >
                {isSummarizing ? (
                  <>
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    <span>{t.timeline.generatingSummary}</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t.timeline.generateSummary}</span>
                  </>
                )}
              </button>
            </div>

            {!hasMultiple && (
              <p className="mt-3 rounded-[6px] border border-[#E2E8F0] bg-[#F4F7FA] px-3 py-2 text-[12.5px] text-[#555555]">
                {t.timeline.unlockHint}
              </p>
            )}

            {summaryError && (
              <div
                role="alert"
                className="mt-3 rounded-[6px] border border-[#FCA5A5] bg-[#FEF2F2] px-3 py-2 text-xs font-semibold text-[#991B1B]"
              >
                {summaryError}
              </div>
            )}

            {hasMultiple && activeSummary && (
              <div className="mt-4 space-y-3 border-t border-[#E2E8F0] pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[15px] font-bold text-[#111111]">
                    {t.timeline.summaryTitle} · {activeFolder.code}
                  </h3>
                  {activeFolder.code === DEMO_STUDENT_CODE && (
                    <span className="demo-badge">{t.timeline.summaryDemoBadge}</span>
                  )}
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="rounded-[8px] border border-[#E2E8F0] bg-[#F4F7FA] p-3.5">
                    <p className="flex items-center gap-1.5 text-[12px] font-bold text-[#52606D]">
                      <CheckSquare className="h-3.5 w-3.5 text-[#2563EB]" />
                      <span>{t.timeline.summaryOverview}</span>
                    </p>
                    <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[#1F2937]">
                      {activeSummary.overview}
                    </p>
                  </div>
                  <div className="rounded-[8px] border border-[#E2E8F0] bg-[#F4F7FA] p-3.5 space-y-2.5">
                    <div>
                      <p className="flex items-center gap-1.5 text-[12px] font-bold text-[#52606D]">
                        <CheckSquare className="h-3.5 w-3.5 text-[#2563EB]" />
                        <span>{t.timeline.summaryEmotionShift}</span>
                      </p>
                      <p className="mt-1 text-[14.5px] font-bold text-[#111111]">
                        {activeSummary.emotional_shift}
                      </p>
                    </div>
                    <div>
                      <p className="text-[12px] font-bold text-[#52606D]">
                        {t.timeline.summaryNextTip}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-[1.6] text-[#1F2937]">
                        {activeSummary.next_class_tip}
                      </p>
                    </div>
                  </div>
                </div>
                <div className="memo-block">
                  <p className="text-[12px] font-bold text-[#52606D]">
                    {t.timeline.summaryProcessGrowth}
                  </p>
                  <p className="mt-1 text-[14.5px] leading-[1.65] text-[#1F2937]">
                    {activeSummary.process_growth}
                  </p>
                </div>
              </div>
            )}
          </section>

          {/* Sort Bar */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
            <span className="text-[12.5px] font-bold text-[#52606D] tabular-nums">
              {t.timeline.recordCount(displayedEntries.length)}
            </span>
            <div className="flex overflow-hidden rounded-[6px] border border-[#CBD5E1] bg-[#FFFFFF]">
              <button
                type="button"
                onClick={() => setSortOrder('newest')}
                className={`min-h-[34px] px-3 text-xs font-semibold whitespace-nowrap ${
                  sortOrder === 'newest'
                    ? 'bg-[#111111] text-[#FFFFFF]'
                    : 'text-[#111111] hover:bg-[#F4F7FA]'
                }`}
              >
                {t.timeline.sortNewest}
              </button>
              <button
                type="button"
                onClick={() => setSortOrder('oldest')}
                className={`min-h-[34px] border-l border-[#CBD5E1] px-3 text-xs font-semibold whitespace-nowrap ${
                  sortOrder === 'oldest'
                    ? 'bg-[#111111] text-[#FFFFFF]'
                    : 'text-[#111111] hover:bg-[#F4F7FA]'
                }`}
              >
                {t.timeline.sortOldest}
              </button>
            </div>
          </div>

          {/* Individual Record Cards */}
          <div className="space-y-4">
            {displayedEntries.map((entry) => {
              const isExpanded = Boolean(expandedEntryIds[entry.id]);
              const isEditing = editingEntryId === entry.id;
              const isLower = entry.gradeGroup === 'lower';

              return (
                <article
                  key={entry.id}
                  className={`record-card min-w-0 border-l-4 p-4 sm:p-5 ${
                    isLower ? 'border-l-[#2563EB]' : 'border-l-[#0F766E]'
                  }`}
                >
                  <div className="flex min-w-0 flex-col gap-5 sm:flex-row">
                    {/* Left: Thumbnail Frame */}
                    <div className="thumb-frame h-40 w-full shrink-0 overflow-hidden p-2 sm:h-32 sm:w-44">
                      {entry.thumbnailDataUrl ? (
                        <img
                          src={entry.thumbnailDataUrl}
                          alt={`Artwork ${entry.studentCode} ${entry.date}`}
                          referrerPolicy="no-referrer"
                          className="h-full w-full rounded-[4px] object-cover"
                        />
                      ) : entry.sampleSvgId ? (
                        <SampleArtworkSvg svgId={entry.sampleSvgId} className="h-full w-full" />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center text-xs font-bold text-[#52606D]">
                          {entry.studentCode}
                        </div>
                      )}
                    </div>

                    {/* Right: Structured Metadata Compartments */}
                    <div className="min-w-0 flex-1 space-y-3">
                      {/* Meta header bar */}
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-[18px] font-extrabold text-[#111111] tabular-nums">
                            {entry.date}
                          </span>
                          <span
                            className={`rounded-[4px] border px-2 py-0.5 text-[11px] font-bold ${
                              isLower
                                ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]'
                                : 'border-[#99F6E4] bg-[#F0FDFA] text-[#0F766E]'
                            }`}
                          >
                            {t.gradeShort[entry.gradeGroup]}
                          </span>
                          {entry.isDemo && (
                            <span className="demo-badge">{t.timeline.demoTag}</span>
                          )}
                        </div>

                        {!entry.isDemo && (
                          <div className="flex flex-wrap items-center gap-1.5">
                            {!isEditing && (
                              <button
                                type="button"
                                onClick={() => startEditingNote(entry)}
                                className="btn-secondary inline-flex min-h-[30px] items-center gap-1 px-2.5 py-1 text-xs"
                              >
                                <Pencil className="h-3 w-3" />
                                <span>{t.timeline.editNote}</span>
                              </button>
                            )}
                            <button
                              type="button"
                              onClick={() => {
                                onDeleteEntry(entry.id);
                                if (activeFolder.entries.length <= 1) {
                                  setActiveStudentCode(null);
                                }
                              }}
                              className="inline-flex min-h-[30px] items-center gap-1 rounded-[6px] border border-[#CBD5E1] bg-[#FFFFFF] px-2.5 py-1 text-xs font-semibold text-[#555555] hover:border-[#FCA5A5] hover:bg-[#FEF2F2] hover:text-[#991B1B]"
                            >
                              <Trash2 className="h-3 w-3" />
                              <span>{t.timeline.deleteEntry}</span>
                            </button>
                          </div>
                        )}
                      </div>

                      {/* 2-col mini-boxes: Emotions & Process Traces */}
                      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        <div className="rounded-[6px] bg-[#F4F7FA] px-3 py-2">
                          <p className="text-[12px] font-bold text-[#52606D]">
                            {t.timeline.emotionFlowLabel}
                          </p>
                          <p className="mt-0.5 text-[14px] font-semibold text-[#111111]">
                            {entry.emotions.length > 0
                              ? entry.emotions.map((e) => t.emotions[e]).join(' · ')
                              : '—'}
                          </p>
                        </div>
                        <div className="rounded-[6px] bg-[#F4F7FA] px-3 py-2">
                          <p className="text-[12px] font-bold text-[#52606D]">
                            {t.timeline.tracesLabel}
                          </p>
                          <p className="mt-0.5 text-[14px] font-normal text-[#1F2937]">
                            {entry.processTraces.length > 0
                              ? entry.processTraces.map((tr) => t.traces[tr]).join(' · ')
                              : '—'}
                          </p>
                        </div>
                      </div>

                      {/* Teacher observation note (#F0F6FE + 3px #2563EB left bar) */}
                      {isEditing ? (
                        <div className="space-y-2">
                          <textarea
                            rows={2}
                            maxLength={600}
                            value={editingNoteDraft}
                            onChange={(e) => setEditingNoteDraft(e.target.value)}
                            className="index-input w-full p-2.5 text-[14.5px] leading-[1.65]"
                          />
                          <div className="flex flex-wrap items-center gap-2">
                            <button
                              type="button"
                              onClick={() => commitEditingNote(entry.id)}
                              className="btn-primary-dark min-h-[34px] px-3 py-1 text-xs"
                            >
                              {t.timeline.saveNote}
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingEntryId(null)}
                              className="btn-secondary min-h-[34px] px-3 py-1 text-xs"
                            >
                              {t.timeline.cancelEdit}
                            </button>
                          </div>
                        </div>
                      ) : (
                        entry.teacherNote && (
                          <div className="memo-block">
                            <p className="text-[12px] font-bold text-[#52606D]">
                              {t.timeline.teacherNoteLabel}
                            </p>
                            <p className="mt-0.5 text-[14.5px] font-normal leading-[1.65] text-[#1F2937]">
                              {entry.teacherNote}
                            </p>
                          </div>
                        )
                      )}

                      {/* Toggle saved prompts button */}
                      <div>
                        <button
                          type="button"
                          onClick={() => toggleExpanded(entry.id)}
                          className="btn-toggle-link inline-flex items-center gap-1.5 text-xs"
                        >
                          {isExpanded ? (
                            <ChevronUp className="h-3.5 w-3.5" />
                          ) : (
                            <ChevronDown className="h-3.5 w-3.5" />
                          )}
                          <span>{t.timeline.savedPromptsToggle}</span>
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="grid grid-cols-1 gap-3 rounded-[8px] border border-[#E2E8F0] bg-[#F4F7FA] p-4 sm:grid-cols-2">
                          <div>
                            <p className="text-[12px] font-bold text-[#52606D]">
                              {t.analyze.empathyTitle}
                            </p>
                            <p className="mt-1 text-[14px] leading-[1.65] text-[#1F2937]">
                              {entry.analysis.empathy_prompt}
                            </p>
                          </div>
                          <div>
                            <p className="text-[12px] font-bold text-[#52606D]">
                              {t.analyze.praiseTitle}
                            </p>
                            <p className="mt-1 text-[14px] leading-[1.65] text-[#1F2937]">
                              {entry.analysis.process_praise}
                            </p>
                          </div>
                          <div>
                            <p className="text-[12px] font-bold text-[#52606D]">
                              {t.analyze.nextStepTitle}
                            </p>
                            <p className="mt-1 text-[14px] leading-[1.65] text-[#1F2937]">
                              {entry.analysis.next_step}
                            </p>
                          </div>
                          <div>
                            <p className="text-[12px] font-bold text-[#52606D]">
                              {t.analyze.selQuestionTitle}
                            </p>
                            <p className="mt-1 text-[14px] leading-[1.65] text-[#1F2937]">
                              {entry.analysis.sel_question}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // ==========================================================
  // LEVEL 1: STUDENT FOLDER GRID (DEFAULT VIEW OF TAB 2)
  // ==========================================================
  return (
    <div className="min-w-0">
      {/* Zone A: Page Header + Filter/Control Bar */}
      <div className="zone-header px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#111111] leading-tight">
            {t.timeline.heading}
          </h1>
          <span className="text-[12.5px] text-[#555555] tabular-nums">
            {t.timeline.folderCount(filteredFolders.length)}
            {' · '}
            {t.timeline.sessionCount(entries.length)}
          </span>
        </div>

        <p className="mt-1.5 flex items-center gap-1.5 text-[12.5px] text-[#555555]">
          <Lock className="h-3.5 w-3.5 shrink-0 text-[#111111]" />
          <span>{t.timeline.privacyBanner}</span>
        </p>

        {/* Compact Toolbar: Search + Grade Filter + Backup Controls */}
        <div className="mt-4 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
            <div className="relative w-full sm:w-56">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#52606D]" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t.timeline.searchPlaceholder}
                aria-label={t.timeline.searchPlaceholder}
                className="index-input h-10 w-full pl-9 pr-3 text-xs font-medium placeholder:text-[#6B7280]"
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label={t.analyze.gradeLabel}>
              {(
                [
                  { id: 'all', label: t.timeline.filterAll },
                  { id: 'lower', label: t.timeline.filterLower },
                  { id: 'upper', label: t.timeline.filterUpper },
                ] as Array<{ id: GradeFilter; label: string }>
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setGradeFilter(opt.id)}
                  className={`min-h-[38px] rounded-[6px] border px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                    gradeFilter === opt.id
                      ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                      : 'border-[#CBD5E1] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              onChange={handleImportFile}
              className="hidden"
            />
            <button
              type="button"
              onClick={handleExportJson}
              className="btn-secondary inline-flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 text-xs whitespace-nowrap"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{t.timeline.exportJson}</span>
            </button>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="btn-secondary inline-flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 text-xs whitespace-nowrap"
            >
              <Upload className="h-3.5 w-3.5" />
              <span>{t.timeline.importJson}</span>
            </button>
            <button
              type="button"
              onClick={handleExportCsv}
              className="btn-secondary inline-flex min-h-[38px] items-center gap-1.5 px-3 py-1.5 text-xs whitespace-nowrap"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>{t.timeline.exportCsv}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowClearConfirm(true)}
              className="inline-flex min-h-[38px] items-center justify-center rounded-[7px] border border-[#CBD5E1] bg-[#FFFFFF] px-2.5 text-[#555555] hover:border-[#FCA5A5] hover:bg-[#FEF2F2] hover:text-[#991B1B]"
              aria-label={t.timeline.clearAll}
              title={t.timeline.clearAll}
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {showClearConfirm && (
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[#FCA5A5] bg-[#FEF2F2] px-4 py-3">
            <p className="text-xs font-semibold text-[#991B1B]">
              {t.timeline.clearConfirmTitle}
            </p>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setSummaryByCode({});
                  setShowClearConfirm(false);
                }}
                className="btn-primary-dark min-h-[34px] px-3 py-1 text-xs"
              >
                {t.timeline.clearConfirmYes}
              </button>
              <button
                type="button"
                onClick={() => setShowClearConfirm(false)}
                className="btn-secondary min-h-[34px] px-3 py-1 text-xs"
              >
                {t.timeline.clearConfirmCancel}
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Zone B: Slate Content Tray with Folder Cards */}
      <div className="zone-tray p-4 sm:p-5">
        {filteredFolders.length === 0 ? (
          <div className="record-card flex flex-col items-start gap-3 p-6 sm:p-8">
            <h2 className="text-[18px] font-extrabold text-[#111111]">
              {studentFolders.length === 0
                ? t.timeline.emptyTitle
                : t.timeline.noMatchingFolders}
            </h2>
            {studentFolders.length === 0 && (
              <>
                <p className="max-w-md text-[14.5px] leading-[1.65] text-[#1F2937]">
                  {t.timeline.emptyBody}
                </p>
                <button
                  type="button"
                  onClick={onGoToAnalyze}
                  className="btn-primary-blue min-h-[42px] text-[14px]"
                >
                  {t.timeline.goToAnalyze}
                </button>
              </>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredFolders.map((folder) => {
              const isLower = folder.gradeGroup === 'lower';
              return (
                <button
                  key={folder.code}
                  type="button"
                  onClick={() => {
                    setActiveStudentCode(folder.code);
                    setSummaryError(null);
                    setEditingEntryId(null);
                  }}
                  className={`group record-card flex h-full w-full min-w-0 flex-col border-l-4 p-4 text-left transition-colors hover:border-[#94A3B8] focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2 ${
                    isLower ? 'border-l-[#2563EB]' : 'border-l-[#0F766E]'
                  }`}
                >
                  {/* Card Meta Header Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-2.5">
                    <div className="flex min-w-0 items-center gap-2">
                      <span className="truncate text-[18px] font-extrabold text-[#111111]">
                        {folder.code}
                      </span>
                      {folder.hasDemo && (
                        <span className="demo-badge">{t.timeline.demoTag}</span>
                      )}
                    </div>
                    <span className="shrink-0 rounded-[4px] border border-[#CBD5E1] bg-[#F4F7FA] px-2 py-0.5 text-[11px] font-bold text-[#111111] tabular-nums whitespace-nowrap">
                      {t.timeline.recordCount(folder.entries.length)}
                    </span>
                  </div>

                  {/* Thumbnail Frame */}
                  <div className="thumb-frame mt-3 h-36 w-full overflow-hidden p-1.5">
                    {folder.latestEntry.thumbnailDataUrl ? (
                      <img
                        src={folder.latestEntry.thumbnailDataUrl}
                        alt={`Latest artwork for ${folder.code}`}
                        referrerPolicy="no-referrer"
                        className="h-full w-full rounded-[4px] object-cover"
                      />
                    ) : folder.latestEntry.sampleSvgId ? (
                      <SampleArtworkSvg
                        svgId={folder.latestEntry.sampleSvgId}
                        className="h-full w-full"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-xs font-bold text-[#52606D]">
                        {folder.code}
                      </div>
                    )}
                  </div>

                  {/* Emotion Flow + Grade / Date Footer */}
                  <div className="mt-3 flex w-full flex-col gap-2">
                    <div className="rounded-[6px] bg-[#F4F7FA] px-3 py-2">
                      <p className="text-[12px] font-bold text-[#52606D]">
                        {t.timeline.emotionFlowLabel}
                      </p>
                      <p className="mt-0.5 truncate text-[13.5px] font-semibold text-[#111111]">
                        {formatEmotionSnippet(folder)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-1 text-[12.5px] text-[#555555] tabular-nums">
                      <span
                        className={`font-bold ${isLower ? 'text-[#1D4ED8]' : 'text-[#0F766E]'}`}
                      >
                        {t.gradeShort[folder.gradeGroup]}
                      </span>
                      <span>
                        {t.timeline.lastUpdated} · {folder.latestEntry.date}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
