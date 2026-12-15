<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.
<!-- LOVABLE:END -->

## Application rules
- Keep resume content and skill filtering in the browser-safe `src/lib/cv-data.ts` module so presentation and filtering can share a testable source of truth.
- Serve supplied portraits and the original downloadable resume through Lovable Assets pointers to avoid bundling binaries.
- Serve both fixed PDF language versions through the browser-safe `src/lib/cv-downloads.ts` mapping and explicit download menu so document language is independent of page language.
- Keep the resume as one index route with anchored sections; chronology expansion and category filters are client-side presentation state.

- Keep both CV languages in the browser-safe CV data module and select them with the index route’s validated `lang` search parameter so shared links, page metadata and document language stay aligned.
- Build language-specific SEO in the browser-safe `src/lib/cv-seo.ts` helper consumed by the index head; keep canonical and reciprocal language URLs there to prevent inconsistent share identities. Use a resized Lovable Assets photo rendition for social metadata so crawlers receive a compact absolute image URL without altering the visible portrait.
- VPS deployment uses `DEPLOY_TARGET=vps` (vite base `/gemini/cv/`, nitro `node-server`, router basepath from `BASE_URL`) so the Lovable preview stays at `/` while the VPS serves the CV under `/gemini/cv`; see DEPLOY-VPS.md.
- One shared `src/components/cv-page.tsx` renders every person's CV from a `CvProfile` in `src/lib/cv-profiles.ts`; per-person content lives in its own browser-safe data module (`cv-data.ts`, `cv-data-roshni.ts`) and colours in a `.theme-<id>` class in `src/styles.css`, so profiles never fork the layout.
- Each person gets a separate VPS build selected by `CV_PROFILE` (own base path, nitro output folder and PM2 app); the index route picks the profile from `BASE_URL`, and `/roshni` exposes the second profile in the single Lovable preview.
- VPS rollout steps live in `deploy/*.sh` scripts run from the repo, not in commands pasted into a terminal: pasted multi-line blocks were truncated in the owner's terminal.
- Static pages served from the VPS web root (`/var/www/chinasamy`) live under `landing/` as self-contained HTML with relative asset paths, one folder per URL directory (`landing/family/` → `/family`), each with its own `deploy/*.sh` that copies only its folder, so one page can ship without touching the others.
- The domain-wide error page is `landing/404.html`: neutral, fully inline, absolute links only and no link to any CV or to `/family`, because Nginx serves it at any URL depth to any visitor; reversed-path redirects (`/cv/<person>` → `/<person>/cv/`) live in the Nginx block added by `deploy/404-vps.sh`.
- App emails use the managed server-only template helper and fixed family-recipient registrations; keep /lovable/ callbacks outside app redirects and CSRF checks because their handlers authenticate independently.
- Load unprefixed environment variables only into process.env, and pin/alias entities v4 for React Email SSR compatibility without exposing server secrets to client defines.
- Family contact uses a signed, origin-bound public Cloud endpoint and private `family_tickets`; save before notifying, deduplicate by submission ID, and never expose ticket reads to visitors.
- The standalone family document also serves the preview `/family`; its VPS form calls the stable published Cloud URL, so no server secrets or CV/Nginx rebuilds belong in family deployment.
