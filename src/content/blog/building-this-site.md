---
title: 'How I Built This Portfolio Site'
description: 'Spinning up a modern portfolio with Astro, GitHub, and Cloudflare Pages — editable from my iPhone on the train.'
pubDate: 'Nov 26 2026'
---

I wanted a portfolio and blog that ticks three boxes:

1. **Write in markdown** — no CMS, no database, no admin panel
2. **Version-controlled in git** — full history, branches, rollbacks
3. **Editable from my iPhone** — inspiration strikes on the commute

Here's the stack I landed on and why.

## Astro

[Astro](https://astro.build) is a static site generator that ships zero JavaScript by default. Content lives in `src/content/blog/` as plain `.md` files with frontmatter. The build output is pure HTML and CSS — fast, portable, and deployable anywhere.

I used the official blog starter template and stripped it down. The home page is a simple hero section plus a chronological post list. No frameworks, no client-side routing, just static pages.

## GitHub

Every post is a markdown file in a git repo. This gives me:

- Full version history for every edit
- Branch-based drafts (write on a branch, merge when ready)
- The GitHub mobile app for quick fixes on the go

For longer writing sessions on iPhone, I use [Working Copy](https://workingcopy.app) — a full git client for iOS with a solid Markdown editor. Create a new `.md` file, commit, push. Done.

## Cloudflare Pages

On every push to `main`, Cloudflare Pages runs `npm run build` and deploys to the edge. The build takes about 30 seconds, and the site is live on their global CDN instantly.

I was already using Cloudflare Pages for other projects, so this was a natural fit. No new accounts, no additional cost.

## The iPhone Workflow

Here's what posting from my phone looks like:

1. Open Working Copy
2. Navigate to `src/content/blog/`
3. Tap **+** → new file → `my-new-post.md`
4. Write the post (frontmatter + markdown)
5. Commit → Push
6. Cloudflare picks it up, builds, deploys

Total time: about 90 seconds from idea to live post.

## What's Next

I plan to add:

- Tags and categories for posts
- An RSS feed (Astro has this built-in)
- A dark mode toggle
- Maybe some interactive demos with Web Components

But for now, this is everything I need — and nothing I don't.
