# Newtree Transitions Resources — multi-market site

Static [Astro](https://astro.build) site for **Newtree Transitions Resources**, a
division of Newtree Capital Resources LLC: discreet, off-market luxury
transitions with a full-service move, one page per market. Published on
Cloudflare at `transitions.newtreecap.com`.

Built from the same code and stylesheet as the Newtree Investor Resources and
Senior Transition Services sites.

## How the site is put together

```
src/
├── config/
│   ├── site.ts            name, phone, email, preview mode, forms, footer small print
│   └── markets.json       the list of markets, and which are live
└── content/
    ├── pages/             one page per file: index.md (home) and privacy.md
    ├── markets/           one page per market: napa.md, ...
    │   └── _template.md   the cookie cutter for new markets
    └── shared/            sections written once and used on every page
```

| Address | File |
| --- | --- |
| `/` | `src/content/pages/index.md` |
| `/privacy` | `src/content/pages/privacy.md` |
| `/<market>` (e.g. `/napa`) | `src/content/markets/<market>.md`, for each live market |

### Shared sections

`<!-- INCLUDE: name -->` in any page is replaced with
`src/content/shared/<name>.md`. Change a shared section once and every market
page changes with it:

| Section | File |
| --- | --- |
| Private sale vs. listing table | `private-vs-listing.md` |
| Four pillars of seller control | `four-pillars.md` |
| Full-service, painless transition | `full-service-transition.md` |
| Conversation-first process | `how-it-works.md` |
| Who you will work with | `about-harold.md` |
| Request form | `request.md` |
| Important information | `important-information.md` |

Two more markers:

- `<!-- MARKETS -->` (home page) becomes one card per live market.
- `{{MARKET}}` in a market page (and its title and description) becomes the
  market's name from `markets.json`.

## Adding a market (the cookie cutter)

```sh
npm run new-market -- tahoe "Lake Tahoe" "Northern California"
```

1. That copies `_template.md` to `src/content/markets/tahoe.md` and adds Lake
   Tahoe to `src/config/markets.json` with `"live": false`.
2. Fill in every `[PLACEHOLDER]` in `tahoe.md`: headline, who you help there,
   and the areas served.
3. Set `"live": true` for it in `markets.json`. It then appears at `/tahoe`, in
   the menu, and as a card on the home page.

A market that is not live is not built, not listed, and not checked for
placeholders, so you can work on it in the open without publishing it.

## Placeholders and preview mode

Anything like `[MARKET AREAS]` or `[Mailing address]`, or a `[CONFIRM: ...]`
note, **stops `npm run build`** and lists where it is, so unfinished details
can't go live. Only the home page, privacy page, shared sections, live markets
and settings are checked.

`previewMode` at the top of `src/config/site.ts`: while it is `true`, the build
skips the placeholder check, every page shows a "Preview" banner, and pages
carry `noindex`. Set it to `false` to launch.

## Page format

- Front matter with `title` and `description`.
- A line with `---` starts a new section. The first section (with the `#`
  headline) becomes the page header; a paragraph that is only links becomes its
  buttons.
- `##` is a section heading. `###` headings turn the text under them into
  cards.
- A section whose heading is "Important information" is styled as small print.
- A leading `<!-- notes -->` comment is ignored.

## Forms (Zoho)

`<!-- FORM: zoho-transitions-form -->` (in `shared/request.md`) marks the form.
Paste the Zoho **iframe** embed URL into `zohoForms` in `src/config/site.ts`.
Until then the page shows the phone number and email instead.

## Develop

```sh
npm install
npm run dev            # http://localhost:4321
npm run build          # placeholder check, then build to dist/
npm run build:preview  # build even with placeholders
```

## Deploy on Cloudflare

Workers & Pages → Create → Connect to Git → this repository. Settings:

- **Root directory:** `/`
- **Build command:** `npm run build`
- **Deploy command:** `npx wrangler deploy` (default)
- **Production branch:** `main`

`wrangler.toml` uploads `./dist` as static assets. Its `name` must match the
Worker name in the dashboard (`newtree-transitions-resources`).

Custom domain: `transitions.newtreecap.com`, under the Worker's **Settings →
Domains & Routes**. That address currently points to the Senior Transition
Services site, which is moving to `senior.newtreecap.com`; switch it over only
after the senior site is live at its new address.

`public/_redirects` sends the senior site's old addresses here (`/about`,
`/downsizing`, `/for-professionals`, `/placement`, `/real-estate`) to the same
pages on `senior.newtreecap.com`, so old links and bookmarks keep working.
Those names can't be used for markets; `npm run new-market` refuses them. Keep `url` in
`src/config/site.ts` and `site` in `astro.config.mjs` in sync with the domain.
