# uidbuyspread.store

Run npm test before deploying. The standard release is npm run deploy with Wrangler authenticated to the domain owner. This serves the visual search index from Workers Assets.

For the Cloudflare dashboard build, run node dashboard.mjs $(git rev-parse HEAD) and node test-dashboard.mjs. Deploy dist/dashboard.mjs in the uidbuyspread-store editor. This variant embeds the sitemap and English HTML. It reads immutable public brand assets, translations, compiled client and image fingerprints from the pinned GitHub revision. Commit new client-release.js and other assets before updating the revision. Product requests go to cnbuycha. Disable workers.dev and use the two custom domains in wrangler.json.

The catalog map refreshes from the source XML with a checked-in fallback. extra49.bin adds fingerprints for new cover images. Run node build.mjs and copy dist/client-check.js to client-release.js before committing changes to the search interface.

The 6,961-product snapshot includes 597 added cover fingerprints. The UIDBuySpread Store image sync workflow checks the upstream XML at :17 and :47 UTC every hour. Each successful incremental descriptor is 32 bytes in auto49.bin on main. Keep that file independent from the immutable release. Do not regenerate paths.json without rebuilding the corresponding baseline. Invalid or missing photos are retried at the next check. Check X-Synced-Covers and X-Image-Features on /visual?v=sync49. A missing remote increment falls back to the built-in index without caching the incomplete response. Run node test-sync.mjs after the dashboard build.
