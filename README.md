# Mohit Nagarkar — Nostalgia Computer Portfolio

A retro CRT desktop portfolio built to match the **Nostalgia Computer** visual system (amber phosphor on dark screen, warm plastic bezel, pixel display type, icon-driven windows) with Mohit Nagarkar's real content and clearly marked placeholders where details are still pending.

## Stack
Next.js 16 · React 19 · Tailwind CSS 4 · Motion (`motion/react`, installed) · Lenis · HTML5 · CSS3

## Run locally
```bash
npm install
npm run dev        # http://localhost:3000
npm run build
npm run start
```
The dev/build scripts use `--webpack` because Turbopack hits virtual-memory limits on this machine.

## Structure
- `app/layout.tsx` — metadata, skip link, Lenis wrapper, CRT shell
- `app/page.tsx` — desktop home (6 icons, display name, status bar)
- `app/work/page.tsx` — project grid (DAgreement, VisionGuide, Green Model Advisor + 2 placeholders)
- `app/about/page.tsx` — bio, facts, interactive 4-step process, timeline, education, leadership, placeholder inbox
- `app/services/page.tsx` — 4 service blocks with placeholder pricing
- `app/journal/page.tsx` — placeholder journal entries
- `app/contact/page.tsx` — mailto contact form + links
- `app/cv/page.tsx` — CV view with print button and certification link
- `components/CRTShell.tsx` — scaled 1094×868 matte beige plastic CRT enclosure (1.26:1) with subtle grain, recessed 998×702 screen opening, bezel controls (brightness, contrast, power/LED), fixed viewport zoom controls, taskbar, live clock
- `components/Window.tsx` — window chrome, breadcrumb, Minimize / Restore Down / Close controls, scroll area, footer
- `components/MiniWindow.tsx` — collapsed title bar kept on the desktop when a window is minimized
- `components/WindowControls.tsx` — reusable 3-button Windows-style control cluster (—, overlapping squares, ✕)
- `components/WindowUIContext.tsx` — shared `normal | minimized | full` window state, monitor dials and power state
- `components/DesktopBackdrop.tsx` — desktop wallpaper and icon grid on `/`
- `components/PixelIcon.tsx` — crisp pixel-art SVG glyphs for desktop icons and project tiles
- `app/globals.css` — local `@font-face` (Chivo Mono, Jersey 10) and all CRT/window styles
- `lib/data.ts` — all profile, project, skills, timeline and placeholder copy

## Editing content
Update `lib/data.ts`. Lines marked `Placeholder` still need final copy (about paragraphs, pricing, journal entries, projects 04–05, clients, kind words, reply time).

## Window controls (every page)
- **Minimize (—)** — collapses the window to a small bar on the visible desktop wallpaper; the desktop icons stay accessible and the taskbar icon flips to a dashed restore state. Clicking Minimize on the collapsed bar expands the window to fill the entire CRT screen (taskbar hidden, full-screen PC view).
- **Restore Down (overlapping squares)** — toggles between the standard `701×594` window and the full-screen `998×702` view; label changes to "Restore down" when expanded.
- **Close (✕)** — closes the window and returns to the Desktop (`/`). The Desktop itself has no window controls; use the monitor's power button to turn the CRT off.

## Monitor controls
- **Power** button with LED turns the CRT on/off (any key wakes it).
- **Zoom +/−** and **Brightness / Contrast** sliders on the bezel adjust the screen live.

## Notes
- Fonts are stored locally in `public/fonts/` — no external font hotlinks.
- Reduced-motion preferences disable CRT flicker and transitions.
- All interactive controls are keyboard reachable with visible focus outlines.
