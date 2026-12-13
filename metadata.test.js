const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');

test('sharing and indexing metadata points to the public portfolio', () => {
  const html = fs.readFileSync('index.html', 'utf8');
  const robots = fs.readFileSync('robots.txt', 'utf8');
  const sitemap = fs.readFileSync('sitemap.xml', 'utf8');
  assert.match(html, /rel="canonical" href="https:\/\/enterprise-ai-portfolio\.vercel\.app\//);
  assert.match(html, /property="og:image" content="https:\/\/enterprise-ai-portfolio\.vercel\.app\/social-preview\.png"/);
  assert.match(html, /linkedin\.com\/in\/harshald9922/);
  assert.match(robots, /Sitemap: https:\/\/enterprise-ai-portfolio\.vercel\.app\/sitemap\.xml/);
  assert.match(sitemap, /<loc>https:\/\/enterprise-ai-portfolio\.vercel\.app\/<\/loc>/);
  assert.ok(fs.statSync('social-preview.png').size > 0);
});
