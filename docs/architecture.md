# Architecture

[Scope](scope.md) and the [project brief](../PROJECT_BRIEF.md) govern the product. The [refactoring decision](decisions/2026-12-02-static-refactor.md) records the starting point. See the [checkpoint](10-roadmap/checkpoint.md) for current validation and the [security review](../SECURITY_REVIEW.md) for external release gates.

## Runtime and publication

The canonical site is `index.html`, `styles.css` and `app.js`. Prompt and gallery entries are checked-in content. Gallery entries render as text. Adding or removing an entry requires a reviewed source change and an authorized release. No account, application server, database or automated publication pipeline handles submissions.

`npm run build` recreates `dist/` from the file list in `scripts/site-files.mjs` and `_headers`. The output contains the three runtime files and the fonts with their licenses. Tests and project materials stay in the repository. The Vercel project uses `dist/` when a deployment is separately authorized. Local preview and browser tests apply `vercel.json` headers. Static tests compare that policy with `_headers` and the HTML fallback. The HTML fallback omits `frame-ancestors`, which browsers enforce only as a response header.

The bundled Latin and Latin Extended subsets retain Lora v37, Inter v20 and Atkinson Hyperlegible v12 from the Google Fonts distribution. Other characters can use the CSS fallback fonts. The `fonts/` directory includes each family’s SIL Open Font License. Browser font loading uses the site’s own origin.

## Data flows

- A prompt is chosen on entry and can be replaced without an immediate repeat. The reflection form keeps the prompt associated with an unfinished draft. Drafts and pending feedback fields stay in the open page. Reloading or leaving can lose them. When the browser allows it, a page-leave warning gives the visitor a chance to stay.
- Submitting a form sends its fields to its designated Formspree endpoint. A recognized acknowledgement clears the form. If acknowledgement is uncertain, the form keeps the input. Retrying may send a duplicate. The community gallery is updated by maintainers after review.
- The browser stores `theme`, `promptsViewed` and `cookieConsent` when possible. It keeps in-memory settings when storage fails. `adminToken` is a retired key removed at startup and during settings reset. The settings export contains preferences and the count. Clearing local settings cannot delete submissions held by providers.
- GoatCounter requests require an affirmative analytics choice. They contain fixed page or event labels and omit browser credentials and referrers. Turning off analytics stops future counts in open tabs where the choice can be shared, or on the current page when storage is unavailable. A request that already reached the provider can still be recorded.
- Share controls copy or pass the current page address without its query or fragment. Share links may include the displayed public prompt. Reading, typing and rotating prompts do not send writing.
