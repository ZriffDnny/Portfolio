---
name: install-counts
description: Update the MyTax install counts everywhere the site, its shells and the resume show them. Use when Zariff gives new App Store, Google Play or AppGallery figures.
argument-hint: <app-store> <google-play> <appgallery> [as-of date]
disable-model-invocation: true
---

# Update the MyTax install counts

New figures: $ARGUMENTS

The order is App Store, Google Play, AppGallery, then an optional as-of date. If any of the three is missing, or it is unclear which metric a figure came from, stop and ask Zariff. Never estimate a count, and never take one from a store listing's install bucket (Google Play's listing shows a rounded bucket such as 1M+, not a count).

## 1. Check the figures

Each store figure must be the right metric:

| Store | The metric | Figures that look similar but are not lifetime installs |
|---|---|---|
| App Store | App Store Connect, Analytics, "First-Time Downloads", from the first release (31 January 2023) to the as-of date | "Total Downloads" (counts redownloads); the Acquisition overview (a recent window) |
| Google Play | Play Console, Statistics, User acquisition, "New users" over "Last 5 years" (covers the app's whole Play life since 18 January 2023), summed from Export report | "All users" (counts a person again each filing season); the release card's "App installs" (devices that have it now) |
| AppGallery | The install count the public listing shows | AppGallery Connect "Total downloads" (new downloads plus updates) |

Then turn each figure into its display form:

- **Floor at three significant figures, never round up.** 1,598,329 is `1.59M+`, not `1.6M+`; 339,712 is `339K+`. Use `M` from a million up and `K` below.
- **The headline** is the sum of the three floors, floored to one decimal in millions: 1.59M + 1.83M + 339K = 3.759M, which is `3.7M+`. The headline must never be more than the floors add up to.
- **Exact console totals stay out of this repository.** The repository is public. Code, comments, commit messages and the PR may carry only the floors, or a phrase like "just under 1.6M".

Before you edit anything, show Zariff the three floors and the headline.

## 2. Edit every place that shows them

Store counts (always):

- `src/data/mytax.js`: each `count` in `storeLinks`. Also update the comment above it with the new metric dates and the sum.
- `src/i18n/locales/en.json` and `ms.json`: `store.appstore.count`, `store.playstore.count`, `store.appgallery.count` ("installs" in English, "pemasangan" in Malay).

The headline (only if it changed):

- `src/data/mytax.js`: `lifetimeInstalls`, and the sum in the comment.
- Both locale files: `home.proofInstallsValue` and `meta.homeDesc`. Keep the English description at 160 characters or fewer.
- `index.html`: the four description tags (`description`, `itemprop`, `og:description`, `twitter:description`), all identical to the English `meta.homeDesc`, and the `<noscript>` paragraph.
- `src/components/MyTaxCaseStudy.jsx`: the headline stat's `aria-label`, written out in words ("3.7 million plus lifetime installs across iOS, Android, and Huawei").
- `tools/resume/resume.html`: the summary ("over 3.7 million lifetime installs") and the Zen bullet ("3.7M+ lifetime installs").

Search for the old figures in every form before you finish, for example `git grep -n -E "3\.7M|3\.7 million|1\.59M|1\.83M|339K"` with the old values. Leave `package-lock.json` out of the search.

## 3. Resume, sitemap, dates

If `resume.html` changed:

1. Run `node tools/resume/build.js`, then `node tools/resume/check.js`. The page has only a few pixels of slack. If the check reports two pages, cut a matching amount elsewhere and ask Zariff which words to cut.
2. Bump `resume.lastUpdated` in both locale files to the current month.
3. Bump `lastmod` for `/resume` and `/Zariff-Danial-Resume.pdf` in `public/sitemap.xml`.

In `public/sitemap.xml`, also bump `lastmod` to today for each route that shows the counts: `/` (the headline), `/about` (the headline and the store counts) and `/mytax` (both).

## 4. Verify

Run `npm test`. The `install counts` block in `src/contract.test.js` checks that `data/mytax.js`, both locales, `index.html`, its `<noscript>` and the resume agree. It does not check the `aria-label` or that the floors add up to the headline, so confirm those yourself. Then run `/preflight` before you push.

## 5. Outside this repository

Tell Zariff that any document outside this repository that repeats these figures (a resume or cover letter he sends directly) now needs the same change. Do not copy those documents, or their contents, into this repository.
