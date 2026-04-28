# Claude Code Prompt — SDMC Payload CMS Build

> **Your actual paths**
> - Payload app (already created): `/Users/shashwat/Downloads/sdmc`
> - Source website to duplicate: `/Users/shashwat/Downloads/SDMC Default`
>
> All work happens inside `/Users/shashwat/Downloads/sdmc`.
> The source site at `/Users/shashwat/Downloads/SDMC Default` is **read-only reference — never modify it**.

---

## GOAL

Wire up the already-scaffolded **Payload CMS v3 + Next.js** app at `/Users/shashwat/Downloads/sdmc` so that its public-facing front-end is a **pixel-for-pixel duplicate** of the static site at `/Users/shashwat/Downloads/SDMC Default`. All content (projects, blog posts, newsletter subscribers, site settings) must be managed through the Payload admin panel.

---

## STEP 0 — RECONNAISSANCE (do this first, before writing any code)

```bash
# 1. Inspect what Payload has already scaffolded
ls /Users/shashwat/Downloads/sdmc
cat /Users/shashwat/Downloads/sdmc/package.json

# 2. Inspect the source website
ls "/Users/shashwat/Downloads/SDMC Default"
# Look for: index.html, any .jsx/.tsx components, CSS files, SiteData file, colors/type CSS
find "/Users/shashwat/Downloads/SDMC Default" -type f | sort
```

Read every HTML, CSS, and JSX/TSX file in `/Users/shashwat/Downloads/SDMC Default` before writing a single line of code. Map:
- Which CSS files exist (especially a colors/typography file)
- What the `SiteData` file exports (projects, posts, team, etc.)
- What components exist and which pages they cover
- What fonts are used (Google Fonts link in `<head>`)
- What animations/keyframes must be preserved

---

## STEP 1 — CSS & FONTS

1. Copy all CSS from `/Users/shashwat/Downloads/SDMC Default` into the Payload app:
   - If a `colors_and_type.css` (or similar) exists at the root of the source, copy it to `/Users/shashwat/Downloads/sdmc/src/app/colors_and_type.css`.
   - Extract every `<style>` block from `index.html` into `/Users/shashwat/Downloads/sdmc/src/app/globals.css`.
   - Import both files in `/Users/shashwat/Downloads/sdmc/src/app/layout.tsx`.
2. Add the Google Fonts `<link>` (e.g. Instrument Serif) to the root `<head>` via the Next.js root layout.
3. **Do not alter any CSS variable names, class names, keyframe names, or values.**

---

## STEP 2 — PAYLOAD COLLECTIONS

Create these files inside `/Users/shashwat/Downloads/sdmc/src/collections/`:

### `Projects.ts`
Fields: `slug` (text, unique), `title`, `place`, `year`, `tag` (select: structural | mep | sap), `disciplines` (array of text), `meta` (text), `summary` (textarea), `stats` (array of {label, value}), `coverImage` (upload → Media).

### `Posts.ts`
Fields: `slug` (text, unique), `title`, `cat` (select: Regs | MEP | Structural | SAP), `date`, `readTime` (text), `excerpt` (textarea), `content` (richText Lexical), `coverImage` (upload → Media).

### `Newsletter.ts`
Fields: `email` (email, unique), `subscribedAt` (date, auto), `status` (select: active | unsubscribed, default active).
Access: public create, admin-only read/update/delete.

### `Media.ts`
Standard Payload media collection. Image sizes: `card` 600×400, `hero` 1600×900.

### `SiteSettings.ts` (Global)
Use `payload.globals`. Fields:
`heroHeadline`, `heroSubline`, `heroCTAPrimary`, `heroCTASecondary`,
`team` (array {name, role, bio}),
`accreditations` (array of text),
`partners` (array {category, items: [text]}),
`testimonials` (array {quote, name, role}),
`careersEmail`, `officeAddress`, `contactEmail`, `contactPhone`,
`companiesHouseNumber`, `socialLinkedIn`.

Register all collections and the global in `payload.config.ts`.

---

## STEP 3 — GENERATE TYPES

```bash
cd /Users/shashwat/Downloads/sdmc
npx payload generate:types
```

---

## STEP 4 — PORT COMPONENTS

For each JSX/TSX component found in `/Users/shashwat/Downloads/SDMC Default`:

1. Create a matching `.tsx` file in `/Users/shashwat/Downloads/sdmc/src/components/`.
2. **Keep all JSX structure, className strings, and inline styles identical.**
3. Only change:
   - Remove hardcoded `SITE` constant references → replace with typed props passed from the server component.
   - Add TypeScript types derived from the generated Payload types.
4. Components to create at minimum:
   - `SiteHeader.tsx`, `Footer.tsx`
   - `HomePage.tsx`, `ProjectsPage.tsx`, `SingleProjectPage.tsx`
   - `BlogListPage.tsx`, `SinglePostPage.tsx`
   - `AboutPage.tsx`, `ServicesPage.tsx`, `ContactPage.tsx`
   - `PartnersPage.tsx`, `CareersPage.tsx`
   - `Primitives.tsx` (any shared UI primitives)

