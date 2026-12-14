# eastmallbuysheet.store

Cloudflare Workers Git project root: /eastmallbuysheet-store. Install dependencies with npm install. Build with npm run build, check with node test.mjs and publish with npx wrangler deploy. Only the apex and www of eastmallbuysheet.store are bound.

The worker reads catalog listings, prices and galleries from cnbuycha.com. Weidian supplies public variant information where absent. The build validates the owner repository's image fingerprints and publishes only source and style matches. Rebuild with an updated manifest and matching shards when the catalog changes. No visitor images leave the browser.

The XML sitemap index lists 24 language files. Each file contains 6,364 product paths and 30 other pages at release. Test URL counts when updating the source snapshots.
