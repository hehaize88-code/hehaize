# BBDBuy Sheet Hub

Production site https://bbdbuysheethub.site/en/

Use Node 22 or newer. From this folder run `node build.mjs && node verify.mjs` and deploy with `npx wrangler deploy`. The Worker uses no database. Both domains canonicalize to the HTTPS apex.

The source catalog is read live from cnbuycha.com. Only public option names, style photographs and SKU choices are supplemented from the linked Weidian listing. Update paths.json and the shared visual-index manifest in index.json when the source catalog changes. The sitemap is a single XML urlset with primary product URLs, all localized sections and primary pagination. Other languages are discoverable by hreflang.

Translations for editorial pages are gzipped JSON arrays in translations.json. Keep the order of savedLines in module.js when editing. Image similarity is evaluated locally in the browser against SHA-256 verified data. The GA4 stream and ownership verification tags are specific to this deployment.
