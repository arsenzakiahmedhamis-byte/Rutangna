import React from 'react';
import { BookOpen, Camera, WifiOff } from 'lucide-react';

interface AboutLanguageSectionProps {
  uiLang: 'am' | 'en';
}

export const AboutLanguageSection: React.FC<AboutLanguageSectionProps> = ({
  uiLang,
}) => {
  return (
    <section
      id="about-section"
      className="border-t border-slate-200 bg-white py-12 pb-24 md:pb-14"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            {uiLang === 'am'
              ? 'ስለ ሩጣንኛ (በርታ) ቋንቋ እና አፕሊኬሽኑ'
              : 'About Rutanigna (Berta) & Offline Design'}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            {uiLang === 'am'
              ? 'ሩጣንኛ (በአካባቢው «ሩጣና» ወይም «የበርታ ቋንቋ» በመባል የሚታወቀው) በቤኒሻንጉል ጉሙዝ ክልል — በተለይም በአሶሳ፣ ባምባሲ፣ መንጌ፣ ሆሞሻ እና ኩርሙክ አካባቢ — እንዲሁም በኢትዮጵያና ሱዳን ድንበር አካባቢ የሚነገር የኒሎ-ሳሃራ ቋንቋ ቤተሰብ ነው።'
              : 'Rutanigna (widely known as Rutana or the Berta language) is a Nilo-Saharan language spoken across the Benishangul-Gumuz region of western Ethiopia—including Assosa, Bambasi, Menge, Homosha, and Kurmuk—and neighboring Ethio-Sudanese border communities.'}
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <WifiOff className="h-5 w-5 text-emerald-700" />
            <h3 className="mt-3 font-display text-base font-bold text-slate-900">
              {uiLang === 'am'
                ? '01. ያለ ኢንተርኔት በነፃ ይሰራል'
                : '01. Zero-Data Offline Access'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {uiLang === 'am'
                ? 'አንድ ጊዜ ከከፈቱት በኋላ ወይም ወደ ስልክዎ ከጫኑት በኋላ መዝገበ ቃላቱ፣ ተርጓሚው እና ፎቶዎቹ ያለ ኔትወርክ በነፃ ይሰራሉ።'
                : 'Installed as a Progressive Web App, the translator engine, cultural photos, and lexicon work completely offline without mobile data.'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <Camera className="h-5 w-5 text-emerald-700" />
            <h3 className="mt-3 font-display text-base font-bold text-slate-900">
              {uiLang === 'am'
                ? '02. በእነ ፎቶ የተቀመጡ የህዝብ ልጥፎች'
                : '02. Photo-Backed Public Posts'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {uiLang === 'am'
                ? 'ቃላትን በጽሑፍ ብቻ ሳይሆን ከእውነተኛ ባህላዊ ፎቶዎች ጋር በማጣመር ለማህበረሰቡ ለማጋራት እና በPNG የፎቶ ካርድ ለማውረድ ያስችላል።'
                : 'Pair everyday words with real photographs and export shareable trilingual PNG photo postcards for community outreach.'}
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <BookOpen className="h-5 w-5 text-emerald-700" />
            <h3 className="mt-3 font-display text-base font-bold text-slate-900">
              {uiLang === 'am'
                ? '03. ባለ ሶስት ቋንቋ ድልድይ'
                : '03. Trilingual Community Bridge'}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {uiLang === 'am'
                ? 'በሩጣንኛ (በአማርኛም ሆነ በላቲን ፊደል)፣ በአማርኛ እና በእንግሊዝኛ መካከል ግልጽ እና ፈጣን ግንኙነት እንዲኖር ይረዳል።'
                : 'Bridges Rutanigna (in both Ethiopic and Latin orthographies), Amharic, and English for learners, families, and travelers.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
