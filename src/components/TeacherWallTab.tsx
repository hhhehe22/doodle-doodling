import { useState, type FormEvent } from 'react';
import { Pencil, Send, ShieldAlert } from 'lucide-react';
import { TRANSLATIONS } from '../i18n/translations';
import type { Language, StickyColor, WallCategory, WallPost } from '../types';

interface TeacherWallTabProps {
  language: Language;
  posts: WallPost[];
  wallMode: 'live' | 'demo';
  isLoadingWall: boolean;
  onCreatePost: (post: Omit<WallPost, 'id' | 'cheers' | 'cheered' | 'createdAt'>) => Promise<boolean> | void;
  onToggleCheer: (id: string) => void;
  onToast: (message: string) => void;
}

const LEFT_BAR_BY_CATEGORY: Record<Exclude<WallCategory, 'all'>, string> = {
  stuck: 'border-l-[#C83E3E]',
  prompts: 'border-l-[#2563EB]',
  ideas: 'border-l-[#F6CC38]',
};

const SWATCH_BG: Record<StickyColor, string> = {
  mustard: 'bg-[#F6CC38]',
  sage: 'bg-[#0F766E]',
  sky: 'bg-[#2563EB]',
  terracotta: 'bg-[#C83E3E]',
  cream: 'bg-[#CBD5E1]',
};

const COLOR_OPTIONS: StickyColor[] = ['mustard', 'terracotta', 'sky', 'sage'];
const FILTER_OPTIONS: WallCategory[] = ['all', 'stuck', 'prompts', 'ideas'];

