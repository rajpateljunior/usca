# US→CA

A minimal, iPhone-optimized conversion app for US travelers in Canada. Live USD→CAD rate (ECB via Frankfurter, no API key), plus distance, speed, temperature, fuel, weight, volume, length, and provincial sales tax for all 13 provinces and territories. Works offline after first load.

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

Pages redeploys automatically in about a minute. (If an update doesn't appear on your phone, the service worker may be serving the cached version — close and reopen the app, or bump `usca-v1` to `usca-v2` in `sw.js` to force a refresh.)

## Notes

- **Currency**: fetched from `api.frankfurter.app` on each open; last successful rate is saved locally as an offline fallback, with the date shown so you know how fresh it is.
- **Tax rates** (2026): AB/NT/NU/YT 5% GST · SK 11% · BC/MB 12% · ON 13% · NS 14% (HST) · QC 14.975% · NB/NL/PE 15% (HST). Hardcoded — update in `index.html` (`PROVINCES` array) if rates change.
