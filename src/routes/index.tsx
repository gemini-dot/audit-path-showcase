import { createFileRoute } from "@tanstack/react-router";
import { CvPage } from '@/components/cv-page';
import type { Language } from '@/lib/cv-data';
import { defaultProfileId, profiles } from '@/lib/cv-profiles';
import { getCvHead } from '@/lib/cv-seo';

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { lang?: Language } => ({ lang: search['lang'] === 'en' ? 'en' : 'fr' }),
  head: ({ match }) => getCvHead(match.search.lang ?? 'fr', defaultProfileId),
  component: Index,
});

function Index() {
  const { lang = 'fr' } = Route.useSearch();
  return <CvPage profile={profiles[defaultProfileId]} lang={lang} route="/" />;
}
