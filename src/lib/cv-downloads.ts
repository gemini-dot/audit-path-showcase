import type { Language } from '@/lib/cv-data';
import { profiles, type ProfileId } from '@/lib/cv-profiles';

export function getCvDownloads(profileId: ProfileId) {
  return profiles[profileId].downloads;
}

export function getCvDownload(language: Language, profileId: ProfileId = 'gemini') {
  const documents = getCvDownloads(profileId);
  const document = documents.find(item => item.language === language) ?? documents[0];
  if (!document) throw new Error(`No CV document for ${profileId}`);
  return { url: document.url, filename: document.filename };
}
