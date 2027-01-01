---
name: mytax-release
description: Update the "Platform & release" facts on /mytax (current version per store, latest release, App Store release record, size, minimum OS) after a MyTax release, read from the three store listings. Use when Zariff says a new MyTax build has gone out.
argument-hint: "[appstore=1.0.NN] [play=1.0.NN] [appgallery=1.0.NN] [live=YYYY-MM-DD]"
disable-model-invocation: true
---

# Update the MyTax release facts

What Zariff gave: $ARGUMENTS

Any version or go-live date he gave wins over what a listing shows; read the listings anyway and tell him where they disagree. The store URLs are in `storeLinks` in `src/data/mytax.js`.

This skill changes release facts only. Install counts go through `/install-counts`, never here, even when a listing shows a new figure.

## 1. Read the three listings

**App Store.** Fetch the App Store URL (WebFetch, or the `web-fetch` agent). The page has the version history with dates. Apple shows US dates, so a release is often a day later in Malaysia. Record the current version, its date, the size and the minimum iOS version. For the release record, count the history entries from February 2026 up to the latest; if your count does not match the one in the facts row for the months it already covers, stop and ask Zariff rather than change the number.

**Google Play.** WebFetch returns nothing useful here. Use curl with no browser user agent (a browser one gets a streamed page that times out):

```
curl -sS --max-time 60 "https://play.google.com/store/apps/details?id=com.lhdn.mytax&hl=en&gl=MY" -o <scratchpad>/play.html
grep -oE '\[\[\["1\.0\.[0-9]+"\]\],\[\[\[[0-9]+\]\],\[\[\[[0-9]+,"[0-9.]+"\]\]\]\]\]' <scratchpad>/play.html | head -1
grep -oE '\[\["[A-Z][a-z]{2} [0-9]{1,2}, 20[0-9]{2}",\[[0-9]+' <scratchpad>/play.html | head -1
```

The first match is the version, the target SDK, then the minimum SDK and Android version (`[[["1.0.NN"]],[[[36]],[[[28,"9"]]]]]`); the second is the "Updated on" date. Two traps:

- The listing can lag a release by minutes. If it still shows the old version, read it again later rather than record the old one.
- "Updated on" is not the go-live date. A staged rollout reaches everyone later; the Play Console's release page has the real date. Ask Zariff for it when the month matters.

For the same build, Play's version number is one ahead of the App Store's and AppGallery's (Play shipped an extra 1.0.53), so different numbers across stores are normal.

**AppGallery.** The page is drawn by script and its web API refuses direct requests. Do not try to call the API or mint its tokens. Open the page once in headless Chrome with the repository's Playwright and read the text. Write this to the scratchpad and run it with the repository root as the working directory (it resolves `playwright` from there):

```js
// read-appgallery.cjs
const { chromium } = require(require.resolve("playwright", { paths: [process.cwd()] }));
(async () => {
  const browser = await chromium.launch({ channel: "chrome" });
  const page = await browser.newPage({ locale: "en-US" });
  await page.goto("https://appgallery.huawei.com/app/C106575285", { waitUntil: "domcontentloaded" });
  await page.getByText("MyTax").first().waitFor({ timeout: 30000 });
  await page.waitForTimeout(2000);
  const lines = (await page.evaluate(() => document.body.innerText)).split("\n").map((s) => s.trim()).filter(Boolean);
  for (const label of ["Version", "Updated", "Size"]) {
    const i = lines.indexOf(label);
    console.log(label + ": " + (i >= 0 ? lines[i + 1] : "(not found)"));
  }
  console.log("Installs: " + (lines.find((l) => /installs$/i.test(l)) || "(not found)"));
  await browser.close();
})();
```

`Updated` is in US order (month/day/year). If the page will not render, ask Zariff for the AppGallery version rather than guess.

## 2. Show Zariff before editing

Show one table: each store, the version and date you read, the size and minimum OS, next to what the facts row says now. Include any figure he gave and any disagreement. Wait for him to confirm, especially the go-live month.

## 3. Edit the facts row

All of it is in `src/components/MyTaxCaseStudy.jsx`:

- `facts`:
  - **Current version**: store order is always App Store, Google Play, AppGallery, joined by ` · `. Stores on the same version share one entry, as in `1.0.53 (App Store, AppGallery) · 1.0.54 (Google Play)`; otherwise one entry per store. Put a no-break space (U+00A0) between each version and its `(`, and inside `App Store` and `Google Play`, so a store name never breaks from its version on a phone. Copy them from the current line rather than typing ordinary spaces.
  - **Latest release**: the month and year the newest build went live on any store.
  - **Release record**: only if the App Store has a new release; raise the count and move the end month.
  - **App size** and **Min OS**: only if a listing changed them. Sizes are rounded ("About 190 MB").
- The comment above `facts` and the figcaption under the list (`Store listings as of <Month> <YYYY>`) name the same month; change both together.

Do not add what a release contained (a feature, a fix) unless Zariff confirms the claim and that it was his work. A store's release notes are LHDN's text, not a source for what he built. The past releases in the copy ("four iOS releases in ten days") are history; leave them.

## 4. Elsewhere

- Run `git grep -n -E "1\.0\.[0-9]+|App Store releases"` and confirm nothing outside the facts row repeats a version or the release count. The one exception is the Home stat (`src/data/stats.js`, and `stats.appStoreReleases` in both locale files): it counts 2026 only, so leave it at 18. Leave `package-lock.json` out of it. If the public resume repeats one, use `/resume` for that edit.
- `public/sitemap.xml`: `lastmod` for `/mytax` to today.
- If a listing's install figure moved, tell Zariff and offer `/install-counts`; do not edit counts here.

## 5. Verify

1. Run `npm test`.
2. Run `/preflight routes=mytax`. Then open the 390 px screenshot of /mytax in `tools/qa/output/` and check that the Current version line wraps only between stores.

## 6. Report and commit

The commit message records what was read and when: each store's version and date, where each came from (listing, Play Console, or Zariff), and anything not re-checked. Then remind Zariff that any resume or cover letter he keeps outside this repository that repeats the App Store release count or a version needs the same change. Do not copy those documents, or their contents, into this repository.
