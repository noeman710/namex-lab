# Namexlab backend handoff

The public site is a Next.js App Router application. It can render entirely from local content. It has two submission proxies and no database, admin login, upload store, email delivery or publishing service. Build those behind the interfaces below.

## 1. Run a clean checkout

Use Node.js 22.13+ in the 22.x line or Node.js 24+ and the pnpm 12.29.0 version pinned in [package.json](../package.json). Run these commands from the project root. Copy the example only on a fresh checkout.

```sh
pnpm install --frozen-lockfile
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000. Before shipping, stop the dev process and run `pnpm lint`, `pnpm typecheck`, `pnpm build` and `pnpm start`. Use a server deployment with Next.js route handlers. Read the installed guides in `node_modules/next/dist/docs` for this version before framework changes.

| Server environment variable | Contract | Empty or absent |
| --- | --- | --- |
| NAMEXLAB_PUBLICATION_URL | Full GET endpoint for one public snapshot | Import the four local collections |
| NAMEXLAB_INQUIRY_URL | JSON POST receiver | Submission returns 503 |
| NAMEXLAB_APPLICATION_URL | Multipart POST receiver | Submission returns 503 |
| NAMEXLAB_ALLOW_INDEXING | Exact string `true` removes the global robots restriction | Global noindex, nofollow |

Set these in the build and running server environments. Rebuild after changing them to refresh build-time route parameters. Use trusted HTTPS destinations in production. Keep secrets outside URLs, client bundles and logs. The existing fetches send no authorization token. Add any service authentication in the server loader and route handler together with receiver-side verification. Keep preview deployments access controlled separately from indexing.

## 2. Data flow and ownership

1. [The loader](../src/data/publication.ts) reads local arrays or fetches JSON with `Accept: application/json`. It rejects redirects and non-success responses and times out after eight seconds. React cache shares the parsed result within a render. Next requests revalidation after 300 seconds under the tag `publication`. Cached content may remain visible longer. No publish webhook is installed.
2. [The schema](../src/data/contracts.ts) validates the whole snapshot and references. A configured feed failure raises an error on a fresh read. There is no automatic switch to local data. The shared layout depends on this feed, so a bad release can affect every page. Errors identify field paths.
3. Pages under `src/app` request this data on the server. The loader also builds service cards, featured slots and a slug-to-name map. Components under `src/components` handle rendering, transitions and interaction. Keep database calls and secrets out of client components.
4. Detail routes use slugs for links and build-time route parameters. Make the feed reachable during build and at runtime. Test added and removed URLs after publishing. Rebuild for new static assets and when a full route refresh is required. The human-readable directory is at `/sitemap`.

### English and French

- English is the default. The EN/FR menu uses a server action to set the HTTP-only `namexlab-language` preference cookie for one year. The URL stays the same. HTML is rendered per request, so avoid sharing a cached HTML response across languages.
- Edit component copy in paired `src/i18n/server.{en,fr}.json` and `src/i18n/client.{en,fr}.json` dictionaries. Only the selected client dictionary is passed to interactive components. Edit local English records in `src/content` and their French equivalents in `src/content/fr`.
- The publication endpoint receives `Accept-Language: en` or `Accept-Language: fr`. Return a complete snapshot in that language and vary any intermediary cache by this header. The build requests English slugs. Keep slugs, references, URLs, image keys and icon names identical across languages. The experiment category is `Lab Experiments` in English and `Expériences du lab` in French.
- Localized inquiry labels are for display. Both languages use the same English objective and stage values for form submissions and query parameters. Check switching languages on a detail page and on a partially completed form before publishing translations.

### Create the first snapshot

Run from the repository root using the Node.js version selected above. This exports the actual four seed arrays to a local file without starting the app. Review content and validate it before importing.

```sh
node --experimental-strip-types --input-type=module > /tmp/namexlab-seed.json <<'JS'
const snapshot = {}
for (const key of ['services', 'projects', 'articles', 'jobs']) {
  snapshot[key] = (await import('./src/content/' + key + '.ts'))[key]
}
console.log(JSON.stringify(snapshot, null, 2))
JS
```

The GET response is this object directly. All four keys are mandatory. Return only published content, with no wrapping `data` property, pagination, drafts, personal submissions or internal notes. Plain strings are rendered as text. Every text field below is required and nonblank after trimming unless marked optional. Slugs match `^[a-z0-9]+(?:-[a-z0-9]+)*$` and must be unique within a collection. Lists contain at least one nonempty string.

| Collection | Fields | Relationships and constraints |
| --- | --- | --- |
| [services](../src/content/services.ts) | slug, name, summary, positioning, challenge, capabilities (list), cases (list), deliverables, budget, technical, faq, project | project is a featured project slug. Include all seven visual slots below. |
| [projects](../src/content/projects.ts) | slug, title, summary, url, service, industry, format, headline, overview, features, optional image | At least one project. HTTPS url. service is a service slug. image is a slug-style asset key defaulting to the project slug. |
| [articles](../src/content/articles.ts) | slug, title, summary, category, date, time, image, sections, service | At least one article. Use YYYY-MM-DD, a reading-time string, an image key and a service slug. sections is an ordered nonempty array of two-string arrays, each containing heading and body. |
| [jobs](../src/content/jobs.ts) | slug, title, summary, department, location, mode, contract, duties (list), qualifications (list), question | An empty array is valid. Reserve `open-application` and `success` for the careers flow. |

Each project needs at least one feature. Prefer objects like `{"title":"Search","description":"Filter by location and availability.","icon":"Search"}`. A legacy string uses its own text for both title and description. Omitted icons and legacy strings use Layers. Supported icon keys are Search, Sparkles, Handshake, House, ScanLine, Box, MapPin, PanelsTopLeft, MessagesSquare, Globe2, FileCheck2, Workflow, BedDouble, CalendarDays, Images and Layers. Keep the schema and Work feature deck in sync when adding icons.

### Ordering, routes and assets

- The first project supplies the Work menu preview. The home grid uses all projects in order and repeats its layout every six. Related work uses up to five after excluding the current project. Project pages use `/work/<slug>`. A project's service and a service's featured project are independent references. Import both collections before resolving those relationships.
- [Service slots](../src/content/service-slots.ts) preserve the illustrated layout. The primary group is saas-development, digital-solutions and blockchain. Supporting slots are strategy-design, web-experiences, growth-marketing and immersive-experiences. Other services can appear in the directory and at `/solutions/<slug>` with fallback artwork. Changing the seven requires an artwork and navigation review.
- The home Insights section takes the first six articles. Publish in display order. [Article links](../src/data/article-route.ts) use `/insights/experiments/<slug>` for the experiment category in either language and `/insights/<slug>` otherwise. Changing that category changes the public link.
- [Image mapping](../src/lib/portfolio-image.ts) translates keys to local WebP files. The seven service keys use `public/images/services`. Other keys use `public/images/portfolio` with aliases for linkalya, scanvivo, batiscan, collatera and hotel-tarik. Send the key without path or extension. Deploy files before the snapshot. Schema validation cannot detect missing files. Test crops, overlays, hero trails and hover previews. Remote uploads need a separate asset resolver and image configuration before publishing.
- Team, partners, use cases, studio navigation, contact details and objectives remain local in `src/content`. Policy text, section copy, motion timings, stickers, fonts and presentation rules also ship with the frontend. New feed properties alone will not change these. Check [asset notes](assets.md) before replacing licensed files.

## 3. Connect the two forms

[Form components](../src/components/forms) validate with [shared rules](../src/data/form-contracts.ts). The [browser client](../src/data/submissions.ts) posts to the same origin. The [route handler](../src/app/api/submissions/%5Bkind%5D/route.ts) validates again, forwards only recognized fields and waits for confirmation. Neither proxy stores submissions.

**Inquiry** — `/contact` and `/contact/project` send JSON to `POST /api/submissions/inquiry`. Use the [objective labels](../src/content/objectives.ts) for the optional objective query parameter. The server accepts nonempty objective and stage strings. Name is required up to 100 characters, email must be valid up to 240, description is 12–2400. Budget and timeline are required keys that permit empty strings up to 100 characters each.

```sh
curl -i http://localhost:3000/api/submissions/inquiry \
  -H 'Content-Type: application/json' \
  -d '{"objective":"Launch a new product","stage":"Early idea","description":"Plan a first release.","budget":"","timeline":"","name":"QA Example","email":"qa@example.test"}'
