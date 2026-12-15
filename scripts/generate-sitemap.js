import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const SITE_URL = 'https://skystay-flights.vercel.app';
const TODAY = new Date().toISOString().split('T')[0];

function extractMatches(filePath, regex) {
    const content = fs.readFileSync(filePath, 'utf8');
    const results = [];
    let match;
    while ((match = regex.exec(content)) !== null) {
        if (!results.includes(match[1])) {
            results.push(match[1]);
        }
    }
    return results;
}

const staticPages = [
    { path: '/', changefreq: 'daily', priority: '1.0' },
    { path: '/destinations', changefreq: 'weekly', priority: '0.9' },
    { path: '/deals', changefreq: 'daily', priority: '0.9' },
    { path: '/travel-hacks', changefreq: 'weekly', priority: '0.8' },
    { path: '/gallery', changefreq: 'weekly', priority: '0.7' },
    { path: '/about-us', changefreq: 'monthly', priority: '0.5' },
    { path: '/contact-us', changefreq: 'monthly', priority: '0.5' },
    { path: '/privacy-policy', changefreq: 'yearly', priority: '0.3' },
    { path: '/terms-of-service', changefreq: 'yearly', priority: '0.3' },
];

const destinationIds = extractMatches(
    path.join(__dirname, '../src/data/destinations.js'),
    /^\s*id:\s*['"]([^'"]+)['"]/gm
);

const dealSlugs = extractMatches(
    path.join(__dirname, '../src/data/seoPages.js'),
    /^\s*slug:\s*['"]([^'"]+)['"]/gm
);

const destinationEntries = destinationIds.map((id) => ({
    path: `/destinations/${id}`,
    changefreq: 'weekly',
    priority: '0.8',
}));

const dealEntries = dealSlugs.map((slug) => ({
    path: `/deals/${slug}`,
    changefreq: 'weekly',
    priority: '0.8',
}));

const allUrls = [...staticPages, ...destinationEntries, ...dealEntries];

const urlXml = allUrls
    .map(
        ({ path: routePath, changefreq, priority }) => `  <url>
    <loc>${SITE_URL}${routePath}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${changefreq}</changefreq>
    <priority>${priority}</priority>
  </url>`
    )
    .join('\n');

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlXml}
</urlset>
`;

const outputPath = path.join(__dirname, '../public/sitemap.xml');
fs.writeFileSync(outputPath, sitemap, 'utf8');
console.log(`Generated sitemap.xml with ${allUrls.length} URLs (${destinationIds.length} destinations, ${dealSlugs.length} deals)`);
