import React, { useMemo, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Heart,
  ImageOff,
  Plus,
  Search,
  Volume2,
} from 'lucide-react';
import type { PhotoPost } from '../data/photoPosts';
import { CATEGORY_LABELS, type LexiconCategory } from '../data/rutagnaLexicon';
import { exportPhotoPostCard } from '../utils/cardExporter';
import { speakOffline } from '../utils/speechHelper';

interface PhotoFeedProps {
  uiLang: 'am' | 'en';
  posts: PhotoPost[];
  likedIds: Record<string, boolean>;
  highlightedPostId: string | null;
  onToggleLike: (postId: string) => void;
  onOpenCreatePost: () => void;
  onSendToTranslator: (phrase: string) => void;
}

const FILTER_TABS: ('all' | LexiconCategory)[] = [
  'all',
  'hospitality',
  'market',
  'nature',
  'family',
  'culture',
  'greetings',
];

export const PhotoFeed: React.FC<PhotoFeedProps> = ({
  uiLang,
  posts,
  likedIds,
  highlightedPostId,
  onToggleLike,
  onOpenCreatePost,
  onSendToTranslator,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<'all' | LexiconCategory>('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [copiedPostId, setCopiedPostId] = useState<string | null>(null);
  const [downloadingPostId, setDownloadingPostId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const filteredPosts = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    return posts.filter((post) => {
      const catMatch = selectedCategory === 'all' || post.category === selectedCategory;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        post.rutagnaEthiopic.toLowerCase().includes(q) ||
        post.rutagnaLatin.toLowerCase().includes(q) ||
        post.amharic.toLowerCase().includes(q) ||
        post.english.toLowerCase().includes(q) ||
        post.location.toLowerCase().includes(q)
      );
    });
  }, [posts, selectedCategory, searchTerm]);

  const handleCopyPost = async (post: PhotoPost) => {
    const formatted = `${post.rutagnaEthiopic} (${post.rutagnaLatin})\nአማርኛ: ${post.amharic}\nEnglish: ${post.english}\n${post.culturalNoteAm}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedPostId(post.id);
      setTimeout(() => setCopiedPostId(null), 1600);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleDownloadCard = async (post: PhotoPost) => {
    setDownloadingPostId(post.id);
    try {
      await exportPhotoPostCard(post);
    } finally {
      setDownloadingPostId(null);
    }
  };

  return (
    <section
      id="photo-posts-section"
      className="border-t border-slate-200 bg-white py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {uiLang === 'am'
                ? 'ለህዝብ የቀረቡ የፎቶ ልጥፎች (በእነ ፎቶ)'
                : 'Public Cultural Photo Posts'}
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              {uiLang === 'am'
                ? 'እያንዳንዱ የሩጣንኛ ትምህርታዊ ልጥፍ ከእውነተኛ ፎቶ፣ አማርኛ እና እንግሊዝኛ ትርጉም ጋር ተቀምጧል። በፎቶ ካርድ አውርደው ለህዝብ ማጋራትም ይችላሉ።'
                : 'Every public Rutanigna entry pairs authentic photography with Amharic and English translations. Export any card as a ready-to-share photo postcard offline.'}
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenCreatePost}
            className="inline-flex min-h-[44px] items-center gap-2 self-start rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0 lg:self-auto"
          >
            <Plus className="h-4 w-4" />
            <span>
              {uiLang === 'am' ? 'አዲስ የፎቶ ልጥፍ አውጣ' : 'Publish Photo Post'}
            </span>
          </button>
        </div>

        {/* Filter & Search Toolbar */}
        <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-100 p-1">
            {FILTER_TABS.map((tab) => {
              const label =
                tab === 'all'
                  ? uiLang === 'am'
                    ? 'ሁሉም'
                    : 'All'
                  : uiLang === 'am'
                    ? CATEGORY_LABELS[tab].am
                    : CATEGORY_LABELS[tab].en;
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSelectedCategory(tab)}
                  className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    selectedCategory === tab
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={
                uiLang === 'am'
                  ? 'በፎቶ ልጥፎች ውስጥ ፈልግ...'
                  : 'Filter photo posts...'
              }
              className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-slate-50 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        {/* 3-Column Photo Posts Grid */}
        {filteredPosts.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-10 text-center">
            <p className="font-display text-base font-semibold text-slate-800">
              {uiLang === 'am'
                ? 'በዚህ ምድብ ውስጥ የፎቶ ልጥፍ አልተገኘም'
                : 'No photo posts match this filter'}
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchTerm('');
              }}
              className="mt-3 text-sm font-semibold text-emerald-700 hover:underline"
            >
              {uiLang === 'am' ? 'ሁሉንም ልጥፎች አሳይ' : 'Reset filters'}
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredPosts.map((post) => {
              const isLiked = !!likedIds[post.id];
              const isHighlighted = highlightedPostId === post.id;
              const catLabel =
                uiLang === 'am'
                  ? CATEGORY_LABELS[post.category].am
                  : CATEGORY_LABELS[post.category].en;

              return (
                <article
                  key={post.id}
                  id={`photo-post-${post.id}`}
                  className={`flex flex-col justify-between overflow-hidden rounded-2xl border bg-white transition-all ${
                    isHighlighted
                      ? 'border-emerald-600 ring-2 ring-emerald-500/20'
                      : 'border-slate-200'
                  }`}
                >
                  <div>
                    {/* 4:3 Editorial Photograph with resilient fallback */}
                    <div className="relative aspect-4/3 w-full overflow-hidden bg-slate-100">
                      {!failedImages[post.id] ? (
                        <img
                          src={post.imageUrl}
                          alt={post.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [post.id]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-100 to-emerald-50 p-6 text-center">
                          <ImageOff className="h-8 w-8 text-slate-400" />
                          <p className="mt-2 text-xs font-semibold text-slate-600">
                            {post.rutagnaEthiopic}
                          </p>
                        </div>
                      )}
                    </div>

                    {/* Card Content */}
                    <div className="p-5">
                      {/* Unboxed Metadata with typographic separators (no pill sandwich) */}
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-slate-500">
                        <span className="font-medium text-emerald-700">{catLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.location}</span>
                        <span aria-hidden="true">·</span>
                        <span>{post.author}</span>
                      </div>

                      <h3 className="mt-2.5 font-display text-lg font-bold leading-snug text-slate-900">
                        <button
                          type="button"
                          onClick={() => onSendToTranslator(post.rutagnaLatin)}
                          className="text-left hover:text-emerald-700 transition-colors"
                        >
                          {post.rutagnaEthiopic}
                        </button>
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-emerald-800">
                        {post.rutagnaLatin}
                      </p>
                      <p className="mt-0.5 font-mono-tabular text-xs text-slate-500">
                        /{post.phonetic}/
                      </p>

                      {/* Amharic & English Translations */}
                      <div className="mt-4 space-y-2 border-t border-slate-100 pt-3 text-sm">
                        <div>
                          <span className="text-xs font-semibold text-slate-500">
                            አማርኛ:{' '}
                          </span>
                          <span className="font-semibold text-slate-900">
                            {post.amharic}
                          </span>
                        </div>
                        <div>
                          <span className="text-xs font-semibold text-slate-500">
                            English:{' '}
                          </span>
                          <span className="font-medium text-slate-800">
                            {post.english}
                          </span>
                        </div>
                      </div>

                      <p className="mt-3 text-xs leading-relaxed text-slate-600">
                        {uiLang === 'am' ? post.culturalNoteAm : post.culturalNoteEn}
                      </p>
                    </div>
                  </div>

                  {/* Card Action Bar */}
                  <div className="flex items-center justify-between border-t border-slate-100 px-4 py-2.5 bg-slate-50/70">
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onToggleLike(post.id)}
                        aria-label="Like photo post"
                        className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                          isLiked
                            ? 'text-rose-600 bg-rose-50'
                            : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                        }`}
                      >
                        <Heart
                          className={`h-4 w-4 ${isLiked ? 'fill-rose-600' : ''}`}
                        />
                        <span className="font-mono-tabular">{post.likes}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => speakOffline(post.rutagnaLatin, 'phonetic')}
                        aria-label="Listen pronunciation"
                        className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCopyPost(post)}
                        aria-label="Copy phrase text"
                        className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-lg text-slate-600 hover:bg-slate-200/70 hover:text-slate-900"
                      >
                        {copiedPostId === post.id ? (
                          <Check className="h-4 w-4 text-emerald-700" />
                        ) : (
                          <Copy className="h-4 w-4" />
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDownloadCard(post)}
                      disabled={downloadingPostId === post.id}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100 disabled:opacity-50 whitespace-nowrap shrink-0"
                    >
                      <Download className="h-3.5 w-3.5 text-emerald-700" />
                      <span>
                        {downloadingPostId === post.id
                          ? uiLang === 'am'
                            ? 'በመዘጋጀት...'
                            : 'Saving...'
                          : uiLang === 'am'
                            ? 'የፎቶ ካርድ አውርድ'
                            : 'Save Photo Card'}
                      </span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
