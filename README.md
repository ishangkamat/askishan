# askishan.com

Ishan's public-facing journal, in three sections: **Work** (tech, AI, marketing), **Curiosities** (politics, finance, poker, chess, soccer, cosmology...) and **Creative** (short fiction, flash fiction, poetry). Built with [Astro](https://astro.build) and served as a static site on Cloudflare Workers.

## Writing a post

1. Copy a template in `src/content/posts/`:
   - `_template-article.md` for essays, op-eds and notes
   - `_template-story.md` for short stories
   - `_template-poem.md` for poems (line breaks are kept as written)
2. Name the file after the URL you want. `my-take.md` with `section: work` lives at `/work/my-take/`.
3. Fill in the front matter:
   - `title`, `description` (one-sentence dek; optional for poems, which show their first line instead)
   - `date` (YYYY-MM-DD), optional `updated`
   - `section`: `work`, `curiosities` or `creative` (exactly one)
   - `tags`: topics, e.g. `[cosmology, soccer]`
   - `kind`: `essay`, `op-ed`, `note`, `story` or `poem`. Stories and poems get their own quieter layouts.
   - `featured: true` pins the piece to the home page's Featured slot (newest featured wins; otherwise the newest post).
   - `note` (optional, stories and poems): a handwritten aside shown under the piece.
   - `soon: true` publishes a placeholder: a title card with tags that links to a "coming soon" page. Write the body and delete the line when the piece is ready.
   - `draft: true` keeps it off the live site.
4. Write the body in Markdown. Put images in `public/images/` and reference them as `/images/name.jpg`.
5. Commit and push to `main`. Cloudflare rebuilds and the post is live in about a minute.

Other things to edit:
- Section names and blurbs: `src/lib/sections.ts`
- Name, tagline, contact email and links: `src/consts.ts`
- About page (bio, jobs, "Now" card, snapshots): `src/pages/about.astro`
- Photos: `public/images/`. Logo and favicons: `public/mark.svg`, `public/mark-dark.svg`, `public/favicon*`. Link-preview image: `public/og.png`.
- Design ("Kitchen Table"): colors, fonts and shared pieces in `src/styles/global.css`. Section accents are `--accent-work`, `--accent-curiosities`, `--accent-creative`; anything inside an element with `data-section` gets `--section-accent`. Light and dark themes follow the visitor's system setting, with a toggle in the header.
- In articles, `<mark>text</mark>` highlights a phrase and `<p class="note">...</p>` adds a handwritten margin note.

## Running locally

Requires Node 22+.

```sh
npm install
npm run dev      # http://localhost:4321, drafts visible
npm run build    # builds to ./dist
npm run preview  # serve the built site
```

## Deploying to Cloudflare (one-time setup)

The repo includes `wrangler.jsonc`, which tells Cloudflare to serve `./dist` as static assets.

1. In the Cloudflare dashboard go to **Workers & Pages → Create → Workers → Import a repository**.
2. Connect GitHub if asked and pick `ishangkamat/askishan`.
3. Settings:
   - Project name: `askishan` (must match `name` in `wrangler.jsonc`)
   - Production branch: `main`
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. Click **Deploy**. You'll get an `askishan.<you>.workers.dev` URL to check.
5. Add the domain: open the Worker → **Settings → Domains & Routes → Add → Custom domain**, enter `askishan.com` (and add `www.askishan.com` too if you want it). Since the domain is already on Cloudflare, DNS and HTTPS are set up for you.

After that, every push to `main` deploys automatically, and pushes to other branches get preview URLs.

## Feeds

- RSS: `/rss.xml`
- Sitemap: `/sitemap-index.xml`
