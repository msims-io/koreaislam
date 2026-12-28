# 이슬람 이야기 (islamiyagi.com)

Honest answers about Islam, in Korean. A calm, question-led static site for Koreans who are curious or worried about Islam, built from the project research report.

## Stack

- [Astro](https://astro.build) 7, fully static output (`dist/`), no server needed.
- Question pages are Markdown files in `src/content/questions/` (one question per page, short answer in frontmatter).
- Mosque directory data is in `src/data/mosques.ts`.
- Contact placeholders (KakaoTalk channel, form endpoint, email) are in `src/config.ts`.

## Run locally

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # outputs dist/
```

For a local build with correct canonical URLs and sitemap: `SITE_URL=https://islamiyagi.com npm run build`. Deploys set it automatically.

## Adding a question

Create `src/content/questions/<slug>.md`:

```markdown
---
title: "질문 제목"
answer: "첫 문단에 보일 짧은 답 (2~3문장)"
category: basics   # basics | god | jesus | women | peace | life | korea
order: 10
keywords: [사람들이 검색하는 표현]
related: [other-slug]
sources: [꾸란 2:256]
reviewed: false    # set true after scholarly review
shareTitle: "짧은 제목"  # optional: calmer title for share previews and the share image
---

본문 (해요체). 먼저 독자의 걱정을 인정하고, 그다음 답합니다.
```

Then link it into the rest of the site: add it to `QUESTION_LINKS` in `src/data/links.ts` (which verse themes and
whole chapters show on its page, and in reverse where it appears on /verses/), add an `AUTOLINK` word for it if one fits,
and make its share image (below).

## Search engines (SEO)

What the site already does on every page: canonical URL, Korean/English `hreflang` pairs, Open Graph and Twitter share
tags with a 1200x630 image, breadcrumbs (visible and as structured data), and `noindex` on the 404 page.

- **Structured data**: home page has `WebSite` (with site search) and `Organization`; question pages `FAQPage` with
  last-updated date; the questions list an `ItemList`; every inner page a `BreadcrumbList`.
- **Internal links**: question pages show related questions, other questions in the same section, matching Quran
  verses and whole chapters; /verses/ themes and chapter pages link back to questions. All of it is driven by
  `src/data/links.ts`. The first mention of key words in a question's text (예수, 히잡, 라마단, 모스크…) becomes a link
  automatically (`src/lib/autolink.mjs`, max 6 per page).
- **Sitemap** `/sitemap.xml` with each page's real last-changed date from git and its other-language version.
  **RSS** `/rss.xml` and `/en/rss.xml` (Naver Search Advisor accepts RSS submission).
- **Share images**: `public/og/<ko|en>/…png`. After adding or renaming a page, run
  `npm run build && node scripts/og-images.mjs` (needs Playwright) and commit the new images. Pages without one use
  `public/og/<lang>/default.png`.
- **Search Console / Naver / Bing**: put each site's verification code in `verify` in `src/config.ts`, then submit
  `https://islamiyagi.com/sitemap.xml` (and `rss.xml` on Naver). Put the Instagram profile link in `instagram` there too.

## Open checks (the site is live)

- [ ] Native Korean editor pass on all copy (drafted by Claude)
- [ ] Scholar review of every question page, then set `reviewed: true`
- [ ] Phone-verify each mosque: address, phone, visitor policy, Korean speaker; set `verified: true`. Addresses and phone numbers follow the Korea Muslim Federation's own list (checked 2026-12-25), except Daejeon, which is not on it (`source: 'other'`).
- [ ] KakaoTalk Channel: removed from the site for now (2026-11-27). When a channel exists, set `kakaoUrl` in `src/config.ts` and all buttons return.
- [x] Question form: Tally forms embedded on the Ask pages (ids in `src/config.ts`); submissions go to the owner of the Tally account. Someone must read and answer them (mostly Korean).
- [ ] About page, "Who makes it?" section: removed for now (2026-11-27). Add it back once there are real people to introduce (writers, editor, reviewing scholar). Do not describe the site as made by Muslims living in Korea unless that becomes true.
- [ ] Verses page: scholar check of every rendering and reference in `src/data/verses.ts`; consider adding verified Arabic text
- [ ] Fact check of the Ayla section on the Islam-in-Korea page
- [x] Name and domain chosen: 이슬람 이야기, islamiyagi.com
- [x] Registered with Naver Search Advisor and Google Search Console
- [ ] Confirm "Enforce HTTPS" is ticked in GitHub Pages settings

## Editorial line

The site explains Islam as Sunni Muslims understand it, and says so on the About page.

- Rest every teaching on the Qur'an and authentic hadith, and give the number: `꾸란 4:3`, `사히흐 부카리 4574` (sunnah.com numbering).
- Where the four Sunni schools (Hanafi, Maliki, Shafi'i, Hanbali) agree, say so plainly instead of "most scholars". Where they differ on a practical point (seafood, the bride's guardian), say that too.
- When a verse is quoted in part, mark the cut with "…" or "part of", and never cut away a condition or an exception.
- Leave out political and sectarian history.

## Honorific for the Prophet Muhammad

Every mention of the Prophet Muhammad is followed by an honorific:

- English: `(pbuh)`, e.g. "the Prophet Muhammad (pbuh)".
- Korean: `(그분께 하나님의 평화가 깃들기를)`, "may God's peace be upon him", placed straight after the name and before the particle, e.g. `예언자 무함마드(그분께 하나님의 평화가 깃들기를)는`.

The only exception is the quoted declaration of faith (shahada), which is left as a word-for-word quotation.