---

## STEP 5 — APP ROUTER STRUCTURE

Create this route structure inside `/Users/shashwat/Downloads/sdmc/src/app/`:

```
/(frontend)
  layout.tsx          ← imports globals.css, renders SiteHeader + Footer around {children}
  page.tsx            ← homepage /
  /projects
    page.tsx          ← /projects listing
    /[slug]
      page.tsx        ← /projects/[slug]
  /blog
    page.tsx          ← /blog listing
    /[slug]
      page.tsx        ← /blog/[slug]
  /about/page.tsx
  /services/page.tsx
  /contact/page.tsx
  /partners/page.tsx
  /careers/page.tsx
```

Each `page.tsx` is a **Next.js Server Component** that:
1. Calls `getPayload()` to fetch from the relevant collection (use `cache: 'no-store'` for dev).
2. Passes typed data as props to the matching client component.

Data per route:
| Route | Data needed |
|---|---|
| `/` | SiteSettings + last 3 Projects + last 3 Posts |
| `/projects` | All Projects |
| `/projects/[slug]` | Single Project by slug |
| `/blog` | All Posts |
| `/blog/[slug]` | Single Post by slug |
| `/about` | SiteSettings (team, accreditations) |
| `/services` | SiteSettings |
| `/contact` | SiteSettings (address, email, phone) |
| `/partners` | SiteSettings (partners, testimonials) |
| `/careers` | SiteSettings (careersEmail) |

Also create `/Users/shashwat/Downloads/sdmc/src/lib/payload.ts` with a `getPayloadClient()` helper and `src/lib/queries.ts` with typed fetch helpers per collection.

---

## STEP 6 — NEWSLETTER SERVER ACTION

Create `/Users/shashwat/Downloads/sdmc/src/app/actions/subscribe.ts`:

```ts
'use server'
// 1. Validate email with zod
// 2. payload.create({ collection: 'newsletter', data: { email } })
// 3. Return { success: true } or { error: '...' }
```

Wire the email input on `/contact` to this action with inline success/error feedback (no page reload).

---

## STEP 7 — ADMIN CUSTOMISATION

In `payload.config.ts`:
- `admin.meta.title` → `"SDMC Admin"`
- `admin.meta.favicon` → a simple amber square SVG (create inline as a data URI)
- Group sidebar: **Content** (Projects, Posts) | **Audience** (Newsletter) | **Settings** (SiteSettings, Media)
- `serverURL` from `process.env.NEXT_PUBLIC_SERVER_URL`

---

## STEP 8 — ENVIRONMENT FILE

Create `/Users/shashwat/Downloads/sdmc/.env` (and `.env.example`):

```
MONGODB_URI=mongodb://localhost:27017/sdmc
PAYLOAD_SECRET=change-me-to-a-long-random-string
NEXT_PUBLIC_SERVER_URL=http://localhost:3000
```

If a `.env` already exists, check it and only add missing variables.

---

## STEP 9 — SEED SCRIPT

Create `/Users/shashwat/Downloads/sdmc/src/seed.ts`:

1. Connects to Payload.
2. Clears existing Projects, Posts, SiteSettings.
3. Reads all project/post/site data from the `SiteData` file found in `/Users/shashwat/Downloads/SDMC Default` (import or copy-parse it).
4. Creates all projects, posts, and the SiteSettings global.
5. Logs success/failure per item.

Add to `package.json` scripts:
```json
"seed": "tsx src/seed.ts",
"generate:types": "payload generate:types"
```

Run the seed:
```bash
cd /Users/shashwat/Downloads/sdmc
npm run seed
```

---

## STEP 10 — SMOKE TEST

```bash
cd /Users/shashwat/Downloads/sdmc
npm run dev
```

Verify:
- [ ] `localhost:3000/` renders homepage, visually identical to the source `index.html`
- [ ] All animations (rise, reveal, marquee, amber-rule, blink caret) work
- [ ] `/projects` and `/projects/[slug]` show live Payload data
- [ ] `/blog` and `/blog/[slug]` show live Payload data; rich text renders
- [ ] Subscribing an email on `/contact` creates a Newsletter record visible in admin
- [ ] `localhost:3000/admin` shows SDMC branding and all seeded data
- [ ] Editing a project in admin + refreshing public site shows the change
- [ ] `npx tsc --noEmit` passes with no errors
- [ ] `/Users/shashwat/Downloads/SDMC Default` files are untouched

---

## IMPORTANT RULES

1. **Never modify** anything in `/Users/shashwat/Downloads/SDMC Default`.
2. **Always read the source files first** before writing any code — use `cat` / `ls` / `find` freely.
3. If the source site uses different field names than listed above, adapt the collection fields to match the actual data shape in `SiteData`.
4. If Payload is already partially configured in `/Users/shashwat/Downloads/sdmc`, read what exists before overwriting — extend, don't replace.
5. Use `--no-store` fetch cache during development so admin edits reflect immediately.
6. Install any missing dependencies with `npm install` inside `/Users/shashwat/Downloads/sdmc`.
