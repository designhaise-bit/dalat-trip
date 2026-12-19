# Da Lat Trip 2027 – iPhone web app

A phone-first trip app for 18–22 Jan 2027: home countdown, "up next" stop, day-by-day plan with tick-offs,
OpenStreetMap with real road routes, halal food guide, flights, hotels, budget and pre-trip to-do list.
Ticks and pin fixes are saved on each phone (no account, no server).

## Put it online with GitHub Pages (free)

1. Sign in at https://github.com and click **+ → New repository**.
2. Name it `dalat-trip`, choose **Public** (free GitHub Pages needs a public repo), tick nothing else, click **Create repository**.
3. On the new repo page click **uploading an existing file**.
4. Unzip `dalat-trip-app.zip`, open the unzipped folder, select **everything inside it** (index.html, data.js, sw.js,
   manifest.webmanifest, README.md and the `icons` and `vendor` folders) and drag it into the browser. Click **Commit changes**.
   (Drag the files themselves, not the outer folder, so `index.html` sits at the top level of the repo.)
5. Go to **Settings → Pages**. Under *Build and deployment* set Source = **Deploy from a branch**, Branch = **main**, folder **/(root)**, click **Save**.
6. Wait 1–2 minutes and refresh that page. It shows **"Your site is live at https://YOUR-USERNAME.github.io/dalat-trip/"**.

## Install on iPhone

1. Open that link in **Safari** (not Chrome).
2. Tap the **Share** button → **Add to Home Screen** → **Add**.
3. Open it from the home-screen icon: it runs full-screen like an app.
4. Before the trip, on Wi-Fi, open the Map tab and tap through each day so the map tiles are saved for offline use.
5. When asked, allow Location so 📍 can show where you are.

## Updating later

Edit `data.js` on GitHub (pencil icon) to change times, places or notes, then commit. If the phone still shows the old
version, close and reopen the app. If you change `index.html` or other files, also bump `VERSION` in `sw.js`
(e.g. `dalat-v2`) so phones pick up the new files.

Privacy note: a public repo/site is visible to anyone who has the link (it contains your dates and hotels). Delete the repo
after the trip if you like.
