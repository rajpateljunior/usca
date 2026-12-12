# US→CA

A minimal, iPhone-optimized conversion app for US travelers in Canada. Live USD→CAD rate (ECB via Frankfurter, no API key), plus distance, speed, temperature, fuel volume, **gas price ($/L ↔ $/gal)**, fuel economy, weight, volume, length, and provincial sales tax with an optional tip for all 13 provinces and territories. Works offline after first load.

Quick-pick chips fill common values, tapping a result copies it, and the last tab, direction, values, province, tip, and card fee are remembered between launches. The iPhone decimal keypad has only digits and a dot, so extra keys fill the gaps: ± for below-zero temperatures, and + / × on the currency and shelf-price fields for adding up items (`12.99×3+4.50`). An optional 2.5% or 3% card foreign-transaction fee is applied to every USD figure. The theme button (top right) cycles Auto (follows the iPhone setting) → Light → Dark. Each field has an ⓧ to clear it, and tapping a field selects its value so typing replaces it.

## Deploy to GitHub Pages (from your laptop)

1. Create a new **public** repo on github.com (e.g. `usca`). Don't add a README or any files — leave it empty.

2. In a terminal, from the folder containing these files:

```bash
git init
git add .
git commit -m "US→CA converter app"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/usca.git
git push -u origin main
```

3. On github.com, open the repo → **Settings** → **Pages** → under "Build and deployment", set Source to **Deploy from a branch**, branch **main**, folder **/ (root)** → Save.

4. Wait a minute or two. Your app is live at:
   `https://YOUR_USERNAME.github.io/usca/`

## Add to your iPhone home screen

Open the URL in **Safari** → tap the **Share** button → **Add to Home Screen** → Add. It launches full-screen with the US→CA icon. Share the URL with anyone and they can do the same — no account or install needed.

## Updating later

Edit the files, then:

```bash
git add .
git commit -m "describe your change"
git push
```

Pages redeploys automatically in about a minute. The service worker loads the page network-first (falling back to the cached copy when offline or after 3 s), so the next launch after a deploy gets the new version. If the app was left open in the background, it shows a "New version available — tap to reload" bar when you return to it. No cache-name bump is needed for normal edits; bump `usca-v3` in `sw.js` only when you change the list of cached files.

## Notes

- **Currency**: fetched from Frankfurter (`api.frankfurter.dev`, falling back to `api.frankfurter.app`) on open, again when the app returns from the background after 15+ minutes, and when the connection comes back. Requests time out after 6 s. The last successful rate is saved locally as an offline fallback, with the date shown so you know how fresh it is. This is the mid-market ECB rate; card purchases usually cost ~3% more unless the card has no foreign-transaction fee.
- **Tax rates** (2026): AB/NT/NU/YT 5% GST · SK 11% · BC/MB 12% · ON 13% · NS 14% (HST) · QC 14.975% · NB/NL/PE 15% (HST). Hardcoded — update in `index.html` (`PROVINCES` array) if rates change.
