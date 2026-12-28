import { useCallback, useEffect, useRef, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import { AnalyzeTab } from './components/AnalyzeTab';
import { GuideModal } from './components/GuideModal';
import { Header } from './components/Header';
import { TeacherWallTab } from './components/TeacherWallTab';
import { TimelineTab } from './components/TimelineTab';
import { TRANSLATIONS } from './i18n/translations';
import type { GradeGroup, Language, TabId, TimelineEntry, WallPost } from './types';
import {
  clearAllUserData,
  detectInitialLanguage,
  getUserApiKey,
  loadTimelineEntries,
  saveLanguage,
  saveTimelineEntries,
  saveUserApiKey,
  wallService,
} from './utils/storage';

interface ToastState {
  id: number;
  message: string;
  link?: { label: string; href: string };
}

export default function App() {
  const [language, setLanguage] = useState<Language>(() => detectInitialLanguage());
  const [activeTab, setActiveTab] = useState<TabId>('analyze');
  const [resetSignal] = useState(0);
  const [prefillTarget, setPrefillTarget] = useState<{
    code: string;
    gradeGroup: GradeGroup;
    nonce: number;
  } | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);

  const [hasServerKey, setHasServerKey] = useState(false);
  const [userApiKey, setUserApiKey] = useState<string>(() => getUserApiKey());

  const [timelineEntries, setTimelineEntries] = useState<TimelineEntry[]>(() =>
    loadTimelineEntries(detectInitialLanguage())
  );
  const [wallPosts, setWallPosts] = useState<WallPost[]>(() => wallService.loadPosts());

  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const t = TRANSLATIONS[language];

  const showToast = useCallback((message: string, link?: { label: string; href: string }) => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), message, link });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, link ? 6000 : 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    saveLanguage(language);
    setTimelineEntries(loadTimelineEntries(language));
  }, [language]);

  useEffect(() => {
    let active = true;
    fetch('/api/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data && typeof data.hasServerKey === 'boolean') {
          setHasServerKey(data.hasServerKey);
        }
      })
      .catch(() => {
        // Ignore network check failures; server routes report status cleanly on submit
      });
    return () => {
      active = false;
    };
  }, []);

  const handleSaveUserApiKey = (nextKey: string) => {
    setUserApiKey(nextKey);
    saveUserApiKey(nextKey);
  };

  const handleSaveTimelineEntry = (entry: TimelineEntry): boolean => {
    const next = [...timelineEntries, entry].sort((a, b) => a.createdAt - b.createdAt);
    const saved = saveTimelineEntries(next);
    if (!saved) {
      showToast(t.common.storageFullToast);
      return false;
    }
    setTimelineEntries(next);
    return true;
  };

  const handleDeleteTimelineEntry = (id: string) => {
    const next = timelineEntries.filter((e) => e.id !== id);
    saveTimelineEntries(next);
    setTimelineEntries(next);
    showToast(t.timeline.deletedToast);
  };

  const handleUpdateTimelineEntry = (id: string, nextNote: string) => {
    const next = timelineEntries.map((e) =>
      e.id === id ? { ...e, teacherNote: nextNote } : e
    );
    saveTimelineEntries(next);
    setTimelineEntries(next);
  };

  const handleAddArtworkForStudent = (code: string, gradeGroup: GradeGroup) => {
    setPrefillTarget({ code, gradeGroup, nonce: Date.now() });
    setActiveTab('analyze');
  };

  const handleImportTimelineEntries = (imported: TimelineEntry[]) => {
    const existingIds = new Set(timelineEntries.map((e) => e.id));
    const uniqueNew = imported.filter((e) => !existingIds.has(e.id));
    const next = [...timelineEntries, ...uniqueNew].sort((a, b) => a.createdAt - b.createdAt);
    if (!saveTimelineEntries(next)) {
      showToast(t.common.storageFullToast);
      return;
    }
    setTimelineEntries(next);
  };

  const handleClearAll = () => {
    clearAllUserData();
    setTimelineEntries(loadTimelineEntries(language));
    setWallPosts(wallService.loadPosts());
    showToast(t.timeline.clearedToast);
  };

  const handleCreateWallPost = (
    draft: Omit<WallPost, 'id' | 'cheers' | 'cheered' | 'createdAt'>
  ) => {
    const newPost: WallPost = {
      ...draft,
      id: `wall-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      cheers: 0,
      cheered: false,
      createdAt: Date.now(),
      isSeed: false,
    };
    const next = [newPost, ...wallPosts];
    setWallPosts(next);
    wallService.savePosts(next);
  };

  const handleToggleCheer = (id: string) => {
    const next = wallPosts.map((p) => {
      if (p.id !== id) return p;
      const nextCheered = !p.cheered;
      return {
        ...p,
        cheered: nextCheered,
        cheers: Math.max(0, p.cheers + (nextCheered ? 1 : -1)),
      };
    });
    setWallPosts(next);
    wallService.savePosts(next);
  };

  return (
    <div className="min-h-screen bg-[#E8EEF4] pb-20 md:pb-12 overflow-x-hidden">
      <Header
        language={language}
        activeTab={activeTab}
        onChangeLanguage={setLanguage}
        onChangeTab={setActiveTab}
        onOpenGuide={() => setGuideOpen(true)}
        hasKeyBadge={Boolean(userApiKey.trim()) || hasServerKey}
      />

      {/* Single pure white main sheet max-width 1120px attached seamlessly to active tab */}
      <div className="mx-auto max-w-[1120px] px-4 sm:px-6">
        <main className="paper-sheet overflow-hidden rounded-b-[10px] rounded-tr-[10px]">
          {activeTab === 'analyze' && (
            <AnalyzeTab
              language={language}
              timelineEntries={timelineEntries}
              userApiKey={userApiKey}
              resetSignal={resetSignal}
              prefillTarget={prefillTarget}
              onSaveEntry={handleSaveTimelineEntry}
              onRequireKeyGuide={() => setGuideOpen(true)}
              onToast={showToast}
            />
          )}
          {activeTab === 'timeline' && (
            <TimelineTab
              language={language}
              entries={timelineEntries}
              userApiKey={userApiKey}
              onDeleteEntry={handleDeleteTimelineEntry}
              onUpdateEntry={handleUpdateTimelineEntry}
              onImportEntries={handleImportTimelineEntries}
              onClearAll={handleClearAll}
              onAddArtworkForStudent={handleAddArtworkForStudent}
              onGoToAnalyze={() => setActiveTab('analyze')}
              onRequireKeyGuide={() => setGuideOpen(true)}
              onToast={showToast}
            />
          )}
          {activeTab === 'wall' && (
            <TeacherWallTab
              language={language}
              posts={wallPosts}
              onCreatePost={handleCreateWallPost}
              onToggleCheer={handleToggleCheer}
              onToast={showToast}
            />
          )}
        </main>
      </div>

      <GuideModal
        open={guideOpen}
        language={language}
        hasServerKey={hasServerKey}
        userApiKey={userApiKey}
        onSaveUserApiKey={handleSaveUserApiKey}
        onClose={() => setGuideOpen(false)}
        onToast={showToast}
      />

      {/* Crisp toast notification */}
      {toast && (
        <div
          key={toast.id}
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-4 right-4 z-50 mx-auto flex max-w-md items-center justify-between gap-3 rounded-[8px] border border-[#111111] bg-[#111111] px-4 py-3 text-xs font-semibold text-[#FFFFFF] shadow-[0_4px_16px_rgba(15,23,42,0.18)] md:bottom-6 md:left-auto md:right-6"
        >
          <span className="min-w-0 leading-snug">{toast.message}</span>
          <div className="flex shrink-0 items-center gap-2">
            {toast.link && (
              <a
                href={toast.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-[6px] bg-[#F6CC38] px-2.5 py-1 text-[11px] font-bold text-[#111111] hover:bg-[#E5BA22] whitespace-nowrap"
              >
                <span>{toast.link.label}</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            <button
              type="button"
              onClick={() => setToast(null)}
              aria-label={t.common.close}
              className="rounded-[4px] p-0.5 text-[#FFFFFF]/80 hover:text-[#FFFFFF]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
