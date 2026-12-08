import React, { useMemo, useState } from 'react';
import { ArrowUpRight, Search, Volume2 } from 'lucide-react';
import {
  CATEGORY_LABELS,
  RUTAGNA_LEXICON,
  type LexiconCategory,
} from '../data/rutagnaLexicon';
import { speakOffline } from '../utils/speechHelper';

interface LexiconDirectoryProps {
  uiLang: 'am' | 'en';
  onSelectForTranslator: (phrase: string) => void;
}

export const LexiconDirectory: React.FC<LexiconDirectoryProps> = ({
  uiLang,
  onSelectForTranslator,
}) => {
  const [category, setCategory] = useState<'all' | LexiconCategory>('all');
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return RUTAGNA_LEXICON.filter((entry) => {
      if (category !== 'all' && entry.category !== category) return false;
      if (!q) return true;
      return (
        entry.rutagnaEthiopic.toLowerCase().includes(q) ||
        entry.rutagnaLatin.toLowerCase().includes(q) ||
        entry.amharic.toLowerCase().includes(q) ||
        entry.english.toLowerCase().includes(q)
      );
    });
  }, [category, search]);

  return (
    <section
      id="lexicon-section"
      className="border-t border-slate-200 bg-slate-50 py-12"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {uiLang === 'am'
                ? 'ሙሉ የሩጣንኛ — አማርኛ — እንግሊዝኛ መዝገበ ቃላት'
                : 'Offline Trilingual Lexicon'}
            </h2>
            <p className="mt-1.5 text-sm text-slate-600">
              {uiLang === 'am'
                ? 'ከኢንተርኔት ውጭ ሁልጊዜ የሚገኙ የዕለት ተዕለት ቃላት፣ ቁጥሮች እና ሐረጎች።'
                : 'Browse all curated Rutanigna, Amharic, and English vocabulary stored offline.'}
            </p>
          </div>

          <div className="relative w-full md:w-72 shrink-0">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                uiLang === 'am'
                  ? 'በመዝገበ ቃላት ውስጥ ፈልግ...'
                  : 'Search lexicon...'
              }
              className="min-h-[42px] w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-700 focus:outline-none"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex items-center gap-1 overflow-x-auto rounded-lg bg-slate-200/60 p-1">
          <button
            type="button"
            onClick={() => setCategory('all')}
            className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              category === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {uiLang === 'am' ? 'ሁሉም' : 'All'} ({RUTAGNA_LEXICON.length})
          </button>
          {(Object.keys(CATEGORY_LABELS) as LexiconCategory[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setCategory(key)}
              className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                category === key
                  ? 'bg-white text-slate-900 shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {uiLang === 'am'
                ? CATEGORY_LABELS[key].am
                : CATEGORY_LABELS[key].en}
            </button>
          ))}
        </div>

        {/* Clean Hairline Table */}
        <div className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white">
          <table className="w-full min-w-[680px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold text-slate-600">
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">
                  {uiLang === 'am' ? 'ሩጣንኛ (Rutanigna)' : 'Rutanigna (Berta)'}
                </th>
                <th className="px-4 py-3">
                  {uiLang === 'am' ? 'አማርኛ (Amharic)' : 'Amharic'}
                </th>
                <th className="px-4 py-3">English</th>
                <th className="px-4 py-3">
                  {uiLang === 'am' ? 'ምድብ' : 'Category'}
                </th>
                <th className="px-4 py-3 text-right">
                  {uiLang === 'am' ? 'ተግባር' : 'Actions'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((entry, idx) => (
                <tr
                  key={entry.id}
                  className="transition-colors hover:bg-slate-50/80"
                >
                  <td className="px-4 py-3 font-mono-tabular text-xs text-slate-400">
                    {String(idx + 1).padStart(2, '0')}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-semibold text-slate-900">
                      {entry.rutagnaEthiopic}
                    </div>
                    <div className="text-xs text-emerald-700 font-medium">
                      {entry.rutagnaLatin}{' '}
                      <span className="font-mono-tabular text-slate-400">
                        /{entry.phonetic}/
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 font-medium text-slate-900">
                    {entry.amharic}
                  </td>
                  <td className="px-4 py-3 text-slate-700">{entry.english}</td>
                  <td className="px-4 py-3 text-xs text-slate-500">
                    {uiLang === 'am'
                      ? CATEGORY_LABELS[entry.category].am
                      : CATEGORY_LABELS[entry.category].en}
                  </td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => speakOffline(entry.rutagnaLatin, 'phonetic')}
                        aria-label={`Pronounce ${entry.rutagnaLatin}`}
                        className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
                      >
                        <Volume2 className="h-4 w-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onSelectForTranslator(entry.rutagnaLatin)}
                        className="inline-flex min-h-[36px] items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold text-emerald-700 hover:bg-emerald-50 whitespace-nowrap shrink-0"
                      >
                        <span>{uiLang === 'am' ? 'ተርጉም' : 'Open'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};
