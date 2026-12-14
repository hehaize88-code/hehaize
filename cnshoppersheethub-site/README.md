# CNShopper Sheet Hub

Production origin https://cnshoppersheethub.site/en/

Run `npm run build && node verify.mjs` with Node 22 or newer. Deploy from this folder using `npx wrangler deploy` with Cloudflare access to the two custom domains declared in wrangler.jsonc. The site is a server-rendered ES module Worker. No database bindings are needed.

The product catalogue and inspection photos come from cnbuycha.com. Only public variant information is supplemented from the original Weidian listing. Image matching uses the shared public image fingerprints in this repository. The client searches source images and variants only.

The sitemap at /sitemap.xml contains every English product URL from the current index and all 24 localized navigation, category and editorial sets. Product translations are discoverable via hreflang. Refresh worker/paths.json alongside the visual manifest when catalogue membership changes. Run the verification script again after refreshing.
