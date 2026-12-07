# Security policy

This repository is the source of my personal portfolio, deployed at https://zariffdanial.vercel.app/. It is a static site with no accounts, no database and no server code of its own, but I still want to hear about anything that could put visitors at risk.

## Reporting a vulnerability

Please report it privately through GitHub: open the **Security** tab of this repository and choose **Report a vulnerability**. Do not open a public issue or pull request for a security problem.

Include what you found, the URL or file it affects, and the steps to reproduce it. A screenshot or a short proof of concept helps.

I aim to reply within 7 days. This is a one-person project, so there is no bug bounty, but I will credit you in the fix if you would like.

## Scope

In scope:

- The live site at https://zariffdanial.vercel.app/ and the code in this repository
- Cross-site scripting, a way around the Content-Security-Policy, or a missing or broken security header
- Abuse of the contact form beyond ordinary spam
- A secret, token or piece of personal data committed to the repository by mistake

Out of scope:

- Problems in third-party services the site uses (Vercel, Formspree, the GitHub contribution calendar API, the app stores); please report those to the vendor
- Findings from automated scanners with no demonstrated impact
- Missing hardening that has no practical exploit, such as the absence of a header the site does not need
- Denial of service, social engineering, or anything that requires physical access to a device

## Supported versions

Only the current `main` branch, which is what is deployed, receives fixes.
