import React from 'react';
import { ArrowDown, Globe, ShieldCheck } from 'lucide-react';
import { PWAInstallButton } from './PWAInstallButton';

interface HeroSectionProps {
  uiLang: 'am' | 'en';
  onToggleUiLang: () => void;
  onJumpToTranslator: () => void;
  onJumpToPosts: () => void;
  totalLexiconCount: number;
  totalPostsCount: number;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  uiLang,
  onToggleUiLang,
  onJumpToTranslator,
  onJumpToPosts,
  totalLexiconCount,
  totalPostsCount,
}) => {
  return (
    <section className="border-b border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left Content Column */}
          <div className="flex flex-col justify-between gap-6 lg:col-span-6">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-xs font-semibold tracking-wide text-emerald-700">
                  {uiLang === 'am'
                    ? 'ነፃ እና ያለ ኢንተርኔት የሚሰራ · ሩጣንኛ (በርታ) · አማርኛ · እንግሊዝኛ'
                    : 'Free Offline Edition · Rutanigna (Berta) · Amharic · English'}
                </p>

                <button
                  type="button"
                  onClick={onToggleUiLang}
                  className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 whitespace-nowrap shrink-0"
                >
                  <Globe className="h-3.5 w-3.5 text-emerald-700" />
                  <span>{uiLang === 'am' ? 'Switch to English' : 'ወደ አማርኛ ቀይር'}</span>
                </button>
              </div>

              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15] [text-wrap:balance]">
                {uiLang === 'am'
                  ? 'ከሩጣንኛ ቋንቋ ወደ አማርኛ እና እንግሊዝኛ — ያለ ኢንተርኔት'
                  : 'Translate Rutanigna into Amharic & English — 100% Offline'}
              </h1>

              <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-600">
                {uiLang === 'am'
                  ? 'በቤኒሻንጉል ጉሙዝ እና በአካባቢው የሚነገረውን የሩጣንኛ (በርታ) ቋንቋ ያለ ምንም የኢንተርኔት ወጪ በነፃ ይተርጉሙ። ለህዝብ የሚደርሱ ትምህርታዊ ልጥፎችንም በፎቶ ተደግፈው ያጋሩ።'
                  : 'Translate everyday Rutanigna (Berta) words and phrases into Amharic and English completely free without internet access, and share illustrated cultural photo posts with the public.'}
              </p>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onJumpToTranslator}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 whitespace-nowrap shrink-0"
                >
                  <span>{uiLang === 'am' ? 'አሁኑኑ ተርጉም' : 'Open Translator'}</span>
                  <ArrowDown className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={onJumpToPosts}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 whitespace-nowrap shrink-0"
                >
                  <span>
                    {uiLang === 'am' ? 'የፎቶ ልጥፎችን እይ' : 'Browse Photo Posts'}
                  </span>
                </button>

                <PWAInstallButton uiLang={uiLang} />
              </div>

              <div className="flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="h-4 w-4 text-emerald-700 shrink-0" />
                <span>
                  {uiLang === 'am'
                    ? 'ሁሉም መዝገበ ቃላት እና ፎቶዎች በስልክዎ ላይ በነፃ ተቀምጠዋል'
                    : 'All dictionary entries and photos are stored locally for offline access'}
                </span>
              </div>
            </div>
          </div>

          {/* Right Documentary Visual Column */}
          <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 lg:col-span-6 min-h-[260px] lg:min-h-[360px]">
            <img
              src="/src/assets/images/hero_assosa_landscape_1796685158887.jpg"
              alt="Sunlit hills and bamboo valleys of Assosa in Benishangul-Gumuz"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover lg:absolute lg:inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/30 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-white">
              <div className="flex items-center gap-2 text-xs font-medium text-emerald-200">
                <span>አሶሳ · Assosa</span>
                <span aria-hidden="true">·</span>
                <span>ቤኒሻንጉል ጉሙዝ · Benishangul-Gumuz</span>
              </div>
              <p className="mt-1.5 font-display text-lg font-semibold text-white">
                {uiLang === 'am'
                  ? '«ሻይኔን ጎ?» — እንደምን ነህ? · How are you?'
                  : '"Shainen go?" — How are you? · እንደምን ነህ?'}
              </p>
            </div>
          </div>
        </div>

        {/* 4-Column Quantitative Strip below Hero Split */}
        <div className="mt-8 grid grid-cols-2 gap-4 border-t border-slate-200 pt-6 sm:grid-cols-4 sm:gap-6">
          <div>
            <p className="font-mono-tabular text-2xl font-bold text-slate-900">
              {totalLexiconCount}+
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {uiLang === 'am' ? 'የተዘጋጁ ቃላት እና ሐረጎች' : 'Curated Words & Phrases'}
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-bold text-emerald-700">
              3
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {uiLang === 'am'
                ? 'ቋንቋዎች (ሩጣንኛ · አማርኛ · እንግሊዝኛ)'
                : 'Languages (Rutanigna · Amharic · English)'}
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-bold text-slate-900">
              {totalPostsCount}
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {uiLang === 'am' ? 'በፎቶ የተደገፉ የህዝብ ልጥፎች' : 'Public Photo Posts'}
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-bold text-slate-900">
              0 MB
            </p>
            <p className="mt-1 text-xs font-medium text-slate-500">
              {uiLang === 'am'
                ? 'ኢንተርኔት ወጪ (100% ነፃ)'
                : 'Data Cost (100% Offline)'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
