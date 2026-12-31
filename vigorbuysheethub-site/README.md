# VigorBuy Sheet Hub

Deploy this directory with Wrangler using field-entry.mjs. It wraps the original worker and serves the current image search client, multilingual search dialog, article pages and live sitemap routes. Deploying worker.mjs alone would restore a historical snapshot.

## Catalogue refresh

The shared CNBuyCha workflow in .github/workflows/ootdbuyfinds-site.yml is scheduled hourly at minute 41 UTC. It checks all listing pages, prioritizes new products and changed covers, retries failed images and revisits older detail pages in batches. It runs in the same GitHub repository as this site. No database or independent copy of product images is needed. Check the workflow runs if the data stops changing. GitHub may delay scheduled jobs.

The Worker checks published releases on demand with 90-second caching. Both title files and compressed shards use immutable public paths and are verified by digest. Only source photos and the linked Weidian style photos are ranked. Other legacy seller images in the shared files are excluded. Uploaded images are fingerprinted in the browser. The release pinned here provides fallback routes and metadata for 7,161 items if live manifests are unavailable. Immutable assets still require network access.

## Checks

Run node verify.mjs. Inspect /_visual/catalog-image-index.json for catalogCount, searchableImageCount, pendingImageCount and retryPaths. Refer to ootdbuyfinds-site/published/unavailable.json for failed original URLs. On 2026-12-31 twelve Weidian style photos for /accessories/1704.html returned HTTP 404. Affected model numbers were 4, 5, 9, 11, 12, 17, 18, 19, 25, 27, 28 and 30. Preserve SKU selections while waiting for the source to restore these files.

Submit /sitemap.xml to Google and Bing. It includes 24 product maps, /sitemap-pages.xml and /sitemap-field-notes.xml. The product maps follow the verified catalogue automatically.
