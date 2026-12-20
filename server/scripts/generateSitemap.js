const fs = require('node:fs');
const path = require('node:path');
const { sitemap } = require('../routes/searchPages');

// Static fallback intentionally lists only stable site pages. Production uses
// the live /search-pages/sitemap.xml rewrite for publishable, current listings.
const publicPath = path.resolve(__dirname, '../../client/public/sitemap.xml');
const distPath = path.resolve(__dirname, '../../client/dist/sitemap.xml');
const xml = sitemap([]);
fs.writeFileSync(publicPath, xml);
if (fs.existsSync(path.dirname(distPath))) fs.writeFileSync(distPath, xml);
