# VigorBuy Sheet Hub

Independent 24-language catalogue at https://vigorbuysheethub.site/. Deploy this folder with wrangler deploy. No database bindings. Product data is read from cnbuycha.com. Seller option images and SKU labels are resolved from linked Weidian products. The visual index is a local signature snapshot from 2026-11-22. Its product paths were compared with the 107 source pages on 2026-12-14. Rebuild signatures when the catalogue changes. Search files are processed in the browser.

Run node verify.mjs before release. Submit /sitemap.xml, which references the landing pages and the product sitemap for each language. Submit child maps separately only when necessary.
