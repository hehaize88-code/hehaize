# BLKOUT11

Production for https://blkout11.store/. The website serves server-rendered documents in 24 languages with a separate XML sitemap per language. English uses the root path. Site registration, posts and views use a dedicated D1 binding named DB. Displayed totals include labeled sample data by default. D1 stores only live views and comments.

Use Node 24. Install dependencies with npm install, then npm run build. Commit the generated pages and public files. To package the Worker set REV to the GitHub asset commit, GA to this domain's measurement ID, GOOGLE and BING to the HTML verification codes, then run node pack.cjs. Deploy index.mjs as an ES module with DB bound and both hostnames configured. Tables are created on first API access. No credentials belong in this repository.
