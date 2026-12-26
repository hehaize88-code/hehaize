# BlackedOUT Boots

This project is isolated under blackedoutboots-store. The archive contains the static English site and 23 translation dictionaries from BootPress v6. Run `sh build.sh` here to verify and expand the bundle, apply production metadata and generate the sitemap. Publish via `npx wrangler deploy`. Only public/ is served.
The production Worker entry edge.js serves only this project’s public files from the blackedoutboots-store branch. worker.js is the standalone Workers Assets alternative.

## Production release

The production Worker uses edge.js. The public/ directory is the expanded site. HTML comes from commit 16da064e8429203b517692ea4b8a232c091c9cb5, assets from df5a30e13b201b5e5592180043be5f6d642613fb. The Worker uses jsDelivr with a GitHub fallback. After changing files, commit them before pinning the new revision in edge.js and redeploying it. The standalone build script regenerates public/ from the bundled snapshot, descriptions.json and publish.py. Preserve manual changes before rebuilding.
