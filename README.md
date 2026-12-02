# The Gratitude Journal

A small static site for guided reflection, with 90 curated prompts and a community gallery. Writing and sending a reflection are separate choices. You can also browse the gallery and give feedback.

## Develop locally

Use Node.js 22. The site has no runtime package dependencies.

```sh
npm ci
npx playwright install chromium
npm test
npm run build
```

`npm run preview` serves the source site at `http://127.0.0.1:4173/` and reads changes on refresh. After a build, `npm run preview -- --dist` serves the publication files. The browser tests start their own loopback server and intercept every external request. `npm run audit` checks runtime dependencies. Run `npm audit` to check development dependencies as well.

The [project brief](PROJECT_BRIEF.md) defines the product. The [architecture](docs/architecture.md) describes the runtime and data flows. Use the [engineering instructions](AGENTS.md) and the [checkpoint](docs/10-roadmap/checkpoint.md) when resuming work. The [security review](SECURITY_REVIEW.md) records operational release gates.

GitHub Actions verifies pull requests and `main`. Automatic Vercel deployments are disabled. Production and preview deployments require separate authorization.
