# kakobuyfinds.store
Cloudflare Worker for the apex domain with a www redirect. Entry point is production.js. Use npm install and npm run build for a standalone ESM script or npx wrangler deploy from this directory. Deployment is manual.

The live catalog, product images and QC data come from cnbuycha.com. quick.js provides an image search accelerator. The XML index at /sitemap.xml follows the live catalog count and includes localized landing pages and individual product URLs. No database binding required. GA4 is limited to the canonical hostname.
