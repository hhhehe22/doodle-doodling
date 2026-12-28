import { Clock, MessageSquareHeart, Settings, ShieldCheck, Sparkles } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, TabId } from '../types';

interface HeaderProps {
  language: Language;
  activeTab: TabId;
  onChangeLanguage: (lang: Language) => void;
  onChangeTab: (tab: TabId) => void;
  onOpenGuide: () => void;
  hasKeyBadge: boolean;
}

const LANG_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'ko', label: 'KO' },
  { code: 'en', label: 'EN' },
  { code: 'ja', label: 'JP' },
];

const TAB_COLORS: Record<
  TabId,
  {
    inactiveBg: string;
    inactiveText: string;
    inactiveHover: string;
    activeTopBorder: string;
  }
> = {
  analyze: {
    inactiveBg: 'bg-[#C83E3E]',
    inactiveText: 'text-[#FFFFFF]',
    inactiveHover: 'hover:bg-[#AE3232]',
    activeTopBorder: 'border-t-[#C83E3E]',
  },
  timeline: {
    inactiveBg: 'bg-[#2563EB]',
    inactiveText: 'text-[#FFFFFF]',
    inactiveHover: 'hover:bg-[#1D4ED8]',
    activeTopBorder: 'border-t-[#2563EB]',
  },
  wall: {
    inactiveBg: 'bg-[#F6CC38]',
    inactiveText: 'text-[#111111]',
    inactiveHover: 'hover:bg-[#E5BA22]',
    activeTopBorder: 'border-t-[#F6CC38]',
  },
};

export function Header({
  language,
  activeTab,
  onChangeLanguage,
  onChangeTab,
  onOpenGuide,
  hasKeyBadge,
}: HeaderProps) {
  const t = TRANSLATIONS[language];

  const tabs: Array<{ id: TabId; label: string; icon: typeof Sparkles }> = [
    { id: 'analyze', label: t.tabs.analyze, icon: Sparkles },
    { id: 'timeline', label: t.tabs.timeline, icon: Clock },
    { id: 'wall', label: t.tabs.wall, icon: MessageSquareHeart },
  ];

  return (
    <>
      {/* Clean top header on Cool Blue-Gray #E8EEF4 */}
      <header className="sticky top-0 z-30 border-b border-[#D5DEE8] bg-[#E8EEF4]/95 backdrop-blur-sm">
        <div className="mx-auto flex h-14 max-w-[1120px] items-center justify-between gap-3 px-4 sm:px-6">
          {/* Brand */}
          <button
            type="button"
            onClick={() => onChangeTab('analyze')}
            className="flex shrink-0 items-center gap-2.5 rounded-[6px] text-left focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[6px] bg-[#111111] text-[#FFFFFF]">
              <svg
                viewBox="0 0 24 24"
                className="h-4.5 w-4.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M4 20l1.5-5L17 3.5l3.5 3.5L9 18.5 4 20z" />
                <path d="M14.5 6l3.5 3.5" />
              </svg>
            </span>
            <span className="flex flex-col leading-tight">
              <span className="text-[16px] font-extrabold tracking-tight text-[#111111] sm:text-[18px] whitespace-nowrap">
                {t.brand.name}
              </span>
              <span className="hidden text-[11px] font-normal text-[#555555] sm:block whitespace-nowrap">
                {t.brand.tagline}
              </span>
            </span>
          </button>

          {/* Right controls: Language switcher + Guide button */}
          <div className="flex shrink-0 items-center gap-2">
            <div
              className="flex items-center overflow-hidden rounded-[6px] border border-[#CBD5E1] bg-[#FFFFFF]"
              role="group"
              aria-label="Language switcher"
            >
              {LANG_OPTIONS.map((opt) => {
                const isActive = language === opt.code;
                return (
                  <button
                    key={opt.code}
                    type="button"
                    onClick={() => onChangeLanguage(opt.code)}
                    className={`min-h-[32px] px-2.5 text-xs font-bold whitespace-nowrap transition-colors ${
                      isActive
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'bg-[#FFFFFF] text-[#555555] hover:bg-[#F4F7FA] hover:text-[#111111]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onOpenGuide}
              aria-label={t.brand.guideAria}
              title={t.brand.guideAria}
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px] border border-[#CBD5E1] bg-[#FFFFFF] text-[#111111] transition-colors hover:border-[#111111] hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2"
            >
              <Settings className="h-4 w-4" />
              {hasKeyBadge && <span className="sr-only">API ready</span>}
            </button>
          </div>
        </div>
      </header>

      {/* Non-clinical slim notice + Exactly 3 distinct colored folder index tabs (no '+' tab) */}
      <div className="mx-auto max-w-[1120px] px-4 pt-4 sm:px-6 sm:pt-5">
        <p className="mb-3 flex items-center gap-1.5 text-[12.5px] font-normal text-[#555555]">
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#111111]" aria-hidden="true" />
          <span>{t.brand.nonClinicalBadge}</span>
        </p>

        <div
          className="flex flex-wrap items-end gap-1.5 sm:gap-2"
          role="tablist"
          aria-label="Folder index tabs"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const style = TAB_COLORS[tab.id];
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeTab(tab.id)}
                className={`relative z-10 min-h-[42px] rounded-t-[8px] px-4 py-2 text-[14px] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-[-2px] sm:px-6 ${
                  isActive
                    ? `-mb-px border border-[#D5DEE8] border-t-4 border-b-0 ${style.activeTopBorder} bg-[#FFFFFF] font-extrabold text-[#111111]`
                    : `border border-transparent font-bold ${style.inactiveBg} ${style.inactiveText} ${style.inactiveHover}`
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile crisp sticky bottom navigation */}
      <nav
        className="fixed bottom-0 left-0 right-0 z-40 border-t border-[#D5DEE8] bg-[#FFFFFF] pb-safe md:hidden"
        aria-label="Mobile navigation"
      >
        <div className="grid h-[58px] grid-cols-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const topColor =
              tab.id === 'analyze'
                ? 'border-t-[#C83E3E]'
                : tab.id === 'timeline'
                  ? 'border-t-[#2563EB]'
                  : 'border-t-[#F6CC38]';
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onChangeTab(tab.id)}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 border-t-[3px] transition-colors ${
                  isActive
                    ? `${topColor} bg-[#FFFFFF] text-[#111111]`
                    : 'border-t-transparent bg-[#FFFFFF] text-[#555555] hover:text-[#111111]'
                }`}
              >
                <Icon className="h-4.5 w-4.5" strokeWidth={isActive ? 2.5 : 1.9} />
                <span className={`text-[11px] leading-none whitespace-nowrap ${isActive ? 'font-extrabold' : 'font-medium'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
}
