import type { LexiconCategory } from './rutagnaLexicon';

export interface PhotoPost {
  id: string;
  imageUrl: string;
  imageAlt: string;
  category: LexiconCategory;
  rutagnaEthiopic: string;
  rutagnaLatin: string;
  phonetic: string;
  amharic: string;
  english: string;
  culturalNoteAm: string;
  culturalNoteEn: string;
  location: string;
  author: string;
  createdAt: string;
  likes: number;
  isUserCreated?: boolean;
}

export const CURATED_PHOTO_ASSETS = [
  {
    id: 'asset-coffee',
    labelAm: 'የቡና መስተንግዶ',
    labelEn: 'Coffee Hospitality',
    url: '/src/assets/images/post_coffee_hospitality_1796685159359.jpg',
  },
  {
    id: 'asset-market',
    labelAm: 'የአሶሳ ገበያ',
    labelEn: 'Assosa Market',
    url: '/src/assets/images/post_market_spices_1796685159778.jpg',
  },
  {
    id: 'asset-water',
    labelAm: 'ወንዝ እና እንስራ',
    labelEn: 'River & Water Pot',
    url: '/src/assets/images/post_river_water_1796685159661.jpg',
  },
  {
    id: 'asset-home',
    labelAm: 'ባህላዊ ቤት',
    labelEn: 'Traditional Homestead',
    url: '/src/assets/images/post_family_home_1796685160354.jpg',
  },
  {
    id: 'asset-culture',
    labelAm: 'ዋዛ እና ቅርጫት',
    labelEn: 'Waza & Woven Crafts',
    url: '/src/assets/images/post_music_culture_1796685160359.jpg',
  },
  {
    id: 'asset-landscape',
    labelAm: 'የቤኒሻንጉል ተራሮች',
    labelEn: 'Benishangul Hills',
    url: '/src/assets/images/hero_assosa_landscape_1796685158887.jpg',
  },
];

