import { createFileRoute } from "@tanstack/react-router";
import { CvPage } from '@/components/cv-page';
import type { Language } from '@/lib/cv-data';
import { profiles } from '@/lib/cv-profiles';
import { getCvHead } from '@/lib/cv-seo';

// Roshni's CV inside the shared preview; on the VPS her own build serves it at /roshni/cv.
export const Route = createFileRoute("/roshni")({
  validateSearch: (search: Record<string, unknown>): { lang?: Language } => ({ lang: search['lang'] === 'en' ? 'en' : 'fr' }),
  head: ({ match }) => getCvHead(match.search.lang ?? 'fr', 'roshni'),
  component: RoshniCv,
});

function RoshniCv() {
  const { lang = 'fr' } = Route.useSearch();
  return <CvPage profile={profiles.roshni} lang={lang} route="/roshni" />;
}