export function TeacherWallTab({
  language,
  posts,
  wallMode,
  isLoadingWall,
  onCreatePost,
  onToggleCheer,
  onToast,
}: TeacherWallTabProps) {
  const t = TRANSLATIONS[language];

  const [filter, setFilter] = useState<WallCategory>('all');
  const [content, setContent] = useState('');
  const [author, setAuthor] = useState('');
  const [tag, setTag] = useState('');
  const [category, setCategory] = useState<Exclude<WallCategory, 'all'>>('prompts');
  const [color, setColor] = useState<StickyColor>('mustard');
  const [formError, setFormError] = useState<string | null>(null);
  const [isPosting, setIsPosting] = useState(false);

  const visiblePosts =
    filter === 'all' ? posts : posts.filter((p) => p.category === filter);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      setFormError(t.wall.emptyContentError);
      return;
    }
    setFormError(null);
    setIsPosting(true);
    try {
      const result = await onCreatePost({
        category,
        author: author.trim(),
        tag: tag.trim(),
        content: content.trim().slice(0, 500),
        color,
      });
      if (result !== false) {
        setContent('');
        setTag('');
        onToast(t.wall.postedToast);
      }
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div className="min-w-0">
      {/* Zone A: Page Header + Category Filter Bar */}
      <div className="zone-header px-5 py-5 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-[24px] font-extrabold tracking-tight text-[#111111] leading-tight">
              {t.wall.heading}
            </h1>
            <span
              className={`rounded-[4px] border px-2 py-0.5 text-[11px] font-bold ${
                wallMode === 'live'
                  ? 'border-[#BFDBFE] bg-[#EFF6FF] text-[#1D4ED8]'
                  : 'border-[#CBD5E1] bg-[#FFFFFF] text-[#52606D]'
              }`}
            >
              {wallMode === 'live' ? t.wall.liveWallBadge : t.wall.demoWallBadge}
            </span>
          </div>
          <span className="text-[12.5px] text-[#555555]">{t.wall.subtitle}</span>
        </div>

        <p className="mt-2 flex items-center gap-1.5 text-[12.5px] font-semibold text-[#111111]">
          <ShieldAlert className="h-3.5 w-3.5 shrink-0 text-[#C83E3E]" />
          <span>{t.wall.privacyBanner}</span>
        </p>

        {/* Category Filter Buttons */}
        <div className="mt-4 flex flex-wrap items-center gap-1.5">
          {FILTER_OPTIONS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`min-h-[38px] rounded-[6px] border px-3.5 text-xs font-semibold whitespace-nowrap transition-colors ${
                filter === cat
                  ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                  : 'border-[#CBD5E1] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
              }`}
            >
              {t.wall.categories[cat]}
            </button>
          ))}
        </div>
      </div>

      {/* Zone B: Slate Content Tray with Composer Card + Memo Cards */}
      <div className="zone-tray space-y-4 p-4 sm:p-5">
        {/* Composer Card */}
        <form onSubmit={handleSubmit} className="record-card space-y-3 p-4 sm:p-5">
          <textarea
            rows={2}
            maxLength={500}
            value={content}
            onChange={(e) => {
              setContent(e.target.value);
              if (formError) setFormError(null);
            }}
            placeholder={t.wall.composerPlaceholder}
            className="index-input w-full resize-none p-3 text-[14.5px] leading-[1.65] placeholder:text-[#6B7280]"
          />

          {formError && (
            <p role="alert" className="text-xs font-semibold text-[#991B1B]">
              {formError}
            </p>
          )}

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Exclude<WallCategory, 'all'>)}
              aria-label="Category"
              className="index-input h-10 px-3 text-xs font-semibold"
            >
              <option value="stuck">{t.wall.categories.stuck}</option>
              <option value="prompts">{t.wall.categories.prompts}</option>
              <option value="ideas">{t.wall.categories.ideas}</option>
            </select>
            <input
              type="text"
              maxLength={32}
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
              placeholder={t.wall.authorPlaceholder}
              className="index-input h-10 px-3 text-xs font-medium placeholder:text-[#6B7280]"
            />
            <input
              type="text"
              maxLength={32}
              value={tag}
              onChange={(e) => setTag(e.target.value)}
              placeholder={t.wall.tagPlaceholder}
              className="index-input h-10 px-3 text-xs font-medium placeholder:text-[#6B7280]"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <span className="text-[12px] font-bold text-[#52606D]">{t.wall.colorLabel}</span>
              <div className="flex items-center gap-1.5" role="group" aria-label={t.wall.colorLabel}>
                {COLOR_OPTIONS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setColor(c)}
                    aria-label={c}
                    className={`h-6 w-6 rounded-[4px] border ${SWATCH_BG[c]} ${
                      color === c
                        ? 'border-[#111111] ring-2 ring-[#111111] ring-offset-1'
                        : 'border-[#CBD5E1] hover:border-[#111111]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isPosting}
              className="btn-primary-dark inline-flex min-h-[42px] items-center gap-2 text-[13px] whitespace-nowrap"
            >
              <Send className="h-3.5 w-3.5" />
              <span>{t.wall.postButton}</span>
            </button>
          </div>
        </form>

        {/* Memo Card Grid */}
        {isLoadingWall && posts.length === 0 ? (
          <div className="record-card p-8 text-center text-[14.5px] font-medium text-[#555555]">
            {t.wall.loadingWall}
          </div>
        ) : visiblePosts.length === 0 ? (
          <div className="record-card p-8 text-center text-[14.5px] font-medium text-[#555555]">
            {t.wall.emptyList}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {visiblePosts.map((post) => {
              const displayContent = post.localizedContent
                ? post.localizedContent[language]
                : post.content;
              const displayAuthor = post.localizedAuthor
                ? post.localizedAuthor[language]
                : post.author ||
                  (language === 'ko'
                    ? '익명 교사'
                    : language === 'ja'
                      ? '匿名の先生'
                      : 'Anonymous Teacher');
              const displayTag = post.localizedTag ? post.localizedTag[language] : post.tag;

              return (
                <article
                  key={post.id}
                  className={`record-card flex min-w-0 flex-col justify-between gap-4 border-l-4 p-4 ${LEFT_BAR_BY_CATEGORY[post.category]}`}
                >
                  <div className="min-w-0 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-x-1.5 border-b border-[#E2E8F0] pb-2 text-[12px]">
                      <span className="font-bold text-[#52606D]">
                        {t.wall.categories[post.category]}
                      </span>
                      {displayTag && (
                        <>
                          <span aria-hidden="true" className="text-[#94A3B8]">
                            ·
                          </span>
                          <span className="font-normal text-[#555555]">{displayTag}</span>
                        </>
                      )}
                    </div>
                    <p className="text-[14.5px] font-normal leading-[1.65] text-[#1F2937] whitespace-pre-wrap">
                      {displayContent}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3">
                    <span className="min-w-0 truncate text-[12.5px] font-medium text-[#555555]">
                      {displayAuthor}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleCheer(post.id)}
                      aria-pressed={post.cheered}
                      className={`inline-flex min-h-[32px] shrink-0 items-center gap-1 rounded-[6px] border px-2.5 py-1 text-xs font-semibold tabular-nums transition-colors ${
                        post.cheered
                          ? 'border-[#111111] bg-[#111111] text-[#FFFFFF]'
                          : 'border-[#CBD5E1] bg-[#FFFFFF] text-[#111111] hover:border-[#111111]'
                      }`}
                    >
                      <Pencil className="h-3 w-3" />
                      <span>+{post.cheers}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <p className="pt-1 text-center text-[12.5px] text-[#555555]">
          {wallMode === 'live' ? t.wall.liveWallSyncNote : t.wall.syncNote}
        </p>
      </div>
    </div>
  );
}
