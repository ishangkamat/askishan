# askishan.com

Ishan's personal site: essays, op-eds and notes. Built with [Astro](https://astro.build) and served as a static site on Cloudflare Workers.

## Writing a post

1. Copy `src/content/posts/_template.md` to `src/content/posts/your-post-slug.md`. The file name becomes the URL (`/posts/your-post-slug/`).
2. Fill in the front matter:
   - `title`, `description` (one sentence, used on the home page, in RSS and in link previews)
   - `date` (YYYY-MM-DD), optional `updated`
   - `kind`: `essay`, `op-ed` or `note`
   - `tags`: a list, e.g. `[politics, tech]`
   - `draft: true` keeps it off the live site. Remove it (or set `false`) to publish.
3. Write the body in Markdown. Put images in `public/images/` and reference them as `/images/name.jpg`.
4. Commit and push to `main`. Cloudflare rebuilds and the post is live in about a minute.

Edit the About page in `src/pages/about.md` and the site name/tagline in `src/consts.ts`.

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
