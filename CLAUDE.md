# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static wedding invitation / info site for **Carolina & Bogdan**. Plain HTML + CSS + vanilla JS — no build step, no dependencies, no framework. Must stay deployable as static files (GitHub Pages, Netlify, Vercel static, etc.).

## Run locally

```
python -m http.server 5500
```

Then open http://localhost:5500. Opening `index.html` via `file://` works in a normal browser but not in the Claude browser pane (it renders a snapshot without CSS) — use the server. `.claude/launch.json` defines this as the `wedding` preview.

No tests or linter.

## Structure

- `index.html` — all content. Sections in order: envelope intro overlay (`#intro`), nav, hero with countdown, `#story`, `#details`, `#schedule`, `#travel`, `#faq`, `#rsvp`, footer.
- `styles.css` — theme tokens in `:root` (palette: ivory / sage / rose / gold; fonts: Cormorant Garamond, Great Vibes, Montserrat from Google Fonts). Mobile breakpoint at 860px. Honors `prefers-reduced-motion`.
- `script.js` — single IIFE: envelope open, countdown, scroll-reveal, nav, falling petals.

## How the effects connect

- `body.locked` blocks scrolling until the envelope seal is clicked; `script.js` then adds `body.ready`, which triggers the staggered hero entrance in CSS (`.hero__frame > *` with `nth-child` delays) and starts petals. Deep links (`/#rsvp`) skip the envelope.
- Any element with class `reveal` fades in via IntersectionObserver. Children of `.cards`, `.timeline`, `.travel__grid`, `.faq__list` get an automatic stagger via the `--delay` custom property.
- Countdown target comes from `data-date` on `#countdown` (ISO with timezone offset) — change the wedding date there and in the visible text.

## Placeholder content still to replace

Venue names/addresses, map links, story text and milestones, schedule times, travel/hotel info, FAQ answers, the story photo (`.photo--a` is a gradient placeholder), RSVP form URL (`forms.gle/your-form-id`) and email (`hello@example.com`). RSVP is intentionally an external link (Google Form / Tally / Formspree) since hosting is static.
