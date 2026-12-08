import React, { useMemo, useState } from 'react';
import {
  ArrowRightLeft,
  Check,
  Copy,
  History,
  Image as ImageIcon,
  Plus,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import {
  detectLikelyLanguage,
  translateOffline,
  type SourceLanguage,
} from '../utils/translatorEngine';
import type { PhotoPost } from '../data/photoPosts';
import { RUTAGNA_LEXICON } from '../data/rutagnaLexicon';
import { speakOffline } from '../utils/speechHelper';

interface TranslatorStudioProps {
  uiLang: 'am' | 'en';
  query: string;
  onQueryChange: (val: string) => void;
  sourceLang: SourceLanguage;
  onSourceLangChange: (lang: SourceLanguage) => void;
  allPosts: PhotoPost[];
  onViewPost: (postId: string) => void;
  onCreatePostFromQuery: (prefill: string) => void;
}

interface HistoryItem {
  query: string;
  sourceLang: SourceLanguage;
  amharic: string;
  english: string;
  rutagna: string;
}

const HISTORY_KEY = 'rutagna_translator_history_v1';

const SAMPLE_PHRASES: Record<SourceLanguage, { label: string; value: string }[]> = {
  rutagna: [
    { label: 'ሻይኔን ጎ? (Shainen go?)', value: 'Shainen go?' },
    { label: 'ፊሪ (Firi)', value: 'Firi' },
    { label: 'ሙንዙ (Munzu)', value: 'Munzu' },
    { label: 'አማ አዶ ሮታ (Ammá adô rothá)', value: 'Ammá adô rothá' },
    { label: 'ዋዛ (Waza)', value: 'Waza' },
    { label: 'አሹኩራ (Ashukura)', value: 'Ashukura' },
  ],
  amharic: [
    { label: 'እንደምን ነህ?', value: 'እንደምን ነህ' },
    { label: 'ውሃ', value: 'ውሃ' },
    { label: 'ቡና', value: 'ቡና' },
    { label: 'እናት', value: 'እናት' },
    { label: 'አመሰግናለሁ', value: 'አመሰግናለሁ' },
  ],
  english: [
    { label: 'How are you', value: 'How are you' },
    { label: 'Water', value: 'Water' },
    { label: 'Mother', value: 'Mother' },
    { label: 'Sun', value: 'Sun' },
    { label: 'Thank you', value: 'Thank you' },
  ],
};

export const TranslatorStudio: React.FC<TranslatorStudioProps> = ({
  uiLang,
  query,
  onQueryChange,
  sourceLang,
  onSourceLangChange,
  allPosts,
  onViewPost,
  onCreatePostFromQuery,
}) => {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const result = useMemo(
    () => translateOffline(query, sourceLang, allPosts),
    [query, sourceLang, allPosts]
  );

  const relatedPosts = useMemo(
    () => allPosts.filter((p) => result.relatedPostIds.includes(p.id)),
    [allPosts, result.relatedPostIds]
  );

  const fallbackSuggestions = useMemo(() => {
    if (result.matchType !== 'none' || !query.trim()) return [];
    return RUTAGNA_LEXICON.slice(0, 4);
  }, [result.matchType, query]);

  const handleCopy = async (text: string, key: string) => {
    if (!text) return;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // Fallback ignored
    }
  };

  const handleSaveToHistory = () => {
    if (!query.trim() || result.matchType === 'none') return;
    const item: HistoryItem = {
      query: query.trim(),
      sourceLang,
      amharic: result.amharicOutput,
      english: result.englishOutput,
      rutagna: `${result.rutagnaEthiopicOutput} (${result.rutagnaLatinOutput})`,
    };
    const next = [
      item,
      ...history.filter((h) => h.query.toLowerCase() !== item.query.toLowerCase()),
    ].slice(0, 6);
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next));
    } catch {
      // Ignore quota errors
    }
  };

  const handleAutoDetect = () => {
    if (!query.trim()) return;
    const detected = detectLikelyLanguage(query);
    onSourceLangChange(detected);
  };

  return (
    <section id="translator-section" className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {uiLang === 'am'
              ? 'ፈጣን የሩጣንኛ — አማርኛ — እንግሊዝኛ ተርጓሚ'
              : 'Instant Offline Trilingual Translator'}
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            {uiLang === 'am'
              ? 'በሩጣንኛ (በአማርኛ ፊደል ወይም በላቲን)፣ በአማርኛ ወይም በእንግሊዝኛ ይጻፉ — ሁለቱንም ትርጉሞች በአንድ ጊዜ ያግኙ።'
              : 'Type in Rutanigna (Ethiopic or Latin script), Amharic, or English to see simultaneous dual translations offline.'}
          </p>
        </div>

        {/* Segmented Language Mode Selector */}
        <div
          role="group"
          aria-label="Source language"
          className="inline-flex items-center gap-1 rounded-lg bg-slate-100 p-1 self-start sm:self-auto"
        >
          {(
            [
              { id: 'rutagna', am: 'ከሩጣንኛ', en: 'From Rutanigna' },
              { id: 'amharic', am: 'ከአማርኛ', en: 'From Amharic' },
              { id: 'english', am: 'ከእንግሊዝኛ', en: 'From English' },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => onSourceLangChange(tab.id)}
              className={`min-h-[38px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                sourceLang === tab.id
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {uiLang === 'am' ? tab.am : tab.en}
            </button>
          ))}
        </div>
      </div>

      {/* Main 2-Zone Translator Workspace */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
        {/* Left Input Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
              <span className="text-xs font-semibold text-slate-700">
                {sourceLang === 'rutagna'
                  ? uiLang === 'am'
                    ? 'መነሻ ቋንቋ · ሩጣንኛ (በርታ)'
                    : 'Source · Rutanigna (Berta)'
                  : sourceLang === 'amharic'
                    ? uiLang === 'am'
                      ? 'መነሻ ቋንቋ · አማርኛ'
                      : 'Source · Amharic'
                    : uiLang === 'am'
                      ? 'መነሻ ቋንቋ · እንግሊዝኛ'
                      : 'Source · English'}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleAutoDetect}
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium text-emerald-700 hover:bg-emerald-50 whitespace-nowrap shrink-0"
                >
                  <ArrowRightLeft className="h-3.5 w-3.5" />
                  <span>{uiLang === 'am' ? 'ቋንቋ ለይ' : 'Auto-detect'}</span>
                </button>

                {query && (
                  <button
                    type="button"
                    onClick={() => onQueryChange('')}
                    aria-label="Clear text"
                    className="inline-flex min-h-[34px] items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-slate-500 hover:bg-slate-100 hover:text-slate-800 whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{uiLang === 'am' ? 'አጽዳ' : 'Clear'}</span>
                  </button>
                )}
              </div>
            </div>

            <label htmlFor="translator-input" className="sr-only">
              Enter phrase to translate
            </label>
            <textarea
              id="translator-input"
              rows={4}
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              onBlur={handleSaveToHistory}
              placeholder={
                sourceLang === 'rutagna'
                  ? uiLang === 'am'
                    ? 'ምሳሌ: Shainen go? ወይም ሻይኔን ጎ? ወይም ፊሪ...'
                    : 'Type e.g. Shainen go?, Firi, Munzu, Ammá...'
                  : sourceLang === 'amharic'
                    ? uiLang === 'am'
                      ? 'ምሳሌ: ውሃ፣ ሰላም፣ ቡና፣ እናት...'
                      : 'Type Amharic word e.g. ውሃ, ሰላም, ቡና...'
                    : uiLang === 'am'
                      ? 'ምሳሌ: Water, How are you, Mother...'
                      : 'Type English word e.g. Water, How are you, Mother...'
              }
              className="mt-4 w-full resize-none border-0 bg-transparent text-lg font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none sm:text-xl"
            />
          </div>

          {/* Quick Sample Phrases */}
          <div className="mt-4 border-t border-slate-100 pt-4">
            <p className="text-xs font-medium text-slate-500">
              {uiLang === 'am' ? 'ለመሞከር ይንኩ (ምሳሌዎች)' : 'Quick samples'}
            </p>
            <div className="mt-2 flex flex-wrap gap-2">
              {SAMPLE_PHRASES[sourceLang].map((sample) => (
                <button
                  key={sample.value}
                  type="button"
                  onClick={() => onQueryChange(sample.value)}
                  className="min-h-[36px] rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-900 whitespace-nowrap shrink-0"
                >
                  {sample.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Dual-Target Output Panel */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 lg:col-span-7">
          {!query.trim() ? (
            <div className="flex flex-1 flex-col items-center justify-center py-10 text-center">
              <p className="font-display text-base font-semibold text-slate-800">
                {uiLang === 'am'
                  ? 'ቃል ወይም ዓረፍተ ነገር ሲጽፉ ትርጉሙ ወዲያውኑ እዚህ ይታያል'
                  : 'Type any word or phrase to view instant offline translations'}
              </p>
              <p className="mt-1.5 max-w-md text-sm text-slate-500">
                {uiLang === 'am'
                  ? 'ከላይ ያሉትን ምሳሌዎች መንካት ወይም የራስዎን ቃል መጻፍ ይችላሉ።'
                  : 'Select a sample phrase on the left or type your own in Rutanigna, Amharic, or English.'}
              </p>
            </div>
          ) : result.matchType === 'none' ? (
            <div className="flex flex-1 flex-col justify-between py-4">
              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {uiLang === 'am'
                    ? `ለ «${query}» ቀጥተኛ ትርጉም በመዝገበ ቃላቱ ውስጥ አልተገኘም`
                    : `No direct match found for "${query}" in offline lexicon`}
                </p>
                <p className="mt-1 text-sm text-slate-600">
                  {uiLang === 'am'
                    ? 'ሌላ ቃል ይሞክሩ ወይም ይህን ቃል ከነፎቶው ወደ የህዝብ መዝገበ ቃላቱ ይጨምሩት።'
                    : 'Try another spelling, or add this word with a photo to your offline community posts.'}
                </p>

                {fallbackSuggestions.length > 0 && (
                  <div className="mt-5">
                    <p className="text-xs font-medium text-slate-500">
                      {uiLang === 'am' ? 'ተዛማጅ የሩጣንኛ ቃላት' : 'Popular Rutanigna entries'}
                    </p>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {fallbackSuggestions.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            onSourceLangChange('rutagna');
                            onQueryChange(item.rutagnaLatin);
                          }}
                          className="flex items-center justify-between rounded-lg border border-slate-200 px-3 py-2.5 text-left text-xs transition-colors hover:bg-slate-50"
                        >
                          <span className="font-semibold text-slate-900">
                            {item.rutagnaEthiopic} · {item.rutagnaLatin}
                          </span>
                          <span className="text-slate-500">{item.amharic}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <button
                  type="button"
                  onClick={() => onCreatePostFromQuery(query)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-emerald-800 whitespace-nowrap shrink-0"
                >
                  <Plus className="h-4 w-4" />
                  <span>
                    {uiLang === 'am'
                      ? 'ይህን ቃል ከፎቶ ጋር ለህዝብ ጨምር'
                      : 'Add This Word as Photo Post'}
                  </span>
                </button>
              </div>
            </div>
          ) : (
            <div className="space-y-5">
              {/* Dual Translation Outputs */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* Output Card 1: Amharic (or Rutanigna when translating from Amharic) */}
                {sourceLang !== 'amharic' ? (
                  <div className="flex flex-col justify-between rounded-xl bg-slate-50 p-4 border border-slate-200/80">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-emerald-700">
                          አማርኛ · Amharic
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => speakOffline(result.amharicOutput, 'am-ET')}
                            aria-label="Speak Amharic"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-slate-900"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopy(result.amharicOutput, 'am')}
                            aria-label="Copy Amharic translation"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-slate-900"
                          >
                            {copiedKey === 'am' ? (
                              <Check className="h-4 w-4 text-emerald-700" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <p className="mt-2 font-display text-xl font-bold text-slate-900">
                        {result.amharicOutput}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col justify-between rounded-xl bg-emerald-50/60 p-4 border border-emerald-200">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-emerald-800">
                          ሩጣንኛ · Rutanigna
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              speakOffline(result.rutagnaLatinOutput, 'phonetic')
                            }
                            aria-label="Pronounce Rutanigna"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-emerald-700 hover:bg-white"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                `${result.rutagnaEthiopicOutput} (${result.rutagnaLatinOutput})`,
                                'rut'
                              )
                            }
                            aria-label="Copy Rutanigna translation"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-emerald-700 hover:bg-white"
                          >
                            {copiedKey === 'rut' ? (
                              <Check className="h-4 w-4 text-emerald-700" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <p className="mt-2 font-display text-xl font-bold text-slate-900">
                        {result.rutagnaEthiopicOutput}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-emerald-800">
                        {result.rutagnaLatinOutput}
                      </p>
                    </div>
                  </div>
                )}

                {/* Output Card 2: English (or Rutanigna when translating from English) */}
                {sourceLang !== 'english' ? (
                  <div className="flex flex-col justify-between rounded-xl bg-slate-50 p-4 border border-slate-200/80">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-slate-700">
                          English · እንግሊዝኛ
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => speakOffline(result.englishOutput, 'en-US')}
                            aria-label="Speak English"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-slate-900"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleCopy(result.englishOutput, 'en')}
                            aria-label="Copy English translation"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-white hover:text-slate-900"
                          >
                            {copiedKey === 'en' ? (
                              <Check className="h-4 w-4 text-emerald-700" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <p className="mt-2 font-display text-xl font-bold text-slate-900">
                        {result.englishOutput}
                      </p>
                    </div>
                  </div>
                ) : (
                  <div className="flex flex-col justify-between rounded-xl bg-emerald-50/60 p-4 border border-emerald-200">
                    <div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-emerald-800">
                          ሩጣንኛ · Rutanigna
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              speakOffline(result.rutagnaLatinOutput, 'phonetic')
                            }
                            aria-label="Pronounce Rutanigna"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-emerald-700 hover:bg-white"
                          >
                            <Volume2 className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handleCopy(
                                `${result.rutagnaEthiopicOutput} (${result.rutagnaLatinOutput})`,
                                'rut2'
                              )
                            }
                            aria-label="Copy Rutanigna translation"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-emerald-700 hover:bg-white"
                          >
                            {copiedKey === 'rut2' ? (
                              <Check className="h-4 w-4 text-emerald-700" />
                            ) : (
                              <Copy className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <p className="mt-2 font-display text-xl font-bold text-slate-900">
                        {result.rutagnaEthiopicOutput}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-emerald-800">
                        {result.rutagnaLatinOutput}
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Phonetic & Dialect Note Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3 text-xs text-slate-600">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-slate-800">
                    {uiLang === 'am' ? 'አነባበብ (Phonetic):' : 'Pronunciation:'}
                  </span>
                  <span className="font-mono-tabular text-emerald-800">
                    /{result.phoneticOutput}/
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {result.rutagnaEthiopicOutput} ({result.rutagnaLatinOutput})
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    speakOffline(result.rutagnaLatinOutput, 'phonetic')
                  }
                  className="inline-flex min-h-[34px] items-center gap-1.5 rounded-md px-2.5 py-1 font-semibold text-emerald-700 hover:bg-emerald-50 whitespace-nowrap shrink-0"
                >
                  <Volume2 className="h-3.5 w-3.5" />
                  <span>{uiLang === 'am' ? 'ድምፅ አሰማ' : 'Listen'}</span>
                </button>
              </div>

              {/* Word-by-word Breakdown when multi-word */}
              {result.wordBreakdown.length > 1 && (
                <div className="border-t border-slate-100 pt-3">
                  <p className="text-xs font-semibold text-slate-500">
                    {uiLang === 'am' ? 'ቃል በቃል ትንታኔ' : 'Word-by-word breakdown'}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-x-5 gap-y-2">
                    {result.wordBreakdown.map((w, idx) => (
                      <div key={`${w.token}-${idx}`} className="text-xs">
                        <span className="font-semibold text-slate-900">
                          {w.token}
                        </span>
                        <span className="mx-1.5 text-slate-400">→</span>
                        <span
                          className={
                            w.matched ? 'text-emerald-700 font-medium' : 'text-slate-400'
                          }
                        >
                          {sourceLang === 'rutagna'
                            ? `${w.amharic} · ${w.english}`
                            : `${w.rutagnaEthiopic} (${w.rutagnaLatin})`}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Related Illustrated Photo Posts */}
              {relatedPosts.length > 0 && (
                <div className="border-t border-slate-100 pt-3">
                  <p className="text-xs font-semibold text-slate-500">
                    {uiLang === 'am'
                      ? 'ከዚህ ቃል ጋር የተያያዙ የፎቶ ልጥፎች'
                      : 'Related Illustrated Photo Posts'}
                  </p>
                  <div className="mt-2 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {relatedPosts.slice(0, 2).map((post) => (
                      <button
                        key={post.id}
                        type="button"
                        onClick={() => onViewPost(post.id)}
                        className="flex items-center gap-3 rounded-xl border border-slate-200 p-2 text-left transition-colors hover:border-emerald-300 hover:bg-slate-50"
                      >
                        <img
                          src={post.imageUrl}
                          alt={post.imageAlt}
                          referrerPolicy="no-referrer"
                          className="h-14 w-16 rounded-lg object-cover shrink-0 bg-slate-100"
                        />
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-slate-900">
                            {post.rutagnaEthiopic}
                          </p>
                          <p className="truncate text-xs text-slate-600">
                            {post.amharic}
                          </p>
                          <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700">
                            <ImageIcon className="h-3 w-3" />
                            {uiLang === 'am' ? 'ልጥፉን ክፈት' : 'View Photo Post'}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Recent Offline Translation History */}
      {history.length > 0 && (
        <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-200 pt-4 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1.5 font-semibold text-slate-700">
            <History className="h-3.5 w-3.5 text-slate-500" />
            {uiLang === 'am' ? 'የቅርብ ጊዜ ትርጉሞች:' : 'Recent translations:'}
          </span>
          {history.map((item, idx) => (
            <button
              key={`${item.query}-${idx}`}
              type="button"
              onClick={() => {
                onSourceLangChange(item.sourceLang);
                onQueryChange(item.query);
              }}
              className="rounded-md px-2.5 py-1 font-medium text-slate-700 hover:bg-slate-200/70 transition-colors"
            >
              {item.query}
            </button>
          ))}
        </div>
      )}
    </section>
  );
};
