import { RUTAGNA_LEXICON, type LexiconEntry } from '../data/rutagnaLexicon';
import type { PhotoPost } from '../data/photoPosts';

export type SourceLanguage = 'rutagna' | 'amharic' | 'english';

export interface WordGloss {
  token: string;
  rutagnaEthiopic: string;
  rutagnaLatin: string;
  amharic: string;
  english: string;
  matched: boolean;
}

export interface TranslationResult {
  query: string;
  sourceLang: SourceLanguage;
  amharicOutput: string;
  englishOutput: string;
  rutagnaEthiopicOutput: string;
  rutagnaLatinOutput: string;
  phoneticOutput: string;
  matchType: 'exact' | 'fuzzy' | 'word-by-word' | 'none';
  matchedEntries: LexiconEntry[];
  wordBreakdown: WordGloss[];
  relatedPostIds: string[];
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[?？!！.,፣።፤፥"'"`’‘]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[][] = Array.from({ length: m + 1 }, () =>
    Array(n + 1).fill(0)
  );
  for (let i = 0; i <= m; i++) dp[i][0] = i;
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++) {
    for (let j = 1; j <= n; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(
        dp[i - 1][j] + 1,
        dp[i][j - 1] + 1,
        dp[i - 1][j - 1] + cost
      );
    }
  }
  return dp[m][n];
}

function buildCombinedEntries(extraPosts: PhotoPost[]): LexiconEntry[] {
  const userEntries: LexiconEntry[] = extraPosts
    .filter((p) => p.isUserCreated)
    .map((p) => ({
      id: `user-${p.id}`,
      rutagnaEthiopic: p.rutagnaEthiopic,
      rutagnaLatin: p.rutagnaLatin,
      phonetic: p.phonetic,
      amharic: p.amharic,
      amharicKeywords: [p.amharic],
      english: p.english,
      englishKeywords: [p.english],
      category: p.category,
      partOfSpeech: 'phrase',
      photoPostId: p.id,
    }));
  return [...userEntries, ...RUTAGNA_LEXICON];
}

function getSearchCandidates(entry: LexiconEntry, lang: SourceLanguage): string[] {
  if (lang === 'rutagna') {
    return [
      ...entry.rutagnaEthiopic.split('/').map((s) => s.trim()),
      ...entry.rutagnaLatin.split('/').map((s) => s.trim()),
      entry.phonetic,
    ].filter(Boolean);
  }
  if (lang === 'amharic') {
    return [
      ...entry.amharic.split('/').map((s) => s.trim()),
      ...entry.amharicKeywords,
    ].filter(Boolean);
  }
  return [
    ...entry.english.split('/').map((s) => s.trim()),
    ...entry.englishKeywords,
  ].filter(Boolean);
}

function scoreEntry(
  normQuery: string,
  entry: LexiconEntry,
  lang: SourceLanguage
): number {
  const candidates = getSearchCandidates(entry, lang);
  let best = 0;

  for (const rawCandidate of candidates) {
    const cand = normalizeText(rawCandidate);
    if (!cand) continue;
    if (cand === normQuery) return 100;
    if (cand.includes(normQuery) || normQuery.includes(cand)) {
      const overlap =
        Math.min(cand.length, normQuery.length) /
        Math.max(cand.length, normQuery.length);
      best = Math.max(best, 65 + overlap * 25);
    }
    const maxLen = Math.max(cand.length, normQuery.length);
    if (maxLen > 1) {
      const dist = levenshtein(cand, normQuery);
      const ratio = 1 - dist / maxLen;
      if (ratio >= 0.68) {
        best = Math.max(best, ratio * 85);
      }
    }
  }
  return best;
}

export function detectLikelyLanguage(input: string): SourceLanguage {
  const trimmed = input.trim();
  if (!trimmed) return 'rutagna';
  const hasEthiopic = /[\u1200-\u137F]/.test(trimmed);
  if (!hasEthiopic) {
    // Check if it matches Rutanigna Latin words better than English
    const norm = normalizeText(trimmed);
    const rutScore = RUTAGNA_LEXICON.reduce(
      (max, e) => Math.max(max, scoreEntry(norm, e, 'rutagna')),
      0
    );
    const enScore = RUTAGNA_LEXICON.reduce(
      (max, e) => Math.max(max, scoreEntry(norm, e, 'english')),
      0
    );
    return rutScore >= enScore ? 'rutagna' : 'english';
  }
  const norm = normalizeText(trimmed);
  const rutScore = RUTAGNA_LEXICON.reduce(
    (max, e) => Math.max(max, scoreEntry(norm, e, 'rutagna')),
    0
  );
  const amScore = RUTAGNA_LEXICON.reduce(
    (max, e) => Math.max(max, scoreEntry(norm, e, 'amharic')),
    0
  );
  return rutScore >= amScore ? 'rutagna' : 'amharic';
}

export function translateOffline(
  rawQuery: string,
  sourceLang: SourceLanguage,
  allPosts: PhotoPost[] = []
): TranslationResult {
  const query = rawQuery.trim();
  if (!query) {
    return {
      query: '',
      sourceLang,
      amharicOutput: '',
      englishOutput: '',
      rutagnaEthiopicOutput: '',
      rutagnaLatinOutput: '',
      phoneticOutput: '',
      matchType: 'none',
      matchedEntries: [],
      wordBreakdown: [],
      relatedPostIds: [],
    };
  }

  const entries = buildCombinedEntries(allPosts);
  const normQuery = normalizeText(query);

  const scored = entries
    .map((entry) => ({
      entry,
      score: scoreEntry(normQuery, entry, sourceLang),
    }))
    .filter((item) => item.score >= 52)
    .sort((a, b) => b.score - a.score);

  if (scored.length > 0 && scored[0].score >= 88) {
    const top = scored[0].entry;
    const relatedPostIds = Array.from(
      new Set(
        scored
          .slice(0, 4)
          .map((s) => s.entry.photoPostId)
          .filter((id): id is string => Boolean(id))
      )
    );
    return {
      query,
      sourceLang,
      amharicOutput: top.amharic,
      englishOutput: top.english,
      rutagnaEthiopicOutput: top.rutagnaEthiopic,
      rutagnaLatinOutput: top.rutagnaLatin,
      phoneticOutput: top.phonetic,
      matchType: scored[0].score >= 99 ? 'exact' : 'fuzzy',
      matchedEntries: scored.slice(0, 4).map((s) => s.entry),
      wordBreakdown: [
        {
          token: query,
          rutagnaEthiopic: top.rutagnaEthiopic,
          rutagnaLatin: top.rutagnaLatin,
          amharic: top.amharic,
          english: top.english,
          matched: true,
        },
      ],
      relatedPostIds,
    };
  }

  // Word-by-word phrase assembly for multi-word sentences
  const tokens = normQuery.split(' ').filter(Boolean);
  if (tokens.length > 1) {
    const wordBreakdown: WordGloss[] = [];
    const matchedEntries: LexiconEntry[] = [];
    const seenIds = new Set<string>();

    for (const token of tokens) {
      const tokenMatches = entries
        .map((entry) => ({
          entry,
          score: scoreEntry(token, entry, sourceLang),
        }))
        .filter((item) => item.score >= 68)
        .sort((a, b) => b.score - a.score);

      if (tokenMatches.length > 0) {
        const best = tokenMatches[0].entry;
        if (!seenIds.has(best.id)) {
          seenIds.add(best.id);
          matchedEntries.push(best);
        }
        wordBreakdown.push({
          token,
          rutagnaEthiopic: best.rutagnaEthiopic.split('/')[0].trim(),
          rutagnaLatin: best.rutagnaLatin.split('/')[0].trim(),
          amharic: best.amharic.split('/')[0].trim(),
          english: best.english.split('/')[0].trim(),
          matched: true,
        });
      } else {
        wordBreakdown.push({
          token,
          rutagnaEthiopic: token,
          rutagnaLatin: token,
          amharic: token,
          english: token,
          matched: false,
        });
      }
    }

    const anyMatched = wordBreakdown.some((w) => w.matched);
    if (anyMatched) {
      const relatedPostIds = Array.from(
        new Set(
          matchedEntries
            .map((e) => e.photoPostId)
            .filter((id): id is string => Boolean(id))
        )
      );
      return {
        query,
        sourceLang,
        amharicOutput: wordBreakdown.map((w) => w.amharic).join(' '),
        englishOutput: wordBreakdown.map((w) => w.english).join(' '),
        rutagnaEthiopicOutput: wordBreakdown
          .map((w) => w.rutagnaEthiopic)
          .join(' '),
        rutagnaLatinOutput: wordBreakdown.map((w) => w.rutagnaLatin).join(' '),
        phoneticOutput: matchedEntries.map((e) => e.phonetic).join(' · '),
        matchType: 'word-by-word',
        matchedEntries,
        wordBreakdown,
        relatedPostIds,
      };
    }
  }

  if (scored.length > 0) {
    const top = scored[0].entry;
    return {
      query,
      sourceLang,
      amharicOutput: top.amharic,
      englishOutput: top.english,
      rutagnaEthiopicOutput: top.rutagnaEthiopic,
      rutagnaLatinOutput: top.rutagnaLatin,
      phoneticOutput: top.phonetic,
      matchType: 'fuzzy',
      matchedEntries: scored.slice(0, 4).map((s) => s.entry),
      wordBreakdown: [],
      relatedPostIds: scored
        .map((s) => s.entry.photoPostId)
        .filter((id): id is string => Boolean(id)),
    };
  }

  return {
    query,
    sourceLang,
    amharicOutput: '',
    englishOutput: '',
    rutagnaEthiopicOutput: '',
    rutagnaLatinOutput: '',
    phoneticOutput: '',
    matchType: 'none',
    matchedEntries: [],
    wordBreakdown: [],
    relatedPostIds: [],
  };
}
