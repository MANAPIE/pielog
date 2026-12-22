# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

> Don't run `dev`/`build`/`preview` unless the user explicitly asks (memory: feedback_skip_tests).

## Commands

- `npm run dev` — http://localhost:4321
- `npm run build` — runs `astro build` then **`pagefind --site .vercel/output/static --force-language unknown`**. The Pagefind step is mandatory; skipping it leaves the search page with an empty index. `--force-language unknown` is intentional — Pagefind has no Korean tokenizer, so forcing `unknown` makes it split on whitespace only (which combines with the particle-stripping done at index time, see "Search").
- `npm run preview` — preview the Vercel adapter output
- `node scripts/check-links.mjs` — internal links in post bodies (see "CI")
- `npx astro check` — types (see "CI")
- Node ≥ 22.12.0 (`package.json` engines)

## CI

[.github/workflows/ci.yml](.github/workflows/ci.yml) runs three jobs on every PR and every push to `main`. `내부 링크` and `타입` are required checks in the `protect-main` ruleset, so renaming those jobs means updating the ruleset too:

| Job | Command | Fails when |
|---|---|---|
| `내부 링크` | `node scripts/check-links.mjs` | a body link goes to a post that doesn't exist, lacks the trailing slash, or goes from a published post to a `draft: true` one (404 in production) |
| `타입` | `npx astro check` | there is any type error |
| `워크플로 점검` | `zizmor --offline .github/` | a workflow or `dependabot.yml` has a risky setting |

- **There is no build job.** Vercel already builds every push, so a build here would only repeat it.
- [scripts/check-links.mjs](scripts/check-links.mjs) reads Markdown links in `index.mdx`/`index.md` and skips code. It does **not** check `#anchors`, whether a `/tags/<tag>/` page exists, external links, JSX `<a>`, or `.astro` files — the grep sweep in "URLs and trailing slash" still covers the last one.
- **`main` runs are grouped by commit, PR runs by PR number.** GitHub cancels a *pending* run when a newer one joins its concurrency group even with `cancel-in-progress: false`, so a shared `main` group would leave some merged commits without a result.
- **`@astrojs/check` is pinned to exactly `0.9.8` and `overrides` pins `@astrojs/language-server` to `2.16.6`.** With Astro 6.1.5, `@astrojs/check` 0.9.12 installs but stops with `convertToTsx is not a function`. Lift both pins, and the matching `ignore` entries in [.github/dependabot.yml](.github/dependabot.yml), together when upgrading Astro.
- **Actions are pinned by [.github/workflows/actions.lock](.github/workflows/actions.lock), not by SHAs in `ci.yml`.** Never edit it by hand. After adding or changing a `uses:` line, run `gh actions-lock` (extension `github/gh-actions-lock`) and commit the result; Dependabot updates it in its own PRs. zizmor finds the lockfile through the Git root, so run it inside the repository, not on a copied folder.

Rolling back a bad deployment: [docs/rollback.md](docs/rollback.md). After an Instant Rollback, Vercel stops assigning domains to new deployments until one is promoted again.

## Rendering model

`astro.config.mjs` declares `output: 'server'` with `@astrojs/vercel`, but **every content-driven page opts into `export const prerender = true`**:

- [src/pages/index.astro](src/pages/index.astro)
- [src/pages/[slug].astro](src/pages/[slug].astro)
- [src/pages/posts/[...page].astro](src/pages/posts/[...page].astro)
- [src/pages/tags/[tag].astro](src/pages/tags/[tag].astro)
- [src/pages/search.astro](src/pages/search.astro)
- [src/pages/about.astro](src/pages/about.astro)
- [src/pages/rss.xml.ts](src/pages/rss.xml.ts)
- [src/pages/og/[slug].png.ts](src/pages/og/[slug].png.ts)

**Three** routes run as serverless functions: `src/pages/api/*` (two) and [src/pages/404.astro](src/pages/404.astro). 404 is deliberately *not* prerendered — it reads `Astro.url.pathname` at request time to feed the jaccard slug matcher, so it can't be static. Every 404 costs a function invocation.

