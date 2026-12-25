# svantes-readme

My blog about life, graduate school, and tech. Built with [Astro](https://astro.build) and deployed to GitHub Pages at **https://svante92.github.io/svantes-readme/**.

## Writing a post

1. Create a Markdown file in `src/content/blog/`, e.g. `src/content/blog/my-first-semester.md`. The file name becomes the URL: `/blog/my-first-semester/`.
2. Start it with frontmatter:

   ```yaml
   ---
   title: 'My first semester'
   description: 'One-sentence summary, shown in post lists and link previews.'
   pubDate: '2027-01-15'
   category: grad-school   # life | grad-school | tech
   tags: [research, advice] # optional
   draft: true              # optional: shown locally, not published
   # updatedDate: '2027-02-01'                 # optional
   # heroImage: '../../assets/my-image.jpg'    # optional
   ---
   ```

3. Preview with `npm run dev` and open http://localhost:4321/svantes-readme/.
4. When it's ready, remove `draft: true`, commit, and push to `main`. GitHub Actions builds and publishes the site in a minute or two.

Use `.mdx` instead of `.md` if a post needs components or interactive bits.

## Commands

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm install`     | Install dependencies                          |
| `npm run dev`     | Local dev server with live reload (shows drafts) |
| `npm run build`   | Build the production site into `dist/`        |
| `npm run preview` | Serve the built site locally                  |

## Where things live

| Path | Contents |
| --- | --- |
| `src/content/blog/` | Posts (Markdown / MDX) |
| `src/consts.ts` | Site title, description, author, and the three categories |
| `src/content.config.ts` | Frontmatter schema (the build fails on a missing or invalid field) |
| `src/pages/` | Pages: home, about, blog, categories, tags, RSS feeds |
| `src/components/`, `src/layouts/` | Header, footer, post list, post layout |
| `src/styles/global.css` | Global styles and the dark color palette (`:root` variables) |
| `src/assets/profile.jpg` | Your profile photo for the home page (add it; `.png`/`.webp` also work) |
| `.github/workflows/deploy.yml` | Deploys to GitHub Pages on every push to `main` |

## Feeds

- All posts: `/rss.xml`
- One topic: `/category/<life|grad-school|tech>/rss.xml`

## Custom domain (later)

1. Add the domain under the repo's **Settings → Pages → Custom domain** and set up DNS as GitHub describes.
2. In `astro.config.mjs`, set `site` to the domain (e.g. `https://example.com`) and delete the `base` line.
