# OOTDBuy Finds

Production runs on the ootdbuyfinds-site Cloudflare Worker. Use Node 22 or later to run npm test. Publish worker.js as the ES module entry point. Both www and HTTP redirect to https://ootdbuyfinds.site/ using 308.

## Catalog and image search

The scheduled .github/workflows/ootdbuyfinds-site.yml action checks the complete cnbuycha.com catalog every hour at minute 41 UTC. It prioritizes new items, changed covers and unresolved photos. It revisits 48 older items on a rotating schedule. Only the linked public Weidian options supplement the source gallery. Neither a product database nor a user photo upload is needed.

The workflow commits the verified published directory together. catalog-paths.json drives sitemap.xml and new item routes. The bundled routes are a fallback for outages. Existing immutable shards are read from the original shared repository paths. New fingerprints and title files live in this site's published directory. The client checks integrity and matches only source and style records. Server caches may delay updates. The separate sitemap-field-notes.xml is unchanged.

Review pendingImageCount, retryPaths and unavailable in the published manifest after each run. SKU text links remain usable when original images return 404. sku-retry-20261230.csv records the initial broken references only. The live queue is published/unavailable.json. Restored images or changed URLs are picked up during a subsequent successful run.