```

**Application** — `/careers/<slug>/apply` and `/careers/open-application` send multipart data to `POST /api/submissions/application`. Name and email follow the same rules. Include portfolio as empty or an HTTP(S) link up to 400 characters, answer of 12–2000 characters and jobSlug as a currently published job slug or an empty string for an open application. Send one nonempty cv file up to 5 MiB with a PDF, DOC or DOCX extension. Only use a synthetic document and a staging receiver for this check.

```sh
curl -i http://localhost:3000/api/submissions/application \
  -F 'name=QA Example' -F 'email=qa@example.test' -F 'portfolio=' \
  -F 'answer=An example application.' -F 'jobSlug=' -F 'cv=@/tmp/sample.pdf'
```

| Result | Browser-facing status |
| --- | --- |
| Receiver confirms durable acceptance with 204 or a 2xx JSON body containing `{"accepted":true}` | 204, then the UI opens `/contact/success` or `/careers/success` |
| Invalid fields, file or unknown job | 400 |
| Declared Content-Length over 6 MiB with receiver configured | 413 |
| Missing receiver or unsupported kind | 503 |
| Redirect, timeout after 20 seconds, network error, rejection or unconfirmed success | 502 |
| Publication unavailable during job lookup | May return 500 |

The UI keeps values on an unsuccessful submission while the form stays mounted. A timeout can occur after the receiver saved data. Plan duplicate handling and add a stable submission ID across retries on both sides before enabling automatic retries.

## 4. Backend implementation and release checklist

- Store stable internal IDs, ordered records, revisions and publication state. Resolve IDs to slugs in the serializer. Validate the complete candidate with the shared schema and verify asset existence. Publish by atomically swapping the active snapshot. Keep the previous valid version for rollback. Handle slug redirects and references before deleting or renaming content.
- Keep private form data separate. Apply request limits at ingress even without Content-Length. Rate-limit submissions and validate again at the receiver. Check actual file content, quarantine and scan CVs, restrict downloads to authorized recruiters and keep files outside public assets. Set retention and deletion rules with the owner. Avoid personal data and file contents in diagnostics.
- Save before confirming. Queue notifications after storage and monitor failed deliveries separately. Configure actual recipients with the owner. The displayed address is contact@namexlab.com. No mail transport is bundled.
- Test a reordered project with a separate cover, an extra service, zero jobs and an unpublished job. Reject duplicate slugs, dangling references and invalid dates before promotion. Check the menu, shared layout, sitemap, detail links and assets on staging after cache refresh.
- Test both successful and rejected submissions, oversized files, missing settings and receiver outages. Verify one stored record per intended submission, delivery and role-restricted CV access. Inspect the public feed and browser network for accidental private data.
- Before launch, confirm the social search links in `src/content/studio.ts`, the Pharmaskin preview URL, live openings, partner permissions and final policy copy. Enable indexing only on the intended production host and verify the rendered robots metadata after rebuilding.
- Compare mobile and desktop layouts, keyboard navigation, reduced motion, hover transitions and form review steps. Monitor feed failures, submission status counts and latency. If a release fails, restore the previous snapshot and matching assets, then refresh cached pages or redeploy the previous build.