export const DEFAULT_PHOTO_POSTS: PhotoPost[] = [
  {
    id: 'post-coffee',
    imageUrl: '/src/assets/images/post_coffee_hospitality_1796685159359.jpg',
    imageAlt: 'Traditional clay jebena coffee pouring ceremony in warm morning light',
    category: 'hospitality',
    rutagnaEthiopic: 'ሻይኔን ጎ? — መርሀባ ቡና',
    rutagnaLatin: 'Shainen go? — Marhaba buna',
    phonetic: 'shai-nen go · mar-ha-ba bu-na',
    amharic: 'እንደምን ነህ? — እንኳን ደህና መጣህ፣ ቡና ጠጣ',
    english: 'How are you? — Welcome, enjoy coffee',
    culturalNoteAm:
      'በሩጣንኛ ማህበረሰብ እንግዳን በፈገግታ እና በትኩስ ቡና መቀበል የአክብሮት እና የወዳጅነት መገለጫ ነው።',
    culturalNoteEn:
      'Welcoming guests with warm smiles and freshly brewed coffee is a cornerstone of Berta hospitality.',
    location: 'አሶሳ · Assosa',
    author: 'አሚና መሐመድ',
    createdAt: '2026-12-01',
    likes: 48,
  },
  {
    id: 'post-market',
    imageUrl: '/src/assets/images/post_market_spices_1796685159778.jpg',
    imageAlt: 'Colorful woven baskets with sorghum, sesame, and red spices at an open market',
    category: 'market',
    rutagnaEthiopic: 'ሾራ እና ሱቅ — ቢካም?',
    rutagnaLatin: 'Shoora / Suuq — Bikam?',
    phonetic: 'shoo-ra · suuq · bi-kam',
    amharic: 'ማሽላ እና ገበያ — ዋጋው ስንት ነው?',
    english: 'Sorghum & Market — How much does it cost?',
    culturalNoteAm:
      'ማሽላ፣ ሰሊጥ እና ቅመማ ቅመሞች በቤኒሻንጉል ገበያዎች ውስጥ ዋና የዕለት ግብይት ውጤቶች ናቸው።',
    culturalNoteEn:
      'Sorghum, sesame seeds, and aromatic spices fill bustling regional markets across Benishangul-Gumuz.',
    location: 'ባምባሲ · Bambasi',
    author: 'ኢብራሂም ሀሰን',
    createdAt: '2026-12-02',
    likes: 36,
  },
  {
    id: 'post-water',
    imageUrl: '/src/assets/images/post_river_water_1796685159661.jpg',
    imageAlt: 'Clear stream flowing past a traditional clay water pot among lush green bamboo',
    category: 'nature',
    rutagnaEthiopic: 'ፊሪ ሻኔ — ሜራ ፊሪ',
    rutagnaLatin: 'Firi sháine — Mééra firi',
    phonetic: 'fi-ri shai-ne · mee-ra fi-ri',
    amharic: 'ንጹህ ውሃ — ውሃ ጠጣ',
    english: 'Clean water — Drink water',
    culturalNoteAm:
      'በቀርከሃ ደኖች እና በአባይ ተፋሰስ ጅረቶች አጠገብ ንጹህ ውሃ በሸክላ እንስራ (ኩራ) ይቀዳል።',
    culturalNoteEn:
      'Along clear bamboo-lined streams of the Nile basin, fresh water is carried in hand-fired clay vessels.',
    location: 'መንጌ · Menge',
    author: 'ሳራ አብዱላሂ',
    createdAt: '2026-12-03',
    likes: 52,
  },
  {
    id: 'post-home',
    imageUrl: '/src/assets/images/post_family_home_1796685160354.jpg',
    imageAlt: 'Circular earthen homestead with golden thatched roof and woven mats in a sunlit courtyard',
    category: 'family',
    rutagnaEthiopic: 'አማ አዶ ሮታ',
    rutagnaLatin: 'Ammá adô rothá',
    phonetic: 'am-maa a-doo ro-thaa',
    amharic: 'እናት ወደ ቤት ና / ቤተሰብ ተሰባስቧል',
    english: 'Mother, come home — Family gathering',
    culturalNoteAm:
      'በሳር የተከደነው ክብ ቤት (ሮታ) ለቤተሰብ ሙቀት፣ ለጎረቤት ጨዋታ እና ለሰላም መገናኛ ማዕከል ነው።',
    culturalNoteEn:
      'The circular thatched homestead (rotha) anchors daily family life, craftwork, and neighborly warmth.',
    location: 'ኩርሙክ · Kurmuk',
    author: 'ሙሳ ባቢከር',
    createdAt: '2026-12-04',
    likes: 41,
  },
  {
    id: 'post-culture',
    imageUrl: '/src/assets/images/post_music_culture_1796685160359.jpg',
    imageAlt: 'Handwoven colorful reed basket, carved wooden gourd bowl, and bamboo flute instruments',
    category: 'culture',
    rutagnaEthiopic: 'ዋዛ እና ጎራ — ቡላ',
    rutagnaLatin: 'Waza & Gora — Bula',
    phonetic: 'wa-za · go-ra · bu-la',
    amharic: 'ዋዛ ሙዚቃ እና ቅርጫት — የበዓል ደስታ',
    english: 'Waza music & woven basket — Celebration',
    culturalNoteAm:
      'ከቀርከሃ እና ከቅል የሚሰራው «ዋዛ» የበርታ ህዝብ ታዋቂ የሙዚቃ መሳሪያ ሲሆን በሰርግ እና በደስታ ቀን ይነፋል።',
    culturalNoteEn:
      'Handcrafted bamboo wind instruments (Waza) and colorful woven baskets celebrate community milestones.',
    location: 'ሆሞሻ · Homosha',
    author: 'ፋጡማ ዑመር',
    createdAt: '2026-12-05',
    likes: 64,
  },
  {
    id: 'post-landscape',
    imageUrl: '/src/assets/images/hero_assosa_landscape_1796685158887.jpg',
    imageAlt: 'Golden hour sunlight over lush green bamboo hills and rural homesteads in Benishangul-Gumuz',
    category: 'nature',
    rutagnaEthiopic: 'ሙንዙ ባና — ጉን ሻይኔ',
    rutagnaLatin: 'Munzu bana — Guun sháine',
    phonetic: 'mun-zu ba-na · guun shai-ne',
    amharic: 'ብሩህ ፀሐይ — ለምለም እና ሰላማዊ ምድር',
    english: 'Bright sun — Fertile and peaceful land',
    culturalNoteAm:
      'የቤኒሻንጉል ጉሙዝ አረንጓዴ ተራሮች እና የቀርከሃ ደኖች በጠዋት ፀሐይ ልዩ ውበት አላቸው።',
    culturalNoteEn:
      'Morning sunlight sweeps across the bamboo valleys and green hills surrounding Assosa.',
    location: 'ቤኒሻንጉል · Benishangul',
    author: 'ዳውድ አሊ',
    createdAt: '2026-12-06',
    likes: 59,
  },
];

const POSTS_STORAGE_KEY = 'rutagna_photo_posts_v1';
const LIKES_STORAGE_KEY = 'rutagna_liked_posts_v1';

export function loadAllPhotoPosts(): PhotoPost[] {
  try {
    const raw = localStorage.getItem(POSTS_STORAGE_KEY);
    const customPosts: PhotoPost[] = raw ? JSON.parse(raw) : [];
    const likedRaw = localStorage.getItem(LIKES_STORAGE_KEY);
    const likedMap: Record<string, boolean> = likedRaw ? JSON.parse(likedRaw) : {};

    const combined = [...customPosts, ...DEFAULT_PHOTO_POSTS];
    return combined.map((post) => ({
      ...post,
      likes: post.likes + (likedMap[post.id] ? 1 : 0),
    }));
  } catch {
    return DEFAULT_PHOTO_POSTS;
  }
}

export function getLikedPostIds(): Record<string, boolean> {
  try {
    const raw = localStorage.getItem(LIKES_STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function togglePostLike(postId: string): Record<string, boolean> {
  const current = getLikedPostIds();
  const next = { ...current, [postId]: !current[postId] };
  try {
    localStorage.setItem(LIKES_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  return next;
}

export function saveUserPhotoPost(newPost: PhotoPost): PhotoPost[] {
  try {
    const raw = localStorage.getItem(POSTS_STORAGE_KEY);
    const existing: PhotoPost[] = raw ? JSON.parse(raw) : [];
    const updated = [newPost, ...existing];
    localStorage.setItem(POSTS_STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore quota errors cleanly
  }
  return loadAllPhotoPosts();
}
