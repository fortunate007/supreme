const express = require('express');
const SITE = process.env.SITE_URL || 'https://supremeaccessories.com';
const PAGES = ['/', '/products.html', '/offers.html', '/faqs.html', '/contact.html', '/about.html'];
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
module.exports = function seo(getProductPaths) {
  const r = express.Router();
  r.use('/supreme-control-9x7k', (q, s, n) => { s.set('X-Robots-Tag', 'noindex, nofollow'); n(); });
  r.get('/robots.txt', (q, s) => s.type('text/plain').send('User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /cart.html\n\nSitemap: ' + SITE + '/sitemap.xml\n'));
  r.get('/sitemap.xml', async (q, s) => {
    let p = [...PAGES];
    try { if (getProductPaths) p = p.concat(await getProductPaths()); } catch (e) { console.error('sitemap:', e.message); }
    s.type('application/xml').send('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + p.map((x) => '  <url><loc>' + esc(SITE + x) + '</loc></url>').join('\n') + '\n</urlset>');
  });
  return r;
};
