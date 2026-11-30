BAKEUNITS SEO UPGRADE PACKAGE
Domain: https://bakeunits.com
Contact: contact@bakeunits.com

WHAT'S INCLUDED
- Clean URL pages for the homepage, volume conversions, ingredient conversions, temperature conversions, baking guides, recipe scaler, About, Contact and Privacy.
- Individual SEO title, meta description, canonical URL and H1 for each page.
- Original English explanatory copy, related-page internal links and FAQ sections.
- Working browser-based conversion calculators for the requested conversion pages, plus the original recipe scaler.
- WebSite, WebPage, WebApplication and FAQPage JSON-LD where appropriate.
- robots.txt, sitemap.xml, Cloudflare Pages _redirects, and a sitemap generator.
- Responsive styling; no analytics or advertising scripts are included.

DEPLOYMENT (GITHUB + CLOUDFLARE PAGES)
1. Download and unzip this package.
2. Upload the CONTENTS of this folder to the ROOT of your existing GitHub repository. Do not upload the ZIP file itself and do not nest everything inside an extra folder.
3. In Cloudflare Pages > your project > Settings > Builds & deployments, use:
   Build command: npm run build
   Build output directory: .
   Root directory: /
   The build script regenerates sitemap.xml from all folders containing index.html.
   If your existing project uses a different framework/build setup, keep its correct output configuration and run the sitemap generator as part of that build.
4. Commit and deploy. Check https://bakeunits.com and open several clean URLs on desktop and mobile.
5. In Google Search Console, submit https://bakeunits.com/sitemap.xml. Inspect the canonical clean URLs and request indexing for important pages if needed.

IMPORTANT NOTES
- Clean page URLs use folders with index.html, for example /cups-to-grams/.
- Old .html URLs are redirected to their clean equivalents by _redirects when hosted on Cloudflare Pages.
- The sitemap is generated at build time by scripts/generate-sitemap.mjs. Add future SEO pages as folders containing index.html and they will be included automatically on the next build.
- This package uses US customary volume measurements. 1 US cup = 236.588 mL. Ingredient weights are estimates: all-purpose flour ~120 g/cup, granulated sugar ~200 g/cup, butter ~227 g/cup. Always follow the recipe's own method and use a scale for precision.
- The 375°F mathematical conversion is approximately 190.6°C (often rounded to 191°C); quick reference charts may round to practical oven settings.
- Structured data describes the visible page content. It does not guarantee Google rich results or rankings.
- Search volume and ranking cannot be guaranteed by technical SEO changes alone. Google evaluates content usefulness, competition, authority, crawlability and many other signals.
- Privacy policy text is a starter template, not legal advice. Update it if you add ads, analytics, forms, cookies, consent tools or other third-party services.
- No visitor analytics or advertising code has been installed.

SEO UPDATE (NOVEMBER 2026)
- Reworked five priority landing pages: /cups-to-grams/, /fahrenheit-to-celsius/, /1-cup-flour-to-grams/, /1-cup-sugar-to-grams/ and /tablespoons-to-cups/.
- Each priority page now has page-specific title, meta description, H1, explanatory sections, conversion/reference tables, relevant FAQs and FAQ structured data.
- Added cross-links among related ingredient and measurement pages.
- Kept the existing visual styles, URL structure, shared calculator JavaScript and Cloudflare Pages setup.
- The uploaded source ZIP already had unique titles and H1s on the three pages previously flagged; this update improves their body content and relevance as well. If the live site still renders the homepage on those URLs, inspect Cloudflare deployment/routing and Google-selected canonical separately.
