// Noi dung chu cua site. Truong icon = ten file public/icons/<icon>.png (Codex gen, 2026-11-24).
// Nguon: TMK_Tech_Group_Brand_Profile.md (ho so thuong hieu anh dua 2026-11-24)
// va anh chup ChatGPT "Can website chinh thuc" (ten 8 linh vuc, "Technology across multiple industries",
// "Let's Build the Future Together", email lien he). Cam them cau khong co trong 2 nguon tren.
// 2026-12-05 anh: "bo tieng viet con lai lam du ngon ngu cac nuoc pho bien truoc"
// -> 27 ngon ngu theo bo chuan TMK chot 2026-09-29, khong co vi.
// Chu goc: src/locales/en.json. Ban dich: src/locales/<ma>.json do tools/dich_site.py goi Gemini sinh ra.

import en from './locales/en.json';

export type Strings = typeof en;

// [ma, ten tu goi (cot "Ten hien thi" LANGUAGES.md), duong dan, rtl]
export const LANGS = [
  ['en', 'English', '', false],
  ['es', 'Español', 'es', false],
  ['pt', 'Português', 'pt', false],
  ['fr', 'Français', 'fr', false],
  ['de', 'Deutsch', 'de', false],
  ['it', 'Italiano', 'it', false],
  ['pl', 'Polski', 'pl', false],
  ['nl', 'Nederlands', 'nl', false],
  ['ru', 'Русский', 'ru', false],
  ['uk', 'Українська', 'uk', false],
  ['tr', 'Türkçe', 'tr', false],
  ['ar', 'العربية', 'ar', true],
  ['fa', 'فارسی', 'fa', true],
  ['ur', 'اردو', 'ur', true],
  ['hi', 'हिन्दी', 'hi', false],
  ['bn', 'বাংলা', 'bn', false],
  ['th', 'ไทย', 'th', false],
  ['id', 'Indonesia', 'id', false],
  ['ms', 'Bahasa Melayu', 'ms', false],
  ['fil', 'Filipino', 'fil', false],
  ['km', 'ខ្មែរ', 'km', false],
  ['sw', 'Kiswahili', 'sw', false],
  ['ha', 'Hausa', 'ha', false],
  ['zh-Hans', '简体中文', 'zh-hans', false],
  ['zh-TW', '繁體中文', 'zh-tw', false],
  ['ja', '日本語', 'ja', false],
  ['ko', '한국어', 'ko', false],
] as const;

export type Lang = (typeof LANGS)[number][0];

const files = import.meta.glob<{ default: Strings }>('./locales/*.json', { eager: true });

export function strings(lang: Lang): Strings {
  const f = files[`./locales/${lang}.json`];
  if (!f) throw new Error(`Thieu ban dich src/locales/${lang}.json`);
  return f.default;
}

export const langInfo = (lang: Lang) => LANGS.find((l) => l[0] === lang)!;
export const pathOf = (lang: Lang) => {
  const p = langInfo(lang)[2];
  return p ? `/${p}/` : '/';
};

export const industryIcons = [
  'software-mobile', 'game', 'ai', 'enterprise', 'edtech', 'cybersecurity-data', 'digital-media', 'geospatial',
] as const;

export const valueIcons = [
  'innovation', 'quality', 'integrity', 'user-focus', 'security-privacy', 'global-mindset', 'sustainable-growth',
] as const;

export const contactEmail = 'contact@tmktechgroup.com';
export const privacyUrl = 'https://privacy.tmktechgroup.com/';

// Tai khoan mang xa hoi chinh thuc (anh Truc gui 2026-12-14) - dung o footer + schema sameAs.
// Cot 3 = file logo chinh chu trong public/icons/social/, cot 4 = mau thuong hieu (Simple Icons hex,
// Theta lay mau den cua icon chinh chu). Logo dat trong vong tron nen trang.
export const socialLinks: [string, string, string, string][] = [
  ['Facebook', 'https://www.facebook.com/profile.php?id=61596180882738', 'facebook.svg', '#0866FF'],
  ['X', 'https://x.com/tmktechgroup', 'x.svg', '#000000'],
  ['Instagram', 'https://www.instagram.com/tmktechgroup/', 'instagram.svg', '#FF0069'],
  ['Threads', 'https://www.threads.com/@tmktechgroup', 'threads.svg', '#000000'],
  ['TikTok', 'https://www.tiktok.com/@tmktechgroup', 'tiktok.svg', '#000000'],
  ['Theta', 'https://app.theta.dk/profil/683972818113672', 'theta.png', '#000000'],
];
