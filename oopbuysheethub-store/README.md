# OopBuy Sheet Hub

Production host is https://oopbuysheethub.store/ with www redirected to the apex. Cloudflare Worker name is oopbuysheethub-store. Run Node 22 or newer in this folder. Run `node build.mjs && node check.mjs` before deployment. For a manual release run `npx wrangler deploy` in this directory with the correct Cloudflare account selected. The initial production release uses a direct Worker upload.

The catalog, product prices, detail photos and warehouse photos come from CNBuyCha. Only public variant information is supplemented from the original Weidian links. The browser matches images against the shared repository index. Its source and style filters exclude unrelated seller galleries. No product database is required.

The 24 language sitemaps use the URL-only manifest in src/sitemap-paths.json. Refresh it and the image index when the upstream catalog changes. Check the per-language count in check.mjs when refreshing. The XML index is served at /sitemap.xml. The GA4 measurement ID and public site ownership verification entries are in src/worker.js.
