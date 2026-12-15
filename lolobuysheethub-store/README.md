# LoloBuy Sheet Hub

The production Worker serves https://lolobuysheethub.store and redirects www and HTTP requests to HTTPS on the apex. Build and run checks in this directory with Node 22 or later using `npm test`. To deploy with an authenticated Cloudflare Wrangler CLI, run `npm run deploy`. The entry point is generated locally by build.mjs.

Products, prices, gallery and QC photos come from cnbuycha.com. Style and SKU data may be supplied by the linked Weidian listing. Image search compares uploaded photos locally against the shared catalogue fingerprints. The source catalogue is paginated live. routes.json contains the unique catalogue paths used in the XML sitemap. When the catalogue changes, refresh the paths from all source pages and recheck the image index and test counts.

The sitemap contains the English product pages and localised landing pages. The header language selector retains the current route. The dedicated analytics measurement ID and the canonical host are configured in src/production.js.
