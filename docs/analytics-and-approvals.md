# Analytics and approvals (2026-12-28)

## Privacy-respecting analytics: Bronx account action needed
No tracker was added, because every privacy-respecting option needs a Bronx-owned account/token. Recommended: Cloudflare Web Analytics (free, no cookies) or GoatCounter (free for non-commercial, no cookies).

Exact steps (Cloudflare): 1) Bronx creates/logs into a Cloudflare account. 2) Analytics & Logs > Web Analytics > Add a site > bronxcommunity.net. 3) Copy the JS snippet/token Cloudflare gives. 4) Paste that snippet just before </body> in index.html and each resources/*.html (or ask Muse to do it with the token). 5) Visit the live site, then check Web Analytics for the first pageview. Do not use Google Analytics unless Bronx accepts its cookies/consent banner.

Alternative (GoatCounter): 1) Sign up at goatcounter.com with a Bronx email, choose a code (e.g. bronxcommunity). 2) Add the one-line script GoatCounter shows before </body> on each page. 3) Check the dashboard.

## Spanish toggle
42 lines are ready in i18n-draft.js (nav, homepage, finder, help-now, footer/newsletter). It is NOT loaded on any page and BCN_ES_APPROVED=false. Bronx approval needed for every line, including accents, before loading it and adding data-i18n attributes + an EN/ES button.

## Newsletter
Checked 2026-12-28: the Microsoft Forms newsletter form linked in the nav is public (Name, Email, topics, Submit). No submission was made and no setting was changed. Signup is now also promoted on the homepage.

## Held facts
RAIN, PSS Davidson, HIICAP and JASA specifics from the pack could not be re-verified on official pages in this pass, so they were held from the Older Adults page. Verified and published: NY Connects Bronx, SCRIE/DRIE, BronxWorks, Reduced-Fare OMNY.
