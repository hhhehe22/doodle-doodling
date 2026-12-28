import { useEffect, useState } from 'react';
import {
  CheckSquare,
  ExternalLink,
  KeyRound,
  Loader2,
  ShieldAlert,
  Ticket,
  X,
} from 'lucide-react';
import {
  DEFAULT_RELAY_URL,
  getCustomRelayUrl,
  getEffectiveRelayUrl,
  isValidHttpsUrl,
  saveCustomRelayUrl,
  saveInviteCode,
  verifyInviteCode,
} from '../config/relayConfig';
import { CORE_REFERENCES, THEORY_META } from '../data/theoryKnowledge';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language } from '../types';

interface GuideModalProps {
  open: boolean;
  language: Language;
  hasServerKey: boolean;
  userApiKey: string;
  inviteCode: string;
  onSaveUserApiKey: (key: string) => void;
  onSaveInviteCode: (code: string) => void;
  onRelayUrlChange: () => void;
  onClose: () => void;
  onToast: (message: string) => void;
}

type VerifyBadge =
  | { kind: 'remaining'; count: number }
  | { kind: 'active' }
  | { kind: 'disabled' }
  | { kind: 'invalid' }
  | { kind: 'error' }
  | null;

export function GuideModal({
  open,
  language,
  hasServerKey,
  userApiKey,
  inviteCode,
  onSaveUserApiKey,
  onSaveInviteCode,
  onRelayUrlChange,
  onClose,
  onToast,
}: GuideModalProps) {
  const t = TRANSLATIONS[language];
  const [draftKey, setDraftKey] = useState(userApiKey);
  const [draftInvite, setDraftInvite] = useState(inviteCode);
  const [draftRelayUrl, setDraftRelayUrl] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [verifyBadge, setVerifyBadge] = useState<VerifyBadge>(null);

  useEffect(() => {
    setDraftKey(userApiKey);
    setDraftInvite(inviteCode);
    setDraftRelayUrl(getCustomRelayUrl());
    setVerifyBadge(null);
  }, [userApiKey, inviteCode, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const effectiveRelayUrl =
    draftRelayUrl.trim() && isValidHttpsUrl(draftRelayUrl)
      ? draftRelayUrl.trim()
      : getEffectiveRelayUrl();

  const activeSourceLabel = userApiKey.trim()
    ? t.guide.activeSourceByok
    : effectiveRelayUrl && inviteCode.trim()
      ? t.guide.activeSourceRelay
      : hasServerKey
        ? t.guide.activeSourceServer
        : t.guide.activeSourceNone;

  const handleSaveKey = () => {
    const trimmed = draftKey.trim();
    onSaveUserApiKey(trimmed);
    onToast(trimmed ? t.guide.byokSavedToast : t.guide.byokClearedToast);
  };

  const handleClearKey = () => {
    setDraftKey('');
    onSaveUserApiKey('');
    onToast(t.guide.byokClearedToast);
  };

  const handleVerifyInvite = async () => {
    const cleanedRelay = draftRelayUrl.trim();
    if (cleanedRelay && isValidHttpsUrl(cleanedRelay)) {
      saveCustomRelayUrl(cleanedRelay);
      onRelayUrlChange();
    } else if (!cleanedRelay) {
      saveCustomRelayUrl('');
      onRelayUrlChange();
    }

    const cleanedCode = draftInvite.trim();
    const targetUrl =
      cleanedRelay && isValidHttpsUrl(cleanedRelay)
        ? cleanedRelay
        : DEFAULT_RELAY_URL;

    if (!targetUrl || !isValidHttpsUrl(targetUrl)) {
      setVerifyBadge({ kind: 'error' });
      return;
    }
    if (!cleanedCode) {
      setVerifyBadge({ kind: 'invalid' });
      return;
    }

    setIsVerifying(true);
    setVerifyBadge(null);
    const res = await verifyInviteCode(cleanedCode, targetUrl);
    setIsVerifying(false);

    if (res.ok && res.data) {
      if (res.data.enabled === false) {
        setVerifyBadge({ kind: 'disabled' });
        return;
      }
      saveInviteCode(cleanedCode);
      onSaveInviteCode(cleanedCode);
      const rem =
        typeof res.data.remaining === 'number'
          ? res.data.remaining
          : typeof res.data.remainingCount === 'number'
            ? res.data.remainingCount
            : null;
      if (rem !== null) {
        setVerifyBadge({ kind: 'remaining', count: rem });
      } else {
        setVerifyBadge({ kind: 'active' });
      }
      return;
    }

    if (res.code === 'RELAY_DISABLED') {
      setVerifyBadge({ kind: 'disabled' });
    } else if (res.code === 'INVALID_INVITE_CODE') {
      setVerifyBadge({ kind: 'invalid' });
    } else if (res.code === 'QUOTA_EXCEEDED') {
      setVerifyBadge({ kind: 'remaining', count: 0 });
    } else {
      setVerifyBadge({ kind: 'error' });
    }
  };

  const handleClearInvite = () => {
    setDraftInvite('');
    setVerifyBadge(null);
    saveInviteCode('');
    onSaveInviteCode('');
    onToast(t.guide.inviteClearedToast);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-[#111111]/45 p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="guide-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="paper-sheet max-h-[90vh] w-full overflow-y-auto rounded-b-none rounded-t-[12px] p-6 sm:max-w-xl sm:rounded-[10px]">
        <div className="flex items-start justify-between gap-3 border-b border-[#D5DEE8] pb-4">
          <div>
            <h2 id="guide-modal-title" className="text-[18px] font-extrabold text-[#111111]">
              {t.guide.title}
            </h2>
            <p className="mt-0.5 text-[12.5px] text-[#555555]">{t.guide.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.guide.close}
            className="btn-secondary flex h-9 w-9 shrink-0 items-center justify-center p-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 space-y-5 text-[14.5px] leading-[1.65] text-[#1F2937]">
          {/* Active route summary */}
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[#E2E8F0] bg-[#F4F7FA] px-3.5 py-2.5 text-xs">
            <span className="font-bold text-[#52606D]">{t.guide.activeSourceLabel}</span>
            <span className="font-bold text-[#111111]">{activeSourceLabel}</span>
          </div>

          {/* Section ①: Admin-provided Invite Code (Apps Script Relay) */}
          <section className="space-y-2.5 border-b border-[#E2E8F0] pb-5">
            <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#111111]">
              <Ticket className="h-4 w-4 shrink-0 text-[#2563EB]" />
              <span>{t.guide.inviteTitle}</span>
            </h3>
            <p className="pl-6 text-[13.5px] text-[#555555]">{t.guide.inviteBody}</p>

            <div className="space-y-2.5 pl-6 pt-1">
              <div className="space-y-1">
                <label
                  htmlFor="invite-code-input"
                  className="block text-[12px] font-bold text-[#52606D]"
                >
                  {t.guide.inviteInputLabel}
                </label>
                <div className="flex flex-col gap-2 sm:flex-row">
                  <input
                    id="invite-code-input"
                    type="text"
                    autoComplete="off"
                    value={draftInvite}
                    onChange={(e) => {
                      setDraftInvite(e.target.value);
                      setVerifyBadge(null);
                    }}
                    placeholder={t.guide.inviteInputPlaceholder}
                    className="index-input h-10 flex-1 px-3 text-xs font-semibold"
                  />
                  <div className="flex gap-2">
                    <button
                      type="button"
                      disabled={isVerifying}
                      onClick={handleVerifyInvite}
                      className="btn-primary-blue inline-flex min-h-[40px] items-center justify-center gap-1.5 px-4 py-1.5 text-xs whitespace-nowrap"
                    >
                      {isVerifying && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                      <span>
                        {isVerifying ? t.guide.inviteVerifying : t.guide.inviteVerifyButton}
                      </span>
                    </button>
                    {(inviteCode || draftInvite) && (
                      <button
                        type="button"
                        onClick={handleClearInvite}
                        className="btn-secondary min-h-[40px] px-3 py-1.5 text-xs whitespace-nowrap"
                      >
                        {t.guide.inviteClearButton}
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Optional Relay URL override */}
              <div className="space-y-1">
                <label
                  htmlFor="relay-url-input"
                  className="block text-[11.5px] font-bold text-[#52606D]"
                >
                  {t.guide.inviteRelayUrlLabel}
                </label>
                <input
                  id="relay-url-input"
                  type="url"
                  autoComplete="off"
                  value={draftRelayUrl}
                  onChange={(e) => setDraftRelayUrl(e.target.value)}
                  onBlur={() => {
                    const cleaned = draftRelayUrl.trim();
                    if (!cleaned || isValidHttpsUrl(cleaned)) {
                      saveCustomRelayUrl(cleaned);
                      onRelayUrlChange();
                    }
                  }}
                  placeholder={t.guide.inviteRelayUrlPlaceholder}
                  className="index-input h-9 w-full px-3 text-[12px] font-mono"
                />
              </div>

              {!effectiveRelayUrl && (
                <p className="text-[12px] text-[#555555]">{t.guide.inviteRelayMissing}</p>
              )}

              {verifyBadge && (
                <div
                  role="status"
                  className={`inline-flex items-center rounded-[5px] border px-2.5 py-1 text-[12px] font-bold ${
                    verifyBadge.kind === 'active' ||
                    (verifyBadge.kind === 'remaining' && verifyBadge.count > 0)
                      ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]'
                      : verifyBadge.kind === 'disabled'
                        ? 'border-[#CBD5E1] bg-[#F1F5F9] text-[#475569]'
                        : 'border-[#FCA5A5] bg-[#FEF2F2] text-[#991B1B]'
                  }`}
                >
                  {verifyBadge.kind === 'remaining'
                    ? t.guide.inviteStatusRemaining(verifyBadge.count)
                    : verifyBadge.kind === 'active'
                      ? t.guide.inviteStatusActive
                      : verifyBadge.kind === 'disabled'
                        ? t.guide.inviteStatusDisabled
                        : verifyBadge.kind === 'invalid'
                          ? t.guide.inviteStatusInvalid
                          : t.guide.inviteStatusError}
                </div>
              )}
            </div>
          </section>

          {/* Section ②: BYOK Personal Gemini API Key */}
          <section className="space-y-2.5 border-b border-[#E2E8F0] pb-5">
            <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#111111]">
              <KeyRound className="h-4 w-4 shrink-0 text-[#111111]" />
              <span>{t.guide.section2Title}</span>
            </h3>
            <p className="pl-6 text-[13.5px] text-[#555555]">{t.guide.section2Body}</p>
            {hasServerKey && (
              <p className="pl-6 text-[12.5px] font-semibold text-[#111111]">
                {t.guide.serverKeyReady}
              </p>
            )}
            {userApiKey.trim() && (
              <p className="pl-6 text-[12.5px] font-bold text-[#1D4ED8]">{t.guide.byokActive}</p>
            )}

            <div className="space-y-2 pl-6 pt-1">
              <label htmlFor="byok-key-input" className="block text-[12px] font-bold text-[#52606D]">
                {t.guide.byokInputLabel}
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="byok-key-input"
                  type="password"
                  autoComplete="off"
                  value={draftKey}
                  onChange={(e) => setDraftKey(e.target.value)}
                  placeholder={t.guide.byokInputPlaceholder}
                  className="index-input h-10 flex-1 px-3 text-xs font-mono"
                />
                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={handleSaveKey}
                    className="btn-primary-dark min-h-[40px] px-4 py-1.5 text-xs whitespace-nowrap"
                  >
                    {t.guide.byokSave}
                  </button>
                  {userApiKey && (
                    <button
                      type="button"
                      onClick={handleClearKey}
                      className="btn-secondary min-h-[40px] px-3 py-1.5 text-xs whitespace-nowrap"
                    >
                      {t.guide.byokClear}
                    </button>
                  )}
                </div>
              </div>
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 pt-1 text-xs font-bold text-[#1D4ED8] underline-offset-2 hover:underline"
              >
                <span>{t.guide.byokLinkLabel}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </section>

          {/* Section ③: Try Without a Key */}
          <section className="space-y-2 border-b border-[#E2E8F0] pb-5">
            <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#111111]">
              <CheckSquare className="h-4 w-4 shrink-0 text-[#2563EB]" />
              <span>{t.guide.section1Title}</span>
            </h3>
            <p className="pl-6 text-[13.5px] text-[#555555]">{t.guide.section1Body}</p>
            <ul className="list-disc space-y-1 pl-10 text-[13.5px] text-[#1F2937]">
              <li>{t.guide.section1Step1}</li>
              <li>{t.guide.section1Step2}</li>
            </ul>
          </section>

          {/* Privacy & Ethics */}
          <section className="memo-block space-y-2">
            <h3 className="flex items-center gap-2 text-[15px] font-bold text-[#111111]">
              <ShieldAlert className="h-4 w-4 shrink-0 text-[#C83E3E]" />
              <span>{t.guide.section3Title}</span>
            </h3>
            <ul className="list-disc space-y-1.5 pl-6 text-[13.5px] leading-[1.65] text-[#1F2937]">
              <li>{t.guide.section3Point1}</li>
              <li>{t.guide.section3Point2}</li>
              <li>{t.guide.section3Point3}</li>
            </ul>
            <p className="pt-1 text-[12px] leading-relaxed text-[#52606D]">
              {THEORY_META.nonClinicalDisclaimer[language]}
            </p>
            <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5">
              <span className="text-[11px] font-medium text-[#555555]">
                {THEORY_META.version} · {THEORY_META.lastUpdated} ({CORE_REFERENCES.length} refs)
              </span>
              <a
                href={THEORY_META.archiveNotebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex min-h-[34px] items-center gap-1.5 px-3 py-1 text-xs text-[#1D4ED8] hover:border-[#2563EB] hover:bg-[#EFF6FF]"
              >
                <span>{THEORY_META.archiveButtonLabel[language]}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            </div>
          </section>
        </div>

        <div className="mt-6 flex justify-end border-t border-[#E2E8F0] pt-4">
          <button
            type="button"
            onClick={onClose}
            className="btn-primary-dark min-h-[42px] px-5 py-2 text-xs"
          >
            {t.guide.close}
          </button>
        </div>
      </div>
    </div>
  );
}
