# BlackedOUT Boots

This project is isolated under blackedoutboots-store. The archive contains the static English site and 23 translation dictionaries from BootPress v6. Run `sh build.sh` here to verify and expand the bundle, apply production metadata and generate the sitemap. Publish via `npx wrangler deploy`. Only public/ is served.
The production Worker entry edge.js serves only this project’s public files from the blackedoutboots-store branch. worker.js is the standalone Workers Assets alternative.
