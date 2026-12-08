import { useState } from 'react';
import { Header, type AppSection } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { TranslatorStudio } from './components/TranslatorStudio';
import { PhotoFeed } from './components/PhotoFeed';
import { LexiconDirectory } from './components/LexiconDirectory';
import { AboutLanguageSection } from './components/AboutLanguageSection';
import { CreatePostModal } from './components/CreatePostModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { MobileBottomNav } from './components/MobileBottomNav';
import {
  getLikedPostIds,
  loadAllPhotoPosts,
  saveUserPhotoPost,
  togglePostLike,
  type PhotoPost,
} from './data/photoPosts';
import { RUTAGNA_LEXICON } from './data/rutagnaLexicon';
import type { SourceLanguage } from './utils/translatorEngine';

export default function App() {
  const [uiLang, setUiLang] = useState<'am' | 'en'>('am');
  const [activeSection, setActiveSection] = useState<AppSection>('translate');
  const [query, setQuery] = useState('Shainen go?');
  const [sourceLang, setSourceLang] = useState<SourceLanguage>('rutagna');
  const [posts, setPosts] = useState<PhotoPost[]>(() => loadAllPhotoPosts());
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>(() =>
    getLikedPostIds()
  );
  const [highlightedPostId, setHighlightedPostId] = useState<string | null>(null);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [modalPrefill, setModalPrefill] = useState('');

  const scrollToElement = (elementId: string) => {
    const el = document.getElementById(elementId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (section: AppSection) => {
    setActiveSection(section);
    const idMap: Record<AppSection, string> = {
      translate: 'translator-section',
      posts: 'photo-posts-section',
      lexicon: 'lexicon-section',
      about: 'about-section',
    };
    scrollToElement(idMap[section]);
  };

  const handleViewPost = (postId: string) => {
    setActiveSection('posts');
    setHighlightedPostId(postId);
    const el = document.getElementById(`photo-post-${postId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      scrollToElement('photo-posts-section');
    }
    setTimeout(() => setHighlightedPostId(null), 3000);
  };

  const handleToggleLike = (postId: string) => {
    const nextLiked = togglePostLike(postId);
    setLikedIds(nextLiked);
    setPosts(loadAllPhotoPosts());
  };

  const handlePublishPost = (newPost: PhotoPost) => {
    const updated = saveUserPhotoPost(newPost);
    setPosts(updated);
    setActiveSection('posts');
    setTimeout(() => {
      handleViewPost(newPost.id);
    }, 100);
  };

  const handleOpenCreateModal = (prefill = '') => {
    setModalPrefill(prefill);
    setIsCreateModalOpen(true);
  };

  const handleSendToTranslator = (phrase: string) => {
    setSourceLang('rutagna');
    setQuery(phrase);
    handleNavigate('translate');
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Header
        uiLang={uiLang}
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenCreatePost={() => handleOpenCreateModal('')}
      />

      <main>
        <HeroSection
          uiLang={uiLang}
          onToggleUiLang={() => setUiLang((prev) => (prev === 'am' ? 'en' : 'am'))}
          onJumpToTranslator={() => handleNavigate('translate')}
          onJumpToPosts={() => handleNavigate('posts')}
          totalLexiconCount={RUTAGNA_LEXICON.length + posts.filter((p) => p.isUserCreated).length}
          totalPostsCount={posts.length}
        />

        <TranslatorStudio
          uiLang={uiLang}
          query={query}
          onQueryChange={setQuery}
          sourceLang={sourceLang}
          onSourceLangChange={setSourceLang}
          allPosts={posts}
          onViewPost={handleViewPost}
          onCreatePostFromQuery={(prefill) => handleOpenCreateModal(prefill)}
        />

        <PhotoFeed
          uiLang={uiLang}
          posts={posts}
          likedIds={likedIds}
          highlightedPostId={highlightedPostId}
          onToggleLike={handleToggleLike}
          onOpenCreatePost={() => handleOpenCreateModal('')}
          onSendToTranslator={handleSendToTranslator}
        />

        <LexiconDirectory
          uiLang={uiLang}
          onSelectForTranslator={handleSendToTranslator}
        />

        <AboutLanguageSection uiLang={uiLang} />
      </main>

      <footer className="border-t border-slate-200 bg-white py-6 pb-20 md:pb-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-4 text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            {uiLang === 'am'
              ? 'ሩጣንኛ ትርጉም — በነፃ ያለ ኢንተርኔት የሚሰራ የማህበረሰብ ፕሮጀክት'
              : 'Rutagna Bridge — Free Offline Rutanigna · Amharic · English Translator'}
          </p>
          <p>
            {uiLang === 'am'
              ? 'አሶሳ · ቤኒሻንጉል ጉሙዝ'
              : 'Assosa · Benishangul-Gumuz'}
          </p>
        </div>
      </footer>

      <CreatePostModal
        key={modalPrefill || 'empty'}
        isOpen={isCreateModalOpen}
        uiLang={uiLang}
        initialPhrase={modalPrefill}
        onClose={() => setIsCreateModalOpen(false)}
        onPublish={handlePublishPost}
      />

      <OfflineIndicator uiLang={uiLang} />

      <MobileBottomNav
        uiLang={uiLang}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />
    </div>
  );
}
