import geminiStudio from '@/assets/gemini-studio.jpg.asset.json';
import geminiPortrait from '@/assets/gemini-portrait.png.asset.json';
import geminiShare from '@/assets/gemini-share.jpg.asset.json';
import geminiFrenchCv from '@/assets/cv-gemini-chinasamy.pdf.asset.json';
import geminiEnglishCv from '@/assets/cv-gemini-chinasamy-en.pdf.asset.json';
import roshniStudio from '@/assets/roshni-studio.jpg.asset.json';
import roshniPortrait from '@/assets/roshni-portrait.jpg.asset.json';
import roshniShare from '@/assets/roshni-share.jpg.asset.json';
import roshniCv from '@/assets/cv-roshni-chinasamy.pdf.asset.json';
import { categories, contactEmail, contactPhone, contactPhoneHref, cvCopy, englishCategories, getExperiences, getSkills, type Category, type Language } from '@/lib/cv-data';
import { getRoshniEducation, getRoshniExperiences, getRoshniSkills, roshniCategories, roshniCategoryLabels, roshniCopy, roshniEmail, roshniPhone, roshniPhoneHref, type RoshniCategory } from '@/lib/cv-data-roshni';

export type ProfileId = 'gemini' | 'roshni';
export type CvCopy = Omit<typeof cvCopy.fr, 'education' | 'school'>;
export type CvExperience = ReturnType<typeof getExperiences>[number];
export interface CvDownload { language: Language; url: string; filename: string }

export interface CvProfile {
  id: ProfileId;
  /** Public path of this CV on www.chinasamy.com. */
  path: string;
  themeClass: string;
  firstName: string;
  lastName: string;
  monogram: [string, string];
  email: string;
  phone: string;
  phoneHref: string;
  linkedinUrl?: string;
  heroPhoto: string;
  portrait: string;
  shareImage: string;
  /** Browser-tab icon file served from the app's public folder. */
  favicon: string;
  yearsCount: string;
  signatureRole: Record<Language, string>;
  defaultOpenExperience: string;
  categories: readonly string[];
  copy: Record<Language, CvCopy>;
  downloads: CvDownload[];
  categoryLabel: (category: string, language: Language) => string;
  getSkills: (category: string, language: Language) => { name: string }[];
  getExperiences: (language: Language) => CvExperience[];
  getEducation: (language: Language) => { years: string; title: string; school: string }[];
}

export const profiles: Record<ProfileId, CvProfile> = {
  gemini: {
    id: 'gemini', path: '/gemini/cv', themeClass: 'theme-gemini', firstName: 'Gemini', lastName: 'CHINASAMY', monogram: ['G', 'C'],
    email: contactEmail, phone: contactPhone, phoneHref: contactPhoneHref, linkedinUrl: 'https://www.linkedin.com/in/gemini-chinasamy',
    heroPhoto: geminiStudio.url, portrait: geminiPortrait.url, shareImage: geminiShare.url, favicon: 'favicon.png',
    yearsCount: '18', signatureRole: { fr: 'AUDIT MANAGER', en: 'AUDIT MANAGER' }, defaultOpenExperience: 'audit-manager',
    categories, copy: cvCopy,
    downloads: [
      { language: 'fr', url: geminiFrenchCv.url, filename: 'CV_Gemini_CHINASAMY.pdf' },
      { language: 'en', url: geminiEnglishCv.url, filename: 'CV_Gemini_CHINASAMY_EN.pdf' },
    ],
    categoryLabel: (category, language) => language === 'en' ? englishCategories[category as Category] ?? category : category,
    getSkills: (category, language) => getSkills(category as Category, language),
    getExperiences,
    getEducation: language => [
      { years: '2006 — 2007', title: cvCopy[language].education[0] ?? '', school: 'IFCV · Levallois-Perret' },
      { years: '2003 — 2005', title: cvCopy[language].education[1] ?? '', school: cvCopy[language].school },
    ],
  },
  roshni: {
    id: 'roshni', path: '/roshni/cv', themeClass: 'theme-roshni', firstName: 'Roshni', lastName: 'CHINASAMY', monogram: ['R', 'C'],
    email: roshniEmail, phone: roshniPhone, phoneHref: roshniPhoneHref,
    heroPhoto: roshniStudio.url, portrait: roshniPortrait.url, shareImage: roshniShare.url, favicon: 'favicon-roshni.png',
    yearsCount: '20', signatureRole: { fr: 'RESPONSABLE D’INTERVENTIONS', en: 'FIELD OPERATIONS MANAGER' }, defaultOpenExperience: 'responsable-interventions',
    categories: roshniCategories, copy: roshniCopy,
    downloads: [{ language: 'fr', url: roshniCv.url, filename: 'CV_Roshni_CHINASAMY.pdf' }],
    categoryLabel: (category, language) => language === 'en' ? roshniCategoryLabels[category as RoshniCategory] ?? category : category,
    getSkills: (category, language) => getRoshniSkills(category as RoshniCategory, language),
    getExperiences: getRoshniExperiences,
    getEducation: getRoshniEducation,
  },
};

/** The VPS builds one site per person; the build's base path says whose CV the home page shows. */
export function profileIdForBase(baseUrl: string): ProfileId { return baseUrl.startsWith('/roshni') ? 'roshni' : 'gemini'; }
export const defaultProfileId = profileIdForBase(import.meta.env.BASE_URL);
