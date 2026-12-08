import React from 'react';
import { BookOpen, Image as ImageIcon, Info, Languages } from 'lucide-react';
import type { AppSection } from './Header';

interface MobileBottomNavProps {
  uiLang: 'am' | 'en';
  activeSection: AppSection;
  onNavigate: (section: AppSection) => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  uiLang,
  activeSection,
  onNavigate,
}) => {
  const items: {
    id: AppSection;
    am: string;
    en: string;
    Icon: React.ComponentType<{ className?: string }>;
  }[] = [
    { id: 'translate', am: 'ተርጓሚ', en: 'Translate', Icon: Languages },
    { id: 'posts', am: 'ፎቶ ልጥፍ', en: 'Photos', Icon: ImageIcon },
    { id: 'lexicon', am: 'መዝገብ', en: 'Lexicon', Icon: BookOpen },
    { id: 'about', am: 'መረጃ', en: 'About', Icon: Info },
  ];

  return (
    <nav
      aria-label="Mobile Navigation"
      className="fixed bottom-0 left-0 right-0 z-30 border-t border-slate-200 bg-white/95 backdrop-blur-md md:hidden"
    >
      <div className="grid h-14 grid-cols-4 items-center">
        {items.map(({ id, am, en, Icon }) => {
          const active = activeSection === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onNavigate(id)}
              className={`flex min-h-[44px] flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors ${
                active ? 'text-emerald-700' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="truncate max-w-[76px]">
                {uiLang === 'am' ? am : en}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
