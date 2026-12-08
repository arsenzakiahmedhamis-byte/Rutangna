import React, { useState } from 'react';
import { Image as ImageIcon, Upload, X } from 'lucide-react';
import {
  CURATED_PHOTO_ASSETS,
  type PhotoPost,
} from '../data/photoPosts';
import {
  CATEGORY_LABELS,
  type LexiconCategory,
} from '../data/rutagnaLexicon';

interface CreatePostModalProps {
  isOpen: boolean;
  uiLang: 'am' | 'en';
  initialPhrase?: string;
  onClose: () => void;
  onPublish: (post: PhotoPost) => void;
}

async function compressImageFile(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const maxSide = 960;
        const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.82));
      };
      img.onerror = reject;
      img.src = String(reader.result);
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  isOpen,
  uiLang,
  initialPhrase = '',
  onClose,
  onPublish,
}) => {
  const [rutagnaEthiopic, setRutagnaEthiopic] = useState(initialPhrase);
  const [rutagnaLatin, setRutagnaLatin] = useState('');
  const [phonetic, setPhonetic] = useState('');
  const [amharic, setAmharic] = useState('');
  const [english, setEnglish] = useState('');
  const [category, setCategory] = useState<LexiconCategory>('greetings');
  const [location, setLocation] = useState('አሶሳ · Assosa');
  const [author, setAuthor] = useState('');
  const [culturalNote, setCulturalNote] = useState('');
  const [selectedImageUrl, setSelectedImageUrl] = useState(
    CURATED_PHOTO_ASSETS[0].url
  );
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setSelectedImageUrl(compressed);
      setErrorMsg('');
    } catch {
      setErrorMsg(
        uiLang === 'am'
          ? 'ፎቶውን ማንበብ አልተቻለም። እባክዎ ሌላ ፎቶ ይምረጡ።'
          : 'Could not read image file. Please try another photo.'
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rutagnaEthiopic.trim() && !rutagnaLatin.trim()) {
      setErrorMsg(
        uiLang === 'am'
          ? 'እባክዎ የሩጣንኛ ቃሉን ወይም ሐረጉን ያስገቡ።'
          : 'Please enter the Rutanigna word or phrase.'
      );
      return;
    }
    if (!amharic.trim() || !english.trim()) {
      setErrorMsg(
        uiLang === 'am'
          ? 'እባክዎ የአማርኛ እና የእንግሊዝኛ ትርጉሙን ያስገቡ።'
          : 'Please provide both Amharic and English translations.'
      );
      return;
    }

    const newPost: PhotoPost = {
      id: `user-post-${Date.now()}`,
      imageUrl: selectedImageUrl,
      imageAlt: `${rutagnaLatin || rutagnaEthiopic} — ${english}`,
      category,
      rutagnaEthiopic: rutagnaEthiopic.trim() || rutagnaLatin.trim(),
      rutagnaLatin: rutagnaLatin.trim() || rutagnaEthiopic.trim(),
      phonetic: phonetic.trim() || rutagnaLatin.trim() || rutagnaEthiopic.trim(),
      amharic: amharic.trim(),
      english: english.trim(),
      culturalNoteAm:
        culturalNote.trim() ||
        'በማህበረሰብ አባል የተጨመረ የሩጣንኛ ትምህርታዊ ልጥፍ።',
      culturalNoteEn:
        culturalNote.trim() ||
        'Community-contributed Rutanigna cultural phrase card.',
      location: location.trim() || 'ቤኒሻንጉል · Benishangul',
      author: author.trim() || (uiLang === 'am' ? 'የማህበረሰብ አባል' : 'Community Contributor'),
      createdAt: new Date().toISOString().slice(0, 10),
      likes: 1,
      isUserCreated: true,
    };

    onPublish(newPost);
    setRutagnaEthiopic('');
    setRutagnaLatin('');
    setPhonetic('');
    setAmharic('');
    setEnglish('');
    setCulturalNote('');
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-post-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
    >
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h2
              id="create-post-title"
              className="font-display text-xl font-bold text-slate-900"
            >
              {uiLang === 'am'
                ? 'አዲስ የፎቶ ልጥፍ አዘጋጅ'
                : 'Create Illustrated Photo Post'}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              {uiLang === 'am'
                ? 'ፎቶ በመጨመር አዲስ የሩጣንኛ ቃል ወደ ህዝብ ልጥፍ እና ወደ ተርጓሚው ያስገቡ (ያለ ኢንተርኔት ይቀመጣል)።'
                : 'Attach a photo and trilingual translation. Saved locally and indexed into the offline translator.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          {/* Photo Selection or Upload */}
          <div>
            <label className="block text-xs font-semibold text-slate-700">
              {uiLang === 'am' ? '1. ፎቶ ይምረጡ ወይም ከስልክዎ ይጫኑ' : '1. Choose or Upload Photo'}
            </label>

            <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:col-span-5 aspect-4/3">
                <img
                  src={selectedImageUrl}
                  alt="Selected post preview"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="flex flex-col justify-between gap-3 sm:col-span-7">
                <label className="flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-dashed border-emerald-600 bg-emerald-50/50 px-4 py-2.5 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-50">
                  <Upload className="h-4 w-4" />
                  <span>
                    {uiLang === 'am' ? 'ከስልክ/ኮምፒውተር ፎቶ ምረጥ' : 'Upload Photo from Device'}
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="sr-only"
                  />
                </label>

                <div>
                  <p className="mb-1.5 flex items-center gap-1 text-[11px] font-medium text-slate-500">
                    <ImageIcon className="h-3.5 w-3.5" />
                    {uiLang === 'am' ? 'ወይም ዝግጁ ባህላዊ ፎቶዎችን ይምረጡ:' : 'Or pick a built-in scene:'}
                  </p>
                  <div className="grid grid-cols-3 gap-2">
                    {CURATED_PHOTO_ASSETS.map((asset) => (
                      <button
                        key={asset.id}
                        type="button"
                        onClick={() => setSelectedImageUrl(asset.url)}
                        className={`overflow-hidden rounded-lg border transition-all ${
                          selectedImageUrl === asset.url
                            ? 'border-emerald-700 ring-2 ring-emerald-600/30'
                            : 'border-slate-200 opacity-80 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={asset.url}
                          alt={asset.labelEn}
                          referrerPolicy="no-referrer"
                          className="h-12 w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Trilingual Fields */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {uiLang === 'am' ? 'ሩጣንኛ (በአማርኛ ፊደል)' : 'Rutanigna (Ethiopic Script)'}
              </label>
              <input
                type="text"
                value={rutagnaEthiopic}
                onChange={(e) => setRutagnaEthiopic(e.target.value)}
                placeholder="ምሳሌ: ሻይኔን ጎ?"
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {uiLang === 'am' ? 'ሩጣንኛ (በላቲን ፊደል)' : 'Rutanigna (Latin Script)'}
              </label>
              <input
                type="text"
                value={rutagnaLatin}
                onChange={(e) => setRutagnaLatin(e.target.value)}
                placeholder="e.g. Shainen go?"
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {uiLang === 'am' ? 'አማርኛ ትርጉም *' : 'Amharic Translation *'}
              </label>
              <input
                type="text"
                value={amharic}
                onChange={(e) => setAmharic(e.target.value)}
                placeholder="ምሳሌ: እንደምን ነህ?"
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {uiLang === 'am' ? 'እንግሊዝኛ ትርጉም *' : 'English Translation *'}
              </label>
              <input
                type="text"
                value={english}
                onChange={(e) => setEnglish(e.target.value)}
                placeholder="e.g. How are you?"
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {uiLang === 'am' ? 'ምድብ' : 'Category'}
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as LexiconCategory)}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              >
                {(Object.keys(CATEGORY_LABELS) as LexiconCategory[]).map((key) => (
                  <option key={key} value={key}>
                    {uiLang === 'am'
                      ? CATEGORY_LABELS[key].am
                      : CATEGORY_LABELS[key].en}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {uiLang === 'am' ? 'አነባበብ (Phonetic)' : 'Phonetic Guide'}
              </label>
              <input
                type="text"
                value={phonetic}
                onChange={(e) => setPhonetic(e.target.value)}
                placeholder="e.g. shai-nen go"
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {uiLang === 'am' ? 'አካባቢ / ቦታ' : 'Location'}
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700">
                {uiLang === 'am' ? 'የጸሐፊው ስም' : 'Author Name'}
              </label>
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder={uiLang === 'am' ? 'ስምዎ (አማራጭ)' : 'Your name (optional)'}
                className="mt-1.5 min-h-[42px] w-full rounded-lg border border-slate-200 px-3 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700">
              {uiLang === 'am' ? 'ባህላዊ ማብራሪያ / ማስታወሻ' : 'Cultural Note'}
            </label>
            <textarea
              rows={2}
              value={culturalNote}
              onChange={(e) => setCulturalNote(e.target.value)}
              placeholder={
                uiLang === 'am'
                  ? 'ቃሉ መቼ እና እንዴት እንደሚነገር አጭር ማብራሪያ...'
                  : 'Short note on context or usage...'
              }
              className="mt-1.5 w-full rounded-lg border border-slate-200 p-3 text-sm text-slate-900 focus:border-emerald-700 focus:outline-none"
            />
          </div>

          {errorMsg && (
            <p className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-800">
              {errorMsg}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 border-t border-slate-100 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[44px] rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              {uiLang === 'am' ? 'ተወው' : 'Cancel'}
            </button>
            <button
              type="submit"
              className="min-h-[44px] rounded-lg bg-emerald-700 px-5 py-2 text-sm font-semibold text-white hover:bg-emerald-800"
            >
              {uiLang === 'am' ? 'ልጥፉን አስቀምጥ እና አውጣ' : 'Save & Publish Post'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
