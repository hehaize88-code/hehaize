# OOTDBuy Finds

Production site at https://ootdbuyfinds.site/ using the Cloudflare Worker named ootdbuyfinds-site. The custom domains are the apex and www. The Worker redirects HTTP and www to HTTPS on the apex with status 308.

From this folder use Node 22 or later and run `npm test`. To publish using a Cloudflare login for the domain, run `npm run deploy`. The ES module worker.js contains the complete client, server and editorial copy.

The XML URL set at /sitemap.xml contains 6,364 unique product paths plus categories, localized entry points, guides and navigation pages. The route list is derived from all 107 source pages. After a catalog change refresh the embedded routes and routes.json in tandem and audit the shared search index before publishing. Product prices and galleries come from cnbuycha.com. Missing style attributes and images use the linked public Weidian listing. Only explicit inspection photos are shown as QC. No product database is needed.

Image search uses local browser matching against the owner repository's shared image fingerprints. The source and style entries are eligible, with seller galleries excluded. The selected query image stays on the device. Language and currency settings and favorite links persist in the browser.
