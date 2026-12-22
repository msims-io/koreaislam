// 사이트 전체 설정. 실제 연락처가 정해지면 여기만 바꾸면 됩니다.
export const SITE = {
  name: '이슬람 이야기',
  tagline: '이슬람에 대한 솔직한 답, 한국어로',
  description:
    '히잡, 예수, 할랄, 그리고 폭력과 테러에 대한 걱정까지. 한국 사람들이 이슬람에 대해 가장 많이 묻는 질문에 차분하고 솔직하게 답합니다.',
  // Empty = every KakaoTalk button and mention is hidden site-wide (removed for now at the owner's request, 2026-11-27).
  // TODO: 카카오톡 채널 개설 후 실제 주소로 교체 (예: https://pf.kakao.com/_xxxxx/chat)
  kakaoUrl: '',
  // TODO: 질문 폼을 받을 주소 (예: Formspree 등). 비어 있으면 폼 대신 안내문이 보입니다.
  formEndpoint: '',
  // Tally question forms (in the site owner's Tally account). Embedded on the Ask pages; submissions are emailed to the account owner.
  tallyForm: { ko: 'bZdkxE', en: 'BE71kY' },
  // Cloudflare Web Analytics token (visitor counts, no cookies). Empty = no tracking script on the site.
  // Get it at dash.cloudflare.com > Analytics & Logs > Web Analytics > Add a site > islamiyagi.com.
  // It is the 32-character value after "token": in the snippet Cloudflare shows. It is public, not a secret.
  cloudflareAnalyticsToken: 'ae8c7222d9c74567b5021a8b7e7b0397',
  // Search engine ownership checks. Paste only the code from the meta tag each one gives you
  // (the part inside content="..."). Empty = no tag. Google: search.google.com/search-console
  // (URL prefix > HTML tag). Naver: searchadvisor.naver.com (사이트 등록 > HTML 태그). Bing: bing.com/webmasters.
  verify: { google: '', naver: '8ffa58b06ee21c9b5534abd65fbdb205e5e59ed6', bing: '' },
  // Full link to the Instagram profile, e.g. https://www.instagram.com/islam.iyagi/. Shown in the footer and
  // told to search engines as the site's official profile. Empty = hidden.
  instagram: '',
  // TODO: 공개 연락 이메일
  email: '',
};
