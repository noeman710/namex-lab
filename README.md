# Namexlab

Next.js App Router frontend with server-side publication loading and two form submission routes. Start with [backend integration](docs/backend-integration.md) for the API contracts, seed export and launch checklist.

## Local setup

Use Node.js 22.13+ in the 22.x line or Node.js 24+ with pnpm 12.29.0. The handoff was tested on Node.js 26.14.0.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

If pnpm is missing, run `npm exec --yes --package=pnpm@12.29.0 -- pnpm install --frozen-lockfile` and use `npm run dev` to start the site. Keep the existing pnpm lockfile.

Open http://localhost:3000. The site reads local content until a publication URL is configured. To connect a backend, copy `.env.example` to `.env.local`, set the server URLs and restart the dev server. In production, set the variables at build time and runtime, then rebuild and restart. The careers pages include the receiver availability at build time. Keep private values out of source control.

| Setting | Purpose | When unset |
| --- | --- | --- |
| `NAMEXLAB_PUBLICATION_URL` | Published JSON feed | Uses `src/content` |
| `NAMEXLAB_INQUIRY_URL` | Project inquiry receiver | HTTP 503 on submission |
| `NAMEXLAB_APPLICATION_URL` | Job application and CV receiver | HTTP 503 on submission |
| `NAMEXLAB_ALLOW_INDEXING` | Set to `true` and rebuild for public indexing | Global noindex, nofollow |

## Where to make changes

- [Publication loader](src/data/publication.ts) fetches the content used by pages, metadata and navigation. [Content schemas](src/data/contracts.ts) validate it.
- [Submission client](src/data/submissions.ts) sends forms to the [server handler](src/app/api/submissions/%5Bkind%5D/route.ts). Both use [form validation](src/data/form-contracts.ts). The receiver handles storage and delivery.
- `src/app` contains routes, metadata and the shared layout. `src/content` contains local records and studio copy.
- `src/components` contains the shared UI. The editorial, work, forms and transitions directories contain the interactive features. `src/styles` holds shared styles. Component styles live alongside their components.
- `public` contains fonts, licenses and artwork. [Image mappings](src/lib/portfolio-image.ts) resolve cover overrides and service assets.

## Verification

```sh
pnpm lint
pnpm typecheck
pnpm build
pnpm start
```

Before launch, verify the feed, both form receivers, CV storage and notification delivery on staging. Replace the social search links in `src/content/studio.ts` with confirmed profiles and verify the Pharmaskin preview URL in `src/content/projects.ts`. Keep indexing disabled on staging.

Generated outputs, local environment files and installed dependencies are excluded from version control.

See [asset sources](docs/assets.md), [component sources](docs/component-sources.md) and [design references](docs/design-references.md).
# namex-lab
