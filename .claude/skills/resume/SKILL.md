---
name: resume
description: Edit the public resume (tools/resume/resume.html), rebuild and check the PDF, keep it on one page, and bump every date that records the change. Use when Zariff asks to change anything on the resume at /resume or /Zariff-Danial-Resume.pdf.
argument-hint: <what to change>
disable-model-invocation: true
---

# Edit the public resume

The change: $ARGUMENTS

If the request is empty or too vague to edit from, ask Zariff what to change before you open the file.

The source is `tools/resume/resume.html`. The PDF at `public/Zariff-Danial-Resume.pdf` is generated from it; never edit the PDF by hand, and never commit one without the HTML change that produced it.

## 1. Before you edit

- **Sourcing.** A new claim (a number, an employer, a tool, a certificate, a result) needs a source Zariff has confirmed. The rules in `CLAUDE.md` apply here as on the site: MyTax facts only as he has confirmed them, install counts only through `/install-counts`, education only as the notes in `docs/private/` allow (read their Copy status and "Do not publish" lists first, and never quote them), no work that is not on the site yet. If a claim is not backed, ask him rather than write it.
- **Hiring copy.** Full-time Flutter or mobile developer roles in Malaysia. No freelance, overseas or relocation wording unless he says so.
- **Format.** One column, real text, no letter-spacing, dates as "Mon YYYY to Mon YYYY" (or "Mon YYYY to Present"), no em or en dashes anywhere (the hook and the contract test both catch them). Keep the existing classes and structure; the PDF's tags, outline and reading order come from them.
- **Install counts.** If the change is a new install figure, stop and use `/install-counts` instead: the same figures live in ten other places.

## 2. Edit and rebuild

1. Edit `tools/resume/resume.html`.
2. Run `node tools/resume/build.js`. It needs the installed Chrome and a network connection (the page loads its fonts from Google Fonts). Read the line `content height N px of 1123px per A4 page`:
   - At most 1123: it fits. Note the slack (1123 minus N) for the report.
   - Over 1123: it spills onto a second page. Cut the same amount elsewhere. Propose two or three specific cuts (a repeated word, a clause that the site already covers) and let Zariff choose; do not pick one yourself.
3. Run `node tools/resume/check.js`. It must exit 0 and report `pages: 1`, a Title, an Author, a language, `tagged: yes`, and the section headings in order. Read the links it lists and confirm each is one you expect; a link you did not touch that has changed or gone is a mistake in the edit.
4. Look at `tools/resume/preview.png` (gitignored, written by the build) to confirm nothing wraps badly: a lone word on a line, a date pushed under its title.

## 3. Keep the site in step

The resume repeats facts the site also shows. If the edit changed one of these, the site should say the same thing; ask Zariff whether to change the site in the same pull request:

| On the resume | On the site |
|---|---|
| Experience bullets | `experience.*` in both locale files, `src/components/About/Experience.jsx` |
| Selected projects | `src/data/projects.js` and `projects.<id>_*` in both locales |
| Skills | `src/components/About/Stack.jsx` |
| Education | `education.*` in both locales |
| Certifications | the array in `src/components/About/Certifications.jsx` (and the 100+ stat in `src/data/stats.js` only if the LinkedIn list backs it) |
| MyTax facts | `src/components/MyTaxCaseStudy.jsx`, `featuredDescription` and `mytax_desc` in both locales |

Site copy changes need both `en.json` and `ms.json`.

## 4. Dates

- `resume.lastUpdated` in both locale files, to the current month: `Last updated <Month> <YYYY>` in English, `Dikemas kini <Bulan> <YYYY>` in Malay (Januari, Februari, Mac, April, Mei, Jun, Julai, Ogos, September, Oktober, November, Disember). Skip it if it already names this month.
- `public/sitemap.xml`: `lastmod` to today for `/resume` and `/Zariff-Danial-Resume.pdf`, plus any route whose page you changed in step 3.

## 5. Review and verify

1. If any wording that makes a claim changed, hand the diff to the `claims-reviewer` subagent and fix what it finds before going on.
2. Run `npm test`.
3. Run `/preflight routes=resume` (add the other routes step 3 touched). The sweep fails if the resume viewer shows its error placeholder or draws no page.

## 6. Report

Tell Zariff what changed, the page count and the slack in pixels, and which site files changed with it. Then remind him that any resume or cover letter he keeps outside this repository and sends directly may repeat what changed and now needs the same edit. Do not copy those documents, or their contents, into this repository.
