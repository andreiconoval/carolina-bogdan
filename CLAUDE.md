# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static wedding invitation site for **Carolina & Bogdan Dinu** — 28 May 2027, 19:00, Idoni by Jubile, Str. Platanilor, Ciolpani, jud. Ilfov. **All visible content is in Romanian** (with diacritics ă â î ș ț). The design mirrors their printed card: burgundy ink on ivory, "C&B's WEDDING" monogram, line-art flower top-right, thin L-shaped frame lines.

Plain HTML + CSS + vanilla JS — no build step, no dependencies. Must stay deployable as static files.

## Run locally

```
python -m http.server 5500
```

Open http://localhost:5500. `.claude/launch.json` defines this as the `wedding` preview. Don't preview via `file://` in the Claude browser pane (renders without CSS). No tests or linter.

## Structure

- `index.html` — all content. Order: envelope intro (`#intro`), nav, hero card (`#acasa`), `#detalii`, `#program`, `#locatie` (Google Maps iframe + Maps/Waze links), `#intrebari`, `#confirmare`, footer. Section ids are Romanian.
- `styles.css` — theme tokens in `:root` (`--wine`, `--accent`, `--ivory`, …). Fonts: Cormorant Garamond, Great Vibes, Montserrat (Google Fonts, latin-ext served automatically). Mobile breakpoint 860px. Honors `prefers-reduced-motion`.
- `script.js` — single IIFE: envelope open, countdown, scroll-reveal, nav, falling petals.
- `nunta-carolina-bogdan.ics` — "add to calendar" file linked from the Data card. Times in UTC (19:00 EEST = 16:00Z).

## How the effects connect

- `body.locked` blocks scrolling until the seal is clicked; then `body.ready` is added, which triggers the hero entrance (each child gets `--i` from JS for stagger) and the flower line-drawing (`.flower path` uses `pathLength="1"` + `stroke-dashoffset`, delay from `--p`). Deep links (any hash except `#acasa`) skip the envelope.
- Any element with class `reveal` fades in via IntersectionObserver; children of `.cards`, `.timeline`, `.location__grid`, `.faq__list` get auto stagger via `--delay`.
- Countdown target is `data-date` on `#countdown` (ISO with `+03:00`). If the date changes, update it there, in visible text, the envelope letter, footer, and the `.ics`.

## Placeholder content still to confirm with the couple

Program times (`#program`), FAQ answers and the RSVP deadline (1 aprilie 2027), RSVP form URL (`forms.gle/your-form-id`), WhatsApp number (`wa.me/40700000000`).
