import fs from 'node:fs';
import path from 'node:path';
const root = process.cwd();
const urls = ['https://bakeunits.com/'];
for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
  if (entry.isDirectory() && entry.name !== 'scripts' && fs.existsSync(path.join(root, entry.name, 'index.html'))) {
    urls.push(`https://bakeunits.com/${entry.name}/`);
  }
}
const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${[...new Set(urls)].sort().map(url => `  <url><loc>${url}</loc></url>`).join('\n')}\n</urlset>\n`;
fs.writeFileSync(path.join(root, 'sitemap.xml'), xml);
console.log(`Generated sitemap.xml with ${urls.length} URLs`);
