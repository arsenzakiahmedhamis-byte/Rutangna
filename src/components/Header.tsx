import React from 'react';
import { Plus } from 'lucide-react';

export type AppSection = 'translate' | 'posts' | 'lexicon' | 'about';

interface HeaderProps {
  uiLang: 'am' | 'en';
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
  onOpenCreatePost: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  uiLang,
  activeSection,
  onNavigate,
  onOpenCreatePost,
}) => {
  const navItems: { id: AppSection; am: string; en: string }[] = [
    { id: 'translate', am: 'ተርጓሚ', en: 'Translate' },
    { id: 'posts', am: 'የፎቶ ልጥፎች', en: 'Photo Posts' },
    { id: 'lexicon', am: 'መዝገበ ቃላት', en: 'Lexicon' },
    { id: 'about', am: 'ስለ ቋንቋው', en: 'About' },
  ];

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => onNavigate('translate')}
          className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700"
        >
          {uiLang === 'am' ? 'ሩጣንኛ ትርጉም' : 'Rutagna Bridge'}
        </button>

        {/* Zone 2: 4 concise single-line text nav links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`py-1 transition-colors whitespace-nowrap shrink-0 border-b-2 ${
                  isActive
                    ? 'border-emerald-700 text-slate-900 font-semibold'
                    : 'border-transparent text-slate-600 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                {uiLang === 'am' ? item.am : item.en}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          <button
            type="button"
            onClick={onOpenCreatePost}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-700 px-4 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-emerald-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-700 whitespace-nowrap shrink-0"
          >
            <Plus className="h-4 w-4" />
            <span>{uiLang === 'am' ? 'ልጥፍ ጨምር' : 'New Post'}</span>
          </button>
        </div>
      </div>
    </header>
  );
};
