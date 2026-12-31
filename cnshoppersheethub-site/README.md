# CNShopper Sheet Hub

Production origin https://cnshoppersheethub.site/en/

Run `npm run build && node verify.mjs` with Node 22 or newer. Deploy from this folder using `npx wrangler deploy` with Cloudflare access to the two custom domains declared in wrangler.jsonc. The site is a server-rendered ES module Worker. No database bindings are needed.

The product catalogue and inspection photos come from cnbuycha.com. Only public variant information is supplemented from the original Weidian listing. Image matching uses the shared public image fingerprints in this repository. The client searches source images and variants only.

The sitemap at /sitemap.xml contains every English product URL from the current index and all 24 localized navigation, category and editorial sets. Product translations are discoverable via hreflang. Refresh worker/paths.json alongside the visual manifest when catalogue membership changes. Run the verification script again after refreshing.

## Live image search and sitemap

This site reads the repository's existing hourly CNBuyCha publication
(`.github/workflows/ootdbuyfinds-site.yml`, minute 41 UTC). The producer checks
every catalogue page, retries failed URLs, and rotates older products. Product
paths and source photos come from cnbuycha.com. Only linked Weidian style
images are eligible alongside them. Legacy seller galleries are skipped.
No second database or duplicate crawler is needed.

The Worker checks for updates on demand after a 90-second cache period.
It validates the manifest and title digest before switching the sitemap and
search version. The bundled release is the outage fallback. The main sitemap
contains English product URLs and localized navigation, guides and categories.
The additional English field notes have a separate sitemap.

Run node build.mjs, node verify.mjs and node test-search.mjs. For the full
image signature test, also check out ootdbuyfinds-site/published,
oopbuysheethub-store/published, and cssbuychina-net/assets/visual-index/7996f0e6fed508e9
from this repository and run node test-feed.mjs. Keep the immutable shards.
