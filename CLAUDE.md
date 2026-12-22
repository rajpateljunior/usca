# US→CA — notes for Claude

iPhone-first PWA for US travelers in Canada. No build step, no dependencies: everything is in `index.html` (CSS, markup, one inline script). Hosted on GitHub Pages from `main` (root); merging to `main` is the deploy. On GitHub Free, Pages needs the repo to be **public**: making it private takes the site down (404), and Pages must be re-enabled afterwards.

## Files
- `index.html` — the whole app. Converters are built with `makeConverter(el, cfg)`; see the comment above it for `cfg` fields (`presets`, `keys`, `dir`, …). Sales-tax rates live in the `PROVINCES` array (`parts` = general; `meal`/`booze` = overrides); `computeBill` does the math and `taxNote` the per-province hints.
- `sw.js` — service worker. Page is network-first (falls back to cache after 3 s, offline, or on any non-2xx response); icons/manifest stale-while-revalidate. Bump `CACHE` only when the `SHELL` file list changes.
- `manifest.webmanifest`, icons — home-screen install.

## Conventions
- Theme via CSS variables; dark values are defined twice (explicit `data-theme="dark"` and system-dark under `:root:not([data-theme="light"])`) — change both.
- All persisted state goes through `store.get/set` (localStorage). Keys: `tab`, `seg:<id>`, `conv:<id>`, `province`, `taxprice`, `taxalc`, `taxcat`, `trip`, `triplen`, `tripwho`, `tip`, `fee`, `theme`, `usdcad`.
- Inputs get `addClear` (ⓧ button; call the returned sync after programmatic value changes) and `selectOnFocus` (deferred `setSelectionRange`, since iOS ignores `select()` on focus).
- `parseNum` accepts arithmetic (`12.99×3+4.50`); the iOS decimal keypad has only digits and ".", hence the ±, +, × keys (`addKeys`).
- Trip entries (`trip`) freeze `usd` at the rate and card fee when added. `duty` is price plus tax without tip or fee, used for the border allowance. User notes are rendered with `textContent` only. No `confirm()`: destructive actions use `offerUndo`.
- USD figures use `effRate()` (live rate minus the chosen card fee), not `usdCad` directly.
- Currency: Frankfurter (`api.frankfurter.dev`, fallback `.app`), cached rate as offline fallback.

## Checking changes
Serve with `python3 -m http.server` and drive it with Playwright (iPhone device profile). Frankfurter is not reachable from the cloud sandbox — mock it with `page.route`.