Treat new pages as prerendered unless they truly need request-time data — otherwise the static fallback for `[slug]` won't include them and you'll burn function invocations on every request.

## URLs and trailing slash

`astro.config.mjs` sets **`trailingSlash: 'always'`**. This is load-bearing for SEO. Without it Astro defaults to `'ignore'`, the Vercel adapter emits no normalization routes, and `/about` and `/about/` *both* return 200 while the canonical names only the slash form — Google then files every no-slash URL under *"Alternate page with proper canonical tag"* and refuses to index it.

**Every internal link must end with a slash** — `/about/`, `/tags/design/`, `/posts/`, `/slug/`, `/slug/#anchor` — in `.astro` components and in `.md`/`.mdx` post bodies alike. The only exceptions are the root `/` and paths with a file extension (`/rss.xml`, `/favicon.svg`).

Sweep for regressions:

```bash
grep -rEn 'href=\{?["`]/[^"`>]*[^/"`>]["`]' src --include='*.astro' | grep -vE '\.(xml|svg|png|jpg|css|js)'
find src/content/posts \( -name 'index.md' -o -name 'index.mdx' \) -print0 | xargs -0 grep -Eho '\]\(/[a-z0-9][a-z0-9-]*[)#]'
```

At build time the adapter writes three routes into `.vercel/output/config.json` **before** `{handle: filesystem}`:

| Route | Effect |
|---|---|
| `^/\.well-known(?:/.*)?$` | passthrough |
| `^/((?:[^/]+/)*[^/\.]+)$` → 308 `/$1/` | adds the slash: `/about` → `/about/` |
| `^/((?:[^/]+/)*[^/]+\.\w+)/$` → 308 `/$1` | strips it from files: `/rss.xml/` → `/rss.xml` |

The API routes also tighten to `^/api/views/$` — the slash is no longer optional, so `fetch()` calls use `/api/views/` to avoid a redirect hop on every page load.

**`astro dev` does not redirect.** `node_modules/astro/dist/vite-plugin-astro-server/trailing-slash.js` *rejects* a mismatch with a 404 rendering Astro's own "trailingSlash is set to `always` — did you mean `/about/`?" diagnostic, not [404.astro](src/pages/404.astro). There is no setting to change this. It's a feature: a bad link fails loudly in dev instead of hiding behind a redirect. Production redirects normally.

## Content collection

- Posts live at `src/content/posts/<slug>/index.mdx`. **The directory name is the slug** (`post.id`) — it is reused everywhere: URLs, Redis keys (`views:<slug>`), 404 jaccard matching, OG metadata. Renaming the directory breaks the view counter.
- Schema: [src/content.config.ts](src/content.config.ts)
  - `thumbnail` / `cover` / `ogImage` use Astro's `image()` helper → must be **relative paths to files co-located in the post directory**. External URLs and `public/` paths are rejected.
  - `draft: true` is hidden in production but **visible under `astro dev`**, so drafts can be previewed on localhost. The rule lives in exactly one place — `isVisible` in [src/lib/posts.ts](src/lib/posts.ts), which is `import.meta.env.DEV || !data.draft`. Vite folds that flag to `false` in every `astro build` (Vercel production *and* preview deploys included), so a draft can't leak into a static path, the RSS feed, or a sidebar count.
  - **Never call `getCollection("posts", …)` directly.** Any page, component, or endpoint that lists posts uses `getVisiblePosts()` from [src/lib/posts.ts](src/lib/posts.ts) — that is what keeps the draft rule in one place instead of copied across nine files, which is what it used to be.
  - A draft opened in dev still POSTs to `/api/views/` against the **production** Upstash instance, so `views:<slug>` starts above zero when the post goes live. Known and accepted; see the view-counter section.
- MDX uses Shiki `github-dark` for syntax highlighting ([astro.config.mjs:66](astro.config.mjs#L66)).

## MDX content features

The post body is `.mdx`, so the full MDX feature set is available. The pieces actually wired up in this project:

### Mermaid diagrams

`astro-mermaid` is registered first in `integrations` ([astro.config.mjs:55](astro.config.mjs#L55)). Any ```` ```mermaid ```` code block is rendered to SVG at runtime, client-side.

