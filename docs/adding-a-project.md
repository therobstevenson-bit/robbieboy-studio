# Adding a project

Every project on the site is **one MDX file** in `content/projects/`. The filename
is the slug, so `content/projects/dam-it.mdx` becomes `/projects/dam-it`. There is
no registry to update and no array to edit — drop the file in and it shows up on
`/projects`, sorted by its `date`.

## The minimum

Only `name` is strictly required. This is a complete, valid project:

```mdx
---
name: "Thing I Made"
shortDescription: "One sentence someone can repeat back to you."
---

Whatever you want to say about it. Markdown, headings, lists, links, code.
```

## The full frontmatter

```mdx
---
name: "DAM IT!"
status: "shipped"          # experiment | active | paused | shipped
shortDescription: "The one-liner used on cards and in search results."
date: "2026-07-16"         # sort key — most recent first
year: "2026"               # displayed on the card and detail page
featured: true             # surfaces in getFeaturedProjects()
techStack: ["JavaScript", "HTML5 Canvas"]
tags: ["game", "arcade"]
image: "/images/projects/dam-it.svg"
playUrl: "/play/dam-it/index.html"   # optional — see below
playAspect: "4 / 5"                  # optional — defaults to 16 / 10
links:
  - label: "Live"
    href: "https://example.com"
  - label: "Repo"
    href: "https://github.com/you/thing"
---
```

Defaults if you leave a field out:

- `status` → `experiment`
- `year` → the current year
- `date` → `{year}-01-01`
- `image` → `/images/projects/{slug}.svg`
- `featured` → `false`
- `techStack`, `tags`, `links` → empty

`summary` works as an alias for `shortDescription`.

## Ordering

Projects sort by `date` descending, then by name. `date` means "when did I last do
meaningful work on this," not when it started — bumping the date is how you move
something back to the top of `/projects`.

## Cover art

Drop a 1200×750 SVG at `public/images/projects/{slug}.svg` and it gets picked up
automatically. SVG is intentional: the covers are checked in as source, they scale
losslessly, and `ProjectCoverImage` marks them `unoptimized` so Next skips them.

A PNG or JPG works too — just set `image` explicitly to the right path.

## Making a project playable

If the project is a self-contained web build (no server, no external requests),
it can run embedded on its own project page.

1. Copy the build into `public/play/{slug}/` — it must include an `index.html`
   and every asset it needs, with **relative** paths.
2. Set `playUrl: "/play/{slug}/index.html"` in the frontmatter. Point at
   `index.html` explicitly rather than the directory; a bare directory path is not
   guaranteed to resolve to `index.html` in `public/`.
3. Set `playAspect` if the thing isn't roughly 16:10 — DAM IT! uses `4 / 5`
   because it's designed for a phone held in portrait.

The player does not load the iframe until the visitor clicks play, so an unplayed
game costs nothing but the click target. `ProjectCard` and the detail page both
pick up the "Playable" badge automatically.

Two caveats worth knowing:

- Games served from `/play/` share **this site's origin**, so their `localStorage`
  lives alongside the site's. Two games using the same key would collide.
- Keyboard-driven games need the iframe focused. The player focuses it on load and
  on hover, and there's a "click here if the keyboard stops responding" button for
  when the browser steals focus back.

## Writing notes about a project

A note in `content/notes/` can point at a project with `relatedProject: "{slug}"`,
which renders a link back to it. Notes support projects — not the other way around.
