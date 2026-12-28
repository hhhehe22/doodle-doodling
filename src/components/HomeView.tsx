import {
  ArrowRight,
  ClipboardCheck,
  MessageCircle,
  Settings,
  Smartphone,
} from 'lucide-react';
import { getEffectiveRelayUrl } from '../config/relayConfig';
import { THEORY_META } from '../data/theoryKnowledge';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, TabId, TimelineEntry } from '../types';
import { SampleArtworkSvg } from './SampleArtworkSvg';

interface HomeViewProps {
  language: Language;
  timelineEntries: TimelineEntry[];
  hasByokKey: boolean;
  hasInviteCode: boolean;
  skipHomeToAnalyze: boolean;
  onToggleSkipHome: (next: boolean) => void;
  onNavigateTab: (tab: TabId) => void;
  onTrySample: () => void;
  onOpenGuide: () => void;
}

export function HomeView({
  language,
  timelineEntries,
  hasByokKey,
  hasInviteCode,
  skipHomeToAnalyze,
  onToggleSkipHome,
  onNavigateTab,
  onTrySample,
  onOpenGuide,
}: HomeViewProps) {
  const t = TRANSLATIONS[language];
  const h = t.home;

  const uniqueStudents = new Set(
    timelineEntries.map((e) => (e.studentCode || 'Anonymous').trim())
  ).size;
  const totalRecords = timelineEntries.length;
  const hasRelay = Boolean(getEffectiveRelayUrl());

  const analyzeBadgeText = hasByokKey
    ? h.badgeByokConnected
    : hasRelay && hasInviteCode
      ? h.badgeInviteConnected
      : h.badgeTrialAvailable;

  const timelineBadgeText = h.badgeTimelineCount(uniqueStudents, totalRecords);
  const wallBadgeText = hasRelay ? h.badgeWallLive : h.badgeWallDemo;

  return (
    <div className="min-w-0 bg-[#FFFFFF] px-5 py-7 sm:px-9 sm:py-10">
      {/* 1. Cover Hero (2-col desktop / 1-col mobile) */}
      <section className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center lg:gap-10">
        {/* Left copy + CTAs */}
        <div className="min-w-0 space-y-5 lg:col-span-6">
          <p className="text-[13px] font-semibold tracking-tight text-[#64748B]">
            Elementary Art Observation &amp; SEL Companion
          </p>

          <h1 className="text-[36px] font-extrabold leading-[1.25] tracking-tight text-[#111111] sm:text-[42px] break-keep">
            {h.heroLine1}
            <br />
            {h.heroLine2}
            <br />
            {h.heroLine3}
          </h1>

          <p className="max-w-md text-[15px] font-normal leading-[1.6] text-[#475569] whitespace-pre-line">
            {h.heroSubtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigateTab('analyze')}
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-[8px] bg-[#2563EB] px-6 py-2.5 text-[14.5px] font-bold text-[#FFFFFF] transition-colors hover:bg-[#1D4ED8] focus-visible:outline-2 focus-visible:outline-[#111111] focus-visible:outline-offset-2"
            >
              <span>{h.ctaStart}</span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </button>
            <button
              type="button"
              onClick={onTrySample}
              className="inline-flex min-h-[46px] items-center justify-center rounded-[8px] border border-[#111111] bg-[#FFFFFF] px-6 py-2.5 text-[14.5px] font-bold text-[#111111] transition-colors hover:bg-[#F4F7FA] focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2"
            >
              {h.ctaSample}
            </button>
          </div>
        </div>

        {/* Right mini print-style preview card */}
        <div className="min-w-0 lg:col-span-6">
          <div className="rounded-2xl border border-[#DCE3EC] bg-[#F8FAFC] p-4 shadow-[0_1px_3px_rgba(15,23,42,0.04)] sm:p-5">
            <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#FFFFFF]">
              <SampleArtworkSvg svgId="xray-house" className="h-52 w-full sm:h-56" />
            </div>

            <div className="mt-3.5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[12.5px] font-extrabold text-[#111111]">
                  {h.previewPraiseTitle}
                </p>
                <ul className="mt-1.5 space-y-1 text-[11.5px] leading-snug text-[#475569]">
                  <li>· {h.previewPraiseBullet1}</li>
                  <li>· {h.previewPraiseBullet2}</li>
                </ul>
              </div>
              <div className="rounded-lg border border-[#E2E8F0] bg-[#FFFFFF] p-3">
                <p className="text-[12.5px] font-extrabold text-[#111111]">
                  {h.previewSelTitle}
                </p>
                <ul className="mt-1.5 space-y-1 text-[11.5px] leading-snug text-[#475569]">
                  <li>· {h.previewSelBullet1}</li>
                  <li>· {h.previewSelBullet2}</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Three Feature Shortcut Cards */}
      <section className="mt-9 grid grid-cols-1 gap-4 md:grid-cols-3">
        {/* Card 1: Analyze */}
        <button
          type="button"
          onClick={() => onNavigateTab('analyze')}
          className="group flex min-w-0 flex-col items-start overflow-hidden rounded-xl border border-[#CBD5E1] border-t-4 border-t-[#C83E3E] bg-[#FFFFFF] p-5 text-left transition-colors hover:border-[#94A3B8] hover:border-t-[#C83E3E] focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2"
        >
          <span className="text-[12px] font-extrabold tabular-nums text-[#C83E3E]">01</span>
          <h2 className="mt-1 text-[19px] font-extrabold text-[#111111]">{t.tabs.analyze}</h2>
          <p className="mt-1 text-[13.5px] text-[#475569]">{h.card1Desc}</p>
          <span className="mt-4 inline-flex items-center rounded-[5px] bg-[#FEF2F2] px-2.5 py-1 text-[11.5px] font-bold text-[#B91C1C]">
            {analyzeBadgeText}
          </span>
        </button>

        {/* Card 2: Growth Timeline */}
        <button
          type="button"
          onClick={() => onNavigateTab('timeline')}
          className="group flex min-w-0 flex-col items-start overflow-hidden rounded-xl border border-[#CBD5E1] border-t-4 border-t-[#2563EB] bg-[#FFFFFF] p-5 text-left transition-colors hover:border-[#94A3B8] hover:border-t-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2"
        >
          <span className="text-[12px] font-extrabold tabular-nums text-[#2563EB]">02</span>
          <h2 className="mt-1 text-[19px] font-extrabold text-[#111111]">{t.tabs.timeline}</h2>
          <p className="mt-1 text-[13.5px] text-[#475569]">{h.card2Desc}</p>
          <span className="mt-4 inline-flex items-center rounded-[5px] bg-[#EFF6FF] px-2.5 py-1 text-[11.5px] font-bold text-[#1D4ED8] tabular-nums">
            {timelineBadgeText}
          </span>
        </button>

        {/* Card 3: Teacher Wall */}
        <button
          type="button"
          onClick={() => onNavigateTab('wall')}
          className="group flex min-w-0 flex-col items-start overflow-hidden rounded-xl border border-[#CBD5E1] border-t-4 border-t-[#F6CC38] bg-[#FFFFFF] p-5 text-left transition-colors hover:border-[#94A3B8] hover:border-t-[#F6CC38] focus-visible:outline-2 focus-visible:outline-[#2563EB] focus-visible:outline-offset-2"
        >
          <span className="text-[12px] font-extrabold tabular-nums text-[#B45309]">03</span>
          <h2 className="mt-1 text-[19px] font-extrabold text-[#111111]">{t.tabs.wall}</h2>
          <p className="mt-1 text-[13.5px] text-[#475569]">{h.card3Desc}</p>
          <span className="mt-4 inline-flex items-center rounded-[5px] bg-[#FEF9C3] px-2.5 py-1 text-[11.5px] font-bold text-[#854D0E]">
            {wallBadgeText}
          </span>
        </button>
      </section>

      {/* 3. Three-Step Workflow Bar */}
      <section className="mt-6 rounded-xl border border-[#E2E8F0] bg-[#F4F7FA] px-5 py-4">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between md:gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] text-[#334155]">
              <Smartphone className="h-4.5 w-4.5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <span className="block text-[11px] font-bold tabular-nums text-[#64748B]">01</span>
              <p className="text-[13.5px] text-[#334155]">
                <strong className="font-extrabold text-[#111111]">{h.step1Title}</strong>
                {' · '}
                {h.step1Desc}
              </p>
            </div>
          </div>

          <ArrowRight
            className="hidden h-4 w-4 shrink-0 text-[#94A3B8] md:inline-flex"
            aria-hidden="true"
          />

          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] text-[#334155]">
              <ClipboardCheck className="h-4.5 w-4.5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <span className="block text-[11px] font-bold tabular-nums text-[#64748B]">02</span>
              <p className="text-[13.5px] text-[#334155]">
                <strong className="font-extrabold text-[#111111]">{h.step2Title}</strong>
                {' · '}
                {h.step2Desc}
              </p>
            </div>
          </div>

          <ArrowRight
            className="hidden h-4 w-4 shrink-0 text-[#94A3B8] md:inline-flex"
            aria-hidden="true"
          />

          <div className="flex min-w-0 items-center gap-3">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#DCE3EC] bg-[#FFFFFF] text-[#334155]">
              <MessageCircle className="h-4.5 w-4.5" strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <span className="block text-[11px] font-bold tabular-nums text-[#64748B]">03</span>
              <p className="text-[13.5px] text-[#334155]">
                <strong className="font-extrabold text-[#111111]">{h.step3Title}</strong>
                {' · '}
                {h.step3Desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Trust Guarantee 2-Col Boxes */}
      <section className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
        <div className="rounded-xl border border-[#E2E8F0] bg-[#F4F7FA] p-5">
          <h3 className="text-[16px] font-extrabold text-[#111111]">{h.trustTheoryTitle}</h3>
          <p className="mt-1.5 text-[14px] text-[#475569]">{h.trustTheoryBody}</p>
          <a
            href={THEORY_META.archiveNotebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center gap-1 text-[13.5px] font-semibold text-[#1D4ED8] underline underline-offset-4 hover:text-[#1E40AF]"
          >
            <span>{h.trustTheoryLink}</span>
            <ArrowRight className="h-3.5 w-3.5 shrink-0" />
          </a>
        </div>

        <div className="rounded-xl border border-[#DBEAFE] border-l-4 border-l-[#2563EB] bg-[#F0F6FE] p-5">
          <h3 className="text-[16px] font-extrabold text-[#111111]">{h.trustSafetyTitle}</h3>
          <p className="mt-1.5 text-[14px] text-[#475569]">{h.trustSafetyBody}</p>
          <span className="mt-3 inline-flex items-center rounded-[5px] bg-[#DBEAFE] px-2.5 py-1 text-[12px] font-bold text-[#1E40AF]">
            {h.trustSafetyBadge}
          </span>
        </div>
      </section>

      {/* 5. Bottom Utility Bar */}
      <footer className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#E2E8F0] pt-5">
        <div className="flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={onOpenGuide}
            className="btn-secondary inline-flex min-h-[38px] items-center gap-1.5 px-3.5 py-1.5 text-[13px]"
          >
            <Settings className="h-3.5 w-3.5 shrink-0" />
            <span>{h.footerAiSettings}</span>
          </button>

          <label className="inline-flex cursor-pointer items-center gap-2 text-[13px] font-medium text-[#475569]">
            <input
              type="checkbox"
              checked={skipHomeToAnalyze}
              onChange={(e) => onToggleSkipHome(e.target.checked)}
              className="h-4 w-4 shrink-0 rounded accent-[#2563EB]"
            />
            <span>{h.footerSkipHome}</span>
          </label>
        </div>

        <span className="text-[12.5px] font-medium text-[#64748B]">
          Doodle Doodling · #JPN26
        </span>
      </footer>
    </div>
  );
}
