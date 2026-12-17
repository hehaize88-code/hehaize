# uidbuyspread.store

Run npm test before deploying. The standard release is npm run deploy with Wrangler authenticated to the domain owner. This serves the visual search index from Workers Assets.

For the Cloudflare dashboard build, run node dashboard.mjs 2a13f05209c2ee9adc457834f25ce3267db8938e and node test-dashboard.mjs. Deploy dist/dashboard.mjs in the uidbuyspread-store editor. This variant embeds the sitemap and English HTML. It reads immutable public brand assets, translations, compiled client and image fingerprints from the pinned GitHub revision. Commit new client-release.js and other assets before updating the revision. Product requests go to cnbuycha. Disable workers.dev and use the two custom domains in wrangler.json.
