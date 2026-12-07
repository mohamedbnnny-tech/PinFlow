import fs from 'fs';
import path from 'path';
import { GoogleGenAI } from '@google/genai';

const SITE_URL = (process.env.SITE_URL || 'https://pages.dev').replace(/\/$/, '');
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;
const INDEXNOW_KEY = process.env.INDEXNOW_KEY;

const MODEL_FALLBACKS = ['gemini-3.5-flash-lite', 'gemini-3.8-flash'];
const DAILY_TARGET = 2;
const MAX_TOTAL_PAGES = 1000;

const DATA_FILE = path.join(process.cwd(), 'src/data/seoPages.json');
const SITEMAP_FILE = path.join(process.cwd(), 'public/sitemap.xml');
const RSS_FILE = path.join(process.cwd(), 'public/rss.xml');

if (!GEMINI_API_KEY) {
  console.error('Missing GEMINI_API_KEY');
  process.exit(1);
}

const ai = new GoogleGenAI({ apiKey: GEMINI_API_KEY });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function ensureDirs() {
  fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true });
  fs.mkdirSync(path.dirname(SITEMAP_FILE), { recursive: true });
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, '[]', 'utf8');
  }
}

async function generateWithFallback(prompt) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    for (const model of MODEL_FALLBACKS) {
      try {
        const response = await ai.models.generateContent({
          model,
          contents: prompt,
          config: { responseMimeType: 'application/json' },
        });
        if (response && response.text) {
          return JSON.parse(response.text);
        }
      } catch (err) {
        console.warn(`Attempt ${attempt} - Model ${model} failed: ${err.message}`);
      }
    }
    if (attempt < 3) await sleep(5000 * attempt);
  }
  throw new Error('All Gemini fallback models failed after 3 attempts.');
}

async function pingIndexNow(urls) {
  if (!INDEXNOW_KEY || !urls.length) return;
  try {
    const host = new URL(SITE_URL).host;
    const res = await fetch('https://indexnow.org', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        host,
        key: INDEXNOW_KEY,
        keyLocation: `${SITE_URL}/${INDEXNOW_KEY}.txt`,
        urlList: urls,
      }),
    });
    console.log(`IndexNow status: ${res.status}`);
  } catch (err) {
    console.warn(`IndexNow ping error: ${err.message}`);
  }
}

function updateSitemapAndRss(pages) {
  const now = new Date().toISOString();
  const allUrls = [
    `${SITE_URL}/`,
    ...pages.map((p) => `${SITE_URL}/download/${p.slug}`),
  ];

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://sitemaps.org">
${allUrls
  .map(
    (u) => `  <url>
    <loc>${u}</loc>
    <lastmod>${now}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${u === `${SITE_URL}/` ? '1.0' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  fs.writeFileSync(SITEMAP_FILE, sitemap, 'utf8');

  const latest = pages.slice(-20).reverse();
  const rss = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
<channel>
  <title>PinFlow - Pinterest Video, Image &amp; GIF Downloader</title>
  <link>${SITE_URL}</link>
  <description>Save public Pinterest videos, Story Pins, GIFs, and 4K images instantly with PinFlow.</description>
${latest
  .map(
    (p) => `  <item>
    <title><![CDATA[${p.title}]]></title>
    <link>${SITE_URL}/download/${p.slug}</link>
    <description><![CDATA[${p.description}]]></description>
    <pubDate>${new Date(p.createdAt || now).toUTCString()}</pubDate>
  </item>`
  )
  .join('\n')}
</channel>
</rss>`;

  fs.writeFileSync(RSS_FILE, rss, 'utf8');
}

async function run() {
  ensureDirs();
  const existing = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
  if (existing.length >= MAX_TOTAL_PAGES) {
    console.log('Max total pages reached.');
    return;
  }

  const existingSlugs = new Set(existing.map((p) => p.slug));
  const prompt = `Generate ${DAILY_TARGET} unique, brand-safe SEO landing pages for "PinFlow", a free online Pinterest video, Story Pin, GIF, and HD image downloader (${SITE_URL}).
Avoid these existing slugs: ${Array.from(existingSlugs).slice(-30).join(', ')}.
Return a JSON array of objects with exact keys:
- "slug": lowercase URL slug (e.g. "download-pinterest-videos-iphone-4k")
- "title": SEO title under 65 chars mentioning PinFlow
- "h1": clear main heading
- "description": meta description under 155 chars
- "steps": array of 3 short step strings
- "faq": array of 2 objects with "q" and "a"`;

  const generated = await generateWithFallback(prompt);
  const addedUrls = [];

  for (const item of generated) {
    if (!item.slug || existingSlugs.has(item.slug)) continue;
    const cleanSlug = item.slug.toLowerCase().replace(/[^a-z0-9-]/g, '-').replace(/-+/g, '-');
    const pageObj = {
      ...item,
      slug: cleanSlug,
      createdAt: new Date().toISOString(),
    };
    existing.push(pageObj);
    existingSlugs.add(cleanSlug);
    addedUrls.push(`${SITE_URL}/download/${cleanSlug}`);
  }

  fs.writeFileSync(DATA_FILE, JSON.stringify(existing, null, 2), 'utf8');
  updateSitemapAndRss(existing);
  console.log(`Added ${addedUrls.length} pages. Total: ${existing.length}`);
  await pingIndexNow(addedUrls);
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
