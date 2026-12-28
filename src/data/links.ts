// How the site's pages link to each other (internal links for readers and for search engines).
// Edit this file to change which verse themes and whole chapters show on a question page,
// and, in reverse, which questions show under a verse theme or on a chapter page.
import type { VerseTheme } from './verses';

export interface QuestionLinks {
  themes: VerseTheme[]; // verse themes shown on the question page (first verse of each)
  surahs: string[]; // whole-chapter pages (slugs from surahs.ts)
}

export const QUESTION_LINKS: Record<string, QuestionLinks> = {
  'what-is-islam': { themes: ['purpose', 'mercy'], surahs: ['fatiha', 'ikhlas'] },
  allah: { themes: ['near', 'mercy'], surahs: ['ikhlas'] },
  'allahu-akbar': { themes: ['near'], surahs: ['fatiha'] },
  jesus: { themes: ['mercy'], surahs: ['ikhlas'] },
  mary: { themes: ['family', 'parents'], surahs: [] },
  hijab: { themes: ['family'], surahs: [] },
  'women-rights': { themes: ['family', 'parents'], surahs: [] },
  polygamy: { themes: ['family'], surahs: [] },
  violence: { themes: ['peace'], surahs: [] },
  sharia: { themes: ['peace', 'mercy'], surahs: [] },
  prayer: { themes: ['near', 'comfort'], surahs: ['fatiha'] },
  ramadan: { themes: ['comfort', 'purpose'], surahs: [] },
  halal: { themes: ['animals'], surahs: [] },
  'islam-in-korea': { themes: ['neighbours', 'peace'], surahs: [] },
  'mosque-neighborhood': { themes: ['neighbours', 'peace'], surahs: ['fatiha'] },
  muhammad: { themes: ['mercy', 'neighbours'], surahs: ['fatiha'] },
  quran: { themes: ['near', 'purpose'], surahs: ['fatiha', 'ikhlas'] },
  'sunni-shia': { themes: ['peace'], surahs: [] },
  pork: { themes: ['animals'], surahs: [] },
  alcohol: { themes: ['comfort'], surahs: [] },
  marriage: { themes: ['family'], surahs: [] },
  'muslim-countries': { themes: ['neighbours', 'family'], surahs: [] },
  zakat: { themes: ['neighbours', 'mercy'], surahs: [] },
};

export const questionsForTheme = (theme: VerseTheme) =>
  Object.entries(QUESTION_LINKS).filter(([, l]) => l.themes.includes(theme)).map(([id]) => id);

export const questionsForSurah = (slug: string) =>
  Object.entries(QUESTION_LINKS).filter(([, l]) => l.surahs.includes(slug)).map(([id]) => id);

// Words in a question's body text that become a link to another page, the first time they appear
// (see src/lib/autolink.mjs). Patterns are JavaScript regular expressions; the longest match wins.
export const AUTOLINK: Record<'ko' | 'en', { re: string; to: string }[]> = {
  ko: [
    { re: '알라후 아크바르', to: '/questions/allahu-akbar/' },
    { re: '무함마드', to: '/questions/muhammad/' },
    { re: '꾸란(?!\\s?\\d)', to: '/questions/quran/' },
    { re: '수니파|시아파', to: '/questions/sunni-shia/' },
    { re: '돼지고기', to: '/questions/pork/' },
    { re: '자카트', to: '/questions/zakat/' },
    { re: '(?<![가-힣])술(?=[을이은도과만]|\\s)', to: '/questions/alcohol/' },
    { re: '무슬림과 (?:결혼|국제결혼)|국제결혼|서로 결혼', to: '/questions/marriage/' },
    { re: '알라(?!후)', to: '/questions/allah/' },
    { re: '예수', to: '/questions/jesus/' },
    { re: '마리아', to: '/questions/mary/' },
    { re: '히잡', to: '/questions/hijab/' },
    { re: '일부다처', to: '/questions/polygamy/' },
    { re: '여성의 권리', to: '/questions/women-rights/' },
    { re: '형제의 나라|튀르키예|터키|무슬림 (?:다수 )?(?:나라|국가)|이슬람 국가', to: '/questions/muslim-countries/' },
    { re: '할랄', to: '/questions/halal/' },
    { re: '라마단', to: '/questions/ramadan/' },
    { re: '하루 다섯 번|예배', to: '/questions/prayer/' },
    { re: '샤리아', to: '/questions/sharia/' },
    { re: '지하드|테러', to: '/questions/violence/' },
    { re: '모스크|성원', to: '/mosques/' },
    { re: '알파티하|파티하', to: '/verses/fatiha/' },
    { re: '이클라스|꾸란 112장', to: '/verses/ikhlas/' },
  ],
  en: [
    { re: '\\bAllahu Akbar\\b', to: '/questions/allahu-akbar/' },
    { re: '\\bMuhammad\\b', to: '/questions/muhammad/' },
    { re: "\\bQur(?:'|’|&#39;|&#x27;)an\\b(?!\\s?\\d)", to: '/questions/quran/' },
    { re: '\\bSunni\\b|\\bShia\\b', to: '/questions/sunni-shia/' },
    { re: '\\bpork\\b', to: '/questions/pork/' },
    { re: '\\bzakat\\b', to: '/questions/zakat/' },
    { re: '\\balcohol\\b', to: '/questions/alcohol/' },
    { re: '\\bmarr(?:y|ying|iage) (?:a|to a) Muslim\\b|\\bmarriages between\\b|\\binternational marriage\\b', to: '/questions/marriage/' },
    { re: '\\bAllah\\b(?!u)', to: '/questions/allah/' },
    { re: '\\bJesus\\b', to: '/questions/jesus/' },
    { re: '\\bMary\\b', to: '/questions/mary/' },
    { re: '\\bhijabs?\\b', to: '/questions/hijab/' },
    { re: '\\bpolygamy\\b', to: '/questions/polygamy/' },
    { re: '\\b[Bb]rother countr(?:y|ies)\\b|\\bTürkiye\\b|\\bTurkish\\b|\\bMuslim(?:-majority)? countr(?:y|ies)\\b', to: '/questions/muslim-countries/' },
    { re: '\\bhalal\\b', to: '/questions/halal/' },
    { re: '\\bRamadan\\b', to: '/questions/ramadan/' },
    { re: '\\bfive (?:daily )?prayers\\b|\\bfive times a day\\b', to: '/questions/prayer/' },
    { re: '\\b[Ss]haria\\b', to: '/questions/sharia/' },
    { re: '\\bjihad\\b|\\bterrorism\\b', to: '/questions/violence/' },
    { re: '\\bmosques?\\b', to: '/mosques/' },
    { re: '\\bAl-Fatiha\\b|\\bFatiha\\b', to: '/verses/fatiha/' },
    { re: '\\bAl-Ikhlas\\b|\\bIkhlas\\b|\\b[Cc]hapter 112\\b', to: '/verses/ikhlas/' },
  ],
};
