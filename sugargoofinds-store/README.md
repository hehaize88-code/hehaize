# Sugargoo Finds

Production https://sugargoofinds.store/  
Root directory `sugargoofinds-store`. The Worker entry point is a standalone ES module including the compressed language resources and client application. No database, storage bindings or separate build. Run `npm test` and deploy using `npx wrangler deploy` from this directory with the correct Cloudflare account selected.

The catalog is fetched from cnbuycha.com. Weidian provides public variant data only. The image matcher reads catalog fingerprints maintained under cssbuychina-net in the same repository. The sitemap uses a verified snapshot of product paths for consistent crawler access. Refresh the path snapshot when the source adds or removes products. Keep the GA4 measurement ID exclusive to this domain.

Sitemap https://sugargoofinds.store/sitemap.xml
