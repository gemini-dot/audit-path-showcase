import { describe, expect, it } from 'vitest';
import { getCvDownloads } from '../lib/cv-downloads';
import { profileIdForBase, profiles } from '../lib/cv-profiles';
import { getCvHead } from '../lib/cv-seo';
import { getRoshniSkills } from '../lib/cv-data-roshni';

describe('CV de Roshni', () => {
  it('choisit le profil selon le répertoire du site', () => {
    expect(profileIdForBase('/roshni/cv/')).toBe('roshni');
    expect(profileIdForBase('/gemini/cv/')).toBe('gemini');
    expect(profileIdForBase('/')).toBe('gemini');
  });

  it.each(['fr', 'en'] as const)('référence l’adresse /roshni/cv en %s', language => {
    const head = getCvHead(language, 'roshni');
    const expectedUrl = `https://www.chinasamy.com/roshni/cv?lang=${language}`;
    expect(head.links.find(link => link.rel === 'canonical')?.href).toBe(expectedUrl);
    expect(head.meta.find(tag => tag.property === 'og:url')?.content).toBe(expectedUrl);
    expect(head.meta.find(tag => tag.property === 'profile:first_name')?.content).toBe('Roshni');
  });

  it('affiche ses propres coordonnées et son seul PDF', () => {
    expect(profiles.roshni.email).toBe('roshni@chinasamy.com');
    expect(profiles.roshni.phoneHref).toBe('tel:+33658352599');
    expect(getCvDownloads('roshni').map(document => document.filename)).toEqual(['CV_Roshni_CHINASAMY.pdf']);
  });

  it('filtre ses compétences par catégorie', () => {
    expect(getRoshniSkills('Gestion', 'fr').map(skill => skill.name)).toContain('Pack Office');
    expect(getRoshniSkills('Gestion', 'fr').every(skill => skill.category === 'Gestion')).toBe(true);
    expect(getRoshniSkills('Toutes', 'en').length).toBeGreaterThan(getRoshniSkills('Gestion', 'en').length);
  });
});