```mdx
```mermaid
flowchart LR
    A --> B
```
```

- `theme: 'default'` + `autoTheme: true` — the integration watches `data-theme` on `<html>` and re-renders the diagram on theme toggle.
- Supported: `flowchart`, `sequenceDiagram`, `stateDiagram-v2`, `erDiagram`, `C4Context`, and the rest of Mermaid's core types.
- **`C4Container` and `C4Component` are experimental in Mermaid** and will sometimes fail to render. For L2/L3 diagrams, fall back to a plain `flowchart` with a `subgraph` boundary — ep-05 does this.
- To show Mermaid syntax *without* rendering it (a reference card, a source-code accordion), use the `text` language tag, not `mermaid`.

### `<details>`/`<summary>` accordion

Plain HTML works inside MDX. The project styles `<details>` *only inside `.markdown-body`* ([global.scss:609](src/styles/global.scss#L609)) — bordered card with a custom `▸` marker that rotates on open, dark-mode aware via `_variables.scss` CSS variables. Use it for collapsible content like a diagram's source code:

```mdx
<details>
<summary>Mermaid source code</summary>

```text
flowchart LR
    A --> B
```

</details>
```

Blank lines around the inner fenced block are required so the markdown parser sees them.

### Heading anchors

- `.md` files support `## Heading {#custom-id}` via the [`remarkHeadingIds`](astro.config.mjs#L12) plugin. **`.mdx` files do NOT** — MDX's JSX parser eats `{...}` as an expression and fails before any remark plugin runs.
- Astro auto-generates a slug from heading text on every page, including `.mdx`. Korean works: `### 시스템 다이어그램` → `#시스템-다이어그램`. Link in-page anchors with `[label](#섹션-제목)`.

### React component hydration

`import` a component at the top of the MDX file and render it with an Astro hydration directive — `client:load`, `client:visible`, `client:idle`. Currently used only by [CodePlayground](src/components/interactive/CodePlayground.tsx) in the `astro-vercel-implementation` post — see *Interactive components* below for the security caveat.

### Image alt convention

- The first `cover` / `thumbnail` image at the top of a post is decorative: write `![]()` with empty alt.
- Diagrams, charts, and any image that carries information get **rich descriptive alt** (full sentence summary of what the diagram shows). See memory `feedback_cover_alt`.

### Code highlighting

Shiki `github-dark` is the only theme ([astro.config.mjs:66](astro.config.mjs#L66)). Use a language tag (`python`, `typescript`, `yaml`, `text`, etc.). `mermaid` is special — it goes to the diagram renderer, not Shiki.

### External links

The [`rehypeExternalLinks`](astro.config.mjs#L33) plugin adds `target="_blank" rel="noopener"` to every body link whose `href` is `http(s)://` on a host other than `pielog.me` — Markdown links, autolinks (`<https://…>`), and links inside footnotes alike. Internal paths, `#anchors`, footnote refs/backrefs, `mailto:`, and absolute `https://pielog.me/…` links are left alone. `.mdx` gets it too because `mdx()` inherits the `markdown` config (`extendMarkdownConfig` defaults to `true`). Nothing to write in the post — a plain `[label](https://…)` is enough.

- **`rel` is `noopener` only, on purpose — don't add `nofollow` or `noreferrer`.** These are editorial citations, so they stay ordinary followed links (best for SEO); `noreferrer` would hide the referral from the linked site and has no SEO upside.
- **Write external links as Markdown, not `<a href>`.** A raw `<a>` in `.mdx` is a JSX node (`mdxJsxTextElement`), not a hast `element`, so the plugin skips it — no new tab, no icon.
- **The ↗ icon is CSS only** — `.markdown-body a[target="_blank"]::after` in [global.scss:703](src/styles/global.scss#L703). It is a `mask` filled with `currentColor`, so it follows the link color in both themes. A second `content: "" / "(새 탭에서 열림)"` gives screen readers alt text; browsers that don't know that syntax drop the line and keep the plain `content: ""` above it.

## OG images

`ogImagePath()` in [src/lib/posts.ts](src/lib/posts.ts) picks each post's `og:image`. Pages that pass nothing fall back to [public/og-default.png](public/og-default.png) through the `BaseHead` default.

| Post | `og:image` |
|---|---|
| `ogImage` set | that image (`ogImage.src`); no PNG is generated |
| SVG `thumbnail` | `/og/<slug>.png`, generated at build time |
| Raster `thumbnail` | the image itself (`thumbnail.src`) |
| No `thumbnail` | `/og-default.png` |

[src/pages/og/[slug].png.ts](src/pages/og/[slug].png.ts) renders the PNGs from `cover.svg` through [src/lib/coverPng.ts](src/lib/coverPng.ts).

- **An SVG cover must be named `cover.svg`.** Another name fails the build.
- **Standalone covers embed a WebP layer, which resvg skips without an error.** Those posts must set `ogImage: ./cover.jpg`. `renderCoverPng` fails the build if it meets a WebP cover, because the alternative is an OG image with the subject missing.
- **PNGs always use the cover's light values.** `flattenCoverSvg` removes the dark `@media` block, then rewrites what resvg can't read: `var()` becomes its value and the `font: 900 240px …` shorthand becomes separate properties. A `var()` or `font:` form it can't rewrite fails the build on purpose, because the alternative is a wrong color or tiny text with no error.
- **Fonts come only from [src/assets/og-fonts/](src/assets/og-fonts/).** System fonts are disabled so macOS and Vercel's Linux build produce the same image. The files are read at build time and never ship to clients. A cover character missing from both fonts renders as nothing or a box.
- `astro dev` applies `trailingSlash: 'always'` to this dynamic route, so preview one at `/og/<slug>.png/`. The production file is `/og/<slug>.png`.

## Layout hierarchy

```
BaseLayout
└── ThreeColumnLayout (sidebar / main / aside / footer)
PostLayout → wraps BaseLayout, injects post-specific behavior
```

- [BaseLayout](src/layouts/BaseLayout.astro) — owns `<head>` and the 3-column shell only. Takes `pageType` (home/post/about/search) and `sidebarOpacity` to control the initial sidebar dim.
- [ThreeColumnLayout](src/layouts/ThreeColumnLayout.astro) — sticky 3-column on desktop, fixed slide-in panels on mobile. **Single global toggle = `body.panel-active`**, cleared only when both panels are closed. It unifies three input sources: hover-reveal (desktop), explicit toggle buttons, and a 50px-threshold horizontal swipe (mobile). Swipe is suppressed if the touch target has a horizontally-scrollable ancestor (`hasHorizontalScrollableAncestor`) — this prevents code-block left/right drags from yanking the panel.

  A swipe that *opens* a panel additionally has to happen at the horizontal edge of the document. `horizontalPanRoom()` measures how much room is left to pan left/right — from `visualViewport.pageLeft`/`width` when available, else `scrollX`/`clientWidth`, against `documentElement.scrollWidth` — and `atPanEdge()` requires that room to be ≤ `EDGE_TOLERANCE` (2px) at **both** `touchstart` and `touchend`. So pinch-zoomed panning no longer opens panels: you pan to the edge, lift, and swipe again. Pinch-zoom panning is *not* a document scroll — it only shows up as a visual-viewport offset, which is why `hasHorizontalScrollableAncestor` never caught it. Swipes that *close* an open panel skip the gate, so a panel is always dismissable while zoomed. Unzoomed with no document-level horizontal scroll, both rooms are 0 and the gate is a no-op — the plain swipe behaves as before.
- [PostLayout](src/layouts/PostLayout.astro) responsibilities on top of BaseLayout:
  1. Wraps `<article>` in `data-pagefind-ignore="all"` and emits a separate hidden `data-pagefind-body` block carrying title/description/summary/thumbnail/date/tags filters and a precomputed Korean `searchIndex`.
  2. Inline `<script>` reads `data-theme` and loads `github-markdown-light.css` or `-dark.css` from a CDN as `#markdown-theme-css`.
  3. Builds `slug = location.pathname.replace(/^\/|\/$/g, "")` and POSTs to `/api/views` to bump the counter.
- [BaseHead](src/components/BaseHead.astro) inline `<script>` sets `data-theme` from `localStorage.theme` or `prefers-color-scheme` **before first paint** to prevent FOUC.

## Search (Pagefind + Korean particles)

The blog is Korean, so search is normalized at two stages:

1. **Index time** — [src/lib/koreanSearch.ts](src/lib/koreanSearch.ts) `stripMarkdown` strips code fences, links, and markdown syntax from the body, then `buildSearchIndex` emits each word as **both raw and particle-stripped** variants. The particle regex is `(?:에서|에게|부터|까지|으로|이라|라고|이나|든지|조차|마저|처럼|만큼|에게서|로부터|은|는|이|가|을|를|의|에|로|와|과|도|만|나|께)$` — anchored to word end. The result is dropped into PostLayout's `data-pagefind-body`.
2. **Query time** — [src/components/Search.astro](src/components/Search.astro)'s inline `<script>` normalizes user input with the **same** `PARTICLES` regex before calling `pagefind.search(normalized)`. This regex is **manually duplicated** between `koreanSearch.ts` and `Search.astro` — change one without the other and indexing/querying drift apart, breaking search. Always update both together.

Other behavior:
- ThreeColumnLayout marks every non-post page with `data-pagefind-ignore="all"`, so **only post pages are indexed** (sidebar, TOC, cards, etc. are excluded).
- `data-pagefind-meta` carries thumbnail/summary/description through to result cards, which `Search.astro` renders with the same markup as `PostCard`.
- `Search.astro` has two variants: `sidebar` submits to `/search?q=...`, `page` runs in-place and syncs the URL via `history.replaceState`.
- The Pagefind module is lazy-imported (`/pagefind/pagefind.js`) to keep initial load light. Page variant prefetches it on input focus.

## Views / visitors (Upstash Redis)

[src/lib/redis.ts](src/lib/redis.ts) is a singleton client. Requires `KV_REST_API_URL` / `KV_REST_API_TOKEN` — missing env passes the build but throws when the API route is hit.

[src/pages/api/views.ts](src/pages/api/views.ts) uses two counter strategies:

| Key | Structure | Meaning |
|---|---|---|
| `views:<slug>` | `INCR` | bumps per page load — counts loads, not unique visitors |
| `visitors:daily:<YYYY-MM-DD>` | HyperLogLog (`PFADD`/`PFCOUNT`) | daily visitors |
| `visitors:total` | HyperLogLog | total visitors |

The HLL member is `slug + ':' + Date.now()` — **every load registers as unique**. This is intentional: PFADD is being used as a counter, not as IP/session dedupe. Don't "fix" the lack of deduplication — confirm with the user before changing.

[src/pages/api/top-reads.ts](src/pages/api/top-reads.ts) `MGET`s every post's `views:` key per request and sorts in memory for top 5. Fine at the current ~30 posts; consider a sorted set if the catalog grows.

[AsideHomepage.astro](src/components/AsideHomepage.astro) fetches `/api/views` and `/api/top-reads` on mount to populate VISITORS / TOP READS.

## Sidebar / aside

- [Sidebar.astro](src/components/Sidebar.astro) — the category list is **a hardcoded set of tags** (`design`/`develop`/`frontend`/`backend`/`infra`/`devops`/`ai`/`series`). Adding a new top-level category requires editing this file directly. Counts are computed at build time via `getCollection`.
- [AsideHomepage.astro](src/components/AsideHomepage.astro) — the tag cloud maps `(count - min) / (max - min)` ratio onto 5 tiers (`tag-tier-1`..`tag-tier-5`) for graduated font sizes.
- [MobileHeader.astro](src/components/MobileHeader.astro) buttons hook into the same sidebar/aside toggles.
- Dark-mode emblem swap is done with a `[data-theme="dark"]` selector loading `manapie-emblem-small-dark.svg` (end of `global.scss`).

## TOC

[TableOfContents.astro](src/components/TableOfContents.astro) takes only depth 2–4 from `Astro.props.headings` and builds a tree by simple accumulation: depth-3 is pushed to the last depth-2's children, depth-4 to the last depth-3 of the last depth-2. **A non-sequential structure (e.g. an H3 with no preceding H2) drops headings.** The `footnote-label` heading — the sr-only `<h2>Footnotes</h2>` that remark-gfm inserts above a post's footnotes — is filtered out by slug so it never shows up in the TOC.

Scroll handler:
- The deepest heading whose `offsetTop - 100` is above `scrollY` becomes active
- An arrow indicator slides smoothly to the active item
- If the active link falls outside the visible region of `.aside-panel`, the panel auto-scrolls (50px margin)

## Comments (Giscus)

[Giscus.astro](src/components/Giscus.astro) hardcodes the `MANAPIE/pielog` repo ID and category ID — forking the repo means re-issuing both. Theme sync: [ThemeToggle.astro](src/components/ThemeToggle.astro) `postMessage`s `setConfig` to the iframe.

## 404 — jaccard slug matching

[src/lib/similarSlugs.ts](src/lib/similarSlugs.ts):
- Tokenizes the requested path and each `post.id` on `[-_/]+`, scores with Jaccard
- Sorts by score desc, then date desc, takes the top N
- If matches < N, fills with a Fisher-Yates shuffle of the rest

So a 404 on `/screen-spec-ep-09` naturally suggests other `screen-spec-ep-*` posts via shared tokens.

## Styles

- SCSS, with [src/styles/_variables.scss](src/styles/_variables.scss) as the single source. Every color is a CSS custom property aliased to a SCSS variable — that's why dark-mode toggling needs no SCSS rebuild.
- Component SCSS uses `@use "../styles/_variables.scss" as *;`.
- Markdown body styling is `github-markdown-css` loaded from CDN at runtime; theme toggle just swaps the `href` of `#markdown-theme-css`.
- Font: Pretendard (CDN).
- Breakpoints: 1440 (full) → 1340 (mid) → 900 (narrow) → 600 (mobile).

## Interactive components

[src/components/interactive/CodePlayground.tsx](src/components/interactive/CodePlayground.tsx) executes user code via `new Function('console', code)` with a mock `console`. It's a sandbox in name only — **the code still runs in page context** with full DOM/window access. Used inside MDX with hydration directives (`client:visible`, etc.) — see *MDX content features* above for the import pattern.

## Proof drawer (dev only)

[src/components/dev/ProofDrawer.astro](src/components/dev/ProofDrawer.astro) is a proofreading aid that [PostLayout](src/layouts/PostLayout.astro) renders **only when `import.meta.env.DEV` is true** — `astro dev` shows it, `astro build` / `astro preview` ship nothing (no markup, script, or style). Select text inside `.post-content` → a floating "코멘트" button appears → the note lands in the drawer (bottom-right card on desktop, bottom sheet under 600px).

- **Storage**: `localStorage["pielog:proof:v1"]` = `{ [slug]: ProofComment[] }`. Each comment expires **7 days after creation**; pruning happens in `loadStore()` ([src/lib/proofComments.ts](src/lib/proofComments.ts)) and is written back immediately so other tabs don't resurrect expired items.
- **Slug** is derived from `location.pathname` exactly like the views counter — renaming a post directory orphans its notes.
- **Copy**: "전체 복사" (this post) and "모든 글 복사" (every post, inside the "다른 글" section) put a Markdown block (slug, `src/content/posts/<slug>/` path, numbered `[heading]` → `> quote` → `→ note` entries) on the clipboard for pasting into an AI session. If `navigator.clipboard` is unavailable (non-HTTPS LAN access), a `<dialog>` with the text pre-selected opens instead.
- **Selection capture** caches the last non-empty selection and clears it only after a short grace period once the selection collapses — on iOS the selection collapses before `click` fires. While a selection is alive the FAB turns into "선택 영역에 코멘트" and the panel's "＋ 코멘트" becomes "＋ 선택 영역에 코멘트"; both open the composer with the cached quote. The composer is a standalone fixed card (bottom-right / bottom sheet) holding only the textarea and buttons, and **closes the drawer when it opens** so the body stays readable. The quoted range is not shown in the card — it is marked in the body via the CSS Custom Highlight API (`CSS.highlights`, name `proof-quote`, color `--proof-mark` on `:root`); browsers without it get the quote's first 40 chars in the placeholder instead. Opening the composer while it is already open retargets the quote and keeps the typed text. Cancel/Esc asks for confirmation when the textarea is non-empty; saving closes the card and shows a toast. The floating button next to the selection is shown only on `(hover: hover) and (pointer: fine)` devices, because on touch devices the system selection callout covers it. "＋ 코멘트" without a cached selection creates a quote-less whole-post comment. The nearest `h2–h4` heading is still stored and emitted in the copy text as `[## …]`, but not shown in the UI.
- [ThreeColumnLayout](src/layouts/ThreeColumnLayout.astro) ignores a touch that ends with a live text selection (and a `pointerenter` with a mouse button held) so dragging selection handles doesn't open the side panels. This is production behavior, not dev-only.
- The drawer stops `touchstart`/`touchend` propagation so ThreeColumnLayout's swipe detection ignores it, and sets `pointer-events: auto` on its children because `body.panel-active .main-content` is otherwise inert.
- **Why `is:inline`**: Astro collects processed `<script>`/`<style>` by *import graph*, not by render (`plugin-analyzer.js` adds every `?astro&type=script` it sees; CSS attaches to pages via `walkParentInfos`, which follows dynamic importers too). A processed variant would ship an orphan JS chunk and dead `.proof-*` CSS in production even though the component never renders. So the drawer's script is an inline `<script type="module">` that imports `/src/lib/proofComments.ts` straight from the dev server, and its CSS is `<style is:inline>` using the `--color-*` custom properties directly — neither enters the build graph.
- **Mobile keyboard / scroll**: iOS doesn't shrink the layout viewport for the keyboard, so the composer's `bottom` adds `--proof-keyboard-inset`, computed from `visualViewport` on every resize/scroll. Opening/closing the composer schedules one smooth scroll that brings the marked range into the visible area (minus the card): immediately on fine-pointer devices, and on touch devices only after `visualViewport` has stopped resizing for 250ms (700ms fallback if no resize arrives) — i.e. after the keyboard finished animating, because iOS scrolls the page itself while the keyboard opens and never scrolls back. On touch devices the card is rendered transparent (`is-preparing`) while this happens — the textarea is focused so the keyboard rises, and the card fades in only after the viewport settled and the scroll adjustment finished — so the keyboard-tracking movement of its `bottom` (which also transitions) is never visible. Textarea focus/blur change nothing: the card and the mark stay until the card is closed, and closing also collapses the native selection. Show/hide animations keep the `hidden` toggle and rely on `@starting-style` + `transition-behavior: allow-discrete`; older browsers just switch instantly.
- `proofComments.ts` has no DOM dependency; sanity-check it with `node --experimental-strip-types` if you change the storage shape or copy format.

## Environment variables

| Var | Purpose |
|---|---|
| `KV_REST_API_URL` | Upstash Redis REST URL |
| `KV_REST_API_TOKEN` | Upstash Redis REST token |

`.env` is gitignored. Vercel injects production values via dashboard env. **API routes are not prerendered**, so missing env is silently OK at build time and only throws on first request.

## Adding a post

```mdx
---
title: "Post title"
description: "One-line meta/OG"
summary: "Optional summary shown on PostCard"
date: 2026-04-20
tags: ["tag1", "tag2"]
thumbnail: ./cover.svg
draft: false
---
```

- Directory: `src/content/posts/<slug>/index.mdx`
- Standalone posts also need `ogImage: ./cover.jpg` above `draft`. The `pielog-cover` skill makes both files and writes both lines
- Pick the directory name carefully — it is the permanent URL, the Redis key, and the search meta
- Adding a new tag (e.g. `mobile`) does **not** auto-surface it in the sidebar — edit `Sidebar.astro` to add the link. Write the new `href` **with a trailing slash** (see "URLs and trailing slash")
- Cross-links to other posts in the body must be `[label](/other-slug/)` or `[label](/other-slug/#anchor)` — **with the trailing slash**. A no-slash link 404s in `astro dev` and costs a 308 hop in production
