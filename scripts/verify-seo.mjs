#!/usr/bin/env node
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const SITE_URL = 'https://xmdigitals.com';
const ROOT = process.argv[2] || 'dist/xmdigitals/browser';

const errors = [];
const warnings = [];

function walkIndexFiles(dir) {
  const files = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      files.push(...walkIndexFiles(path));
    } else if (entry.isFile() && entry.name === 'index.html') {
      files.push(path);
    }
  }
  return files;
}

function routeForFile(filePath) {
  const rel = relative(ROOT, filePath).split(sep).join('/');
  const dir = rel.includes('/') ? rel.slice(0, rel.lastIndexOf('/')) : '';
  return dir ? `/${dir}/` : '/';
}

function getTag(html, pattern) {
  const match = html.match(pattern);
  return match ? match[1] : null;
}

function collectSchemaUrls(value, out) {
  if (typeof value === 'string') {
    if (value.startsWith(SITE_URL)) out.push(value);
  } else if (Array.isArray(value)) {
    value.forEach(item => collectSchemaUrls(item, out));
  } else if (value && typeof value === 'object') {
    Object.values(value).forEach(item => collectSchemaUrls(item, out));
  }
}

for (const file of walkIndexFiles(ROOT)) {
  const route = routeForFile(file);
  const html = readFileSync(file, 'utf8');

  if (html.includes('<title>Redirecting</title>')) {
    errors.push(`${route}: prerendered file contains a redirecting stub`);
    continue;
  }

  if (!/<title>[^<]+<\/title>/.test(html)) {
    errors.push(`${route}: missing title`);
  }

  const robots = getTag(html, /<meta name="robots" content="([^"]*)"/);
  if (!robots) {
    errors.push(`${route}: missing robots meta`);
  }

  const isNoindex = robots?.includes('noindex');
  if (route === '/error-404/') {
    if (!isNoindex) errors.push(`${route}: expected noindex robots`);
  } else if (isNoindex) {
    errors.push(`${route}: unexpected noindex robots`);
  }

  if (!/<h1[^>]*>[\s\S]*?<\/h1>/.test(html)) {
    errors.push(`${route}: missing h1`);
  }
  if ((html.match(/<h1\b/g) || []).length !== 1) {
    errors.push(`${route}: expected exactly one h1`);
  }

  const canonical = getTag(html, /<link rel="canonical" href="([^"]*)"/);
  const ogUrl = getTag(html, /<meta property="og:url" content="([^"]*)"/);
  const ogImage = getTag(html, /<meta property="og:image" content="([^"]*)"/);
  const twitterImage = getTag(html, /<meta name="twitter:image" content="([^"]*)"/);

  for (const imageUrl of [ogImage, twitterImage]) {
    if (!imageUrl || !imageUrl.startsWith(SITE_URL)) continue;
    const imagePath = imageUrl.replace(SITE_URL, '').split('#')[0].split('?')[0];
    const imageFilePath = join(ROOT, imagePath.replace(/^\//, ''));
    if (!existsSync(imageFilePath)) {
      errors.push(`${route}: OG image does not exist: ${imageUrl}`);
    }
  }

  if (route !== '/error-404/') {
    if (!canonical) {
      errors.push(`${route}: missing canonical`);
    } else {
      if (!canonical.startsWith(SITE_URL)) errors.push(`${route}: canonical is not absolute`);
      if (!/[\/]$/.test(canonical)) errors.push(`${route}: canonical does not end with slash: ${canonical}`);
      if (ogUrl !== canonical) errors.push(`${route}: og:url does not match canonical (${ogUrl} vs ${canonical})`);
    }
  }

  if (route !== '/error-404/') {
    const ldScript = html.match(/<script id="xm-json-ld"[^>]*>([\s\S]*?)<\/script>/);
    if (!ldScript) {
      errors.push(`${route}: missing JSON-LD`);
    } else {
      try {
        const schema = JSON.parse(ldScript[1]);
        if (!Array.isArray(schema['@graph']) || schema['@graph'].length === 0) {
          errors.push(`${route}: JSON-LD has no @graph`);
        }
        const urls = [];
        collectSchemaUrls(schema, urls);
        for (const url of urls) {
          const withoutFragment = url.split('#')[0].split('?')[0];
          const path = withoutFragment.replace(SITE_URL, '');
          if (path !== '/' && path !== '' && !/\.[a-zA-Z0-9]+$/.test(path) && !path.endsWith('/')) {
            errors.push(`${route}: JSON-LD URL is not normalized: ${url}`);
          }
        }
      } catch {
        errors.push(`${route}: JSON-LD is not valid JSON`);
      }
    }
  }

  const hrefs = [...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(match => match[1]);
  for (const href of hrefs) {
    if (/^https?:\/\//i.test(href) || href.startsWith('mailto:') || href.startsWith('tel:') || href.startsWith('#')) continue;
    const clean = href.split(/[?#]/)[0];
    if (!clean) continue;
    if (/^\//.test(clean) && clean !== '/' && !/\.[a-zA-Z0-9]+$/.test(clean) && !clean.endsWith('/')) {
      errors.push(`${route}: internal link without trailing slash: ${href}`);
    }
  }
}

// Verify sitemap URLs and their matching prerendered files.
const sitemapPath = join(ROOT, 'sitemap.xml');
if (!readFileSync(sitemapPath, 'utf8')) {
  errors.push('sitemap.xml is missing or empty');
} else {
  const sitemap = readFileSync(sitemapPath, 'utf8');
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]);
  if (locs.length === 0) errors.push('sitemap.xml has no <loc> entries');
  for (const loc of locs) {
    if (!loc.startsWith(SITE_URL)) {
      errors.push(`sitemap: non-absolute URL: ${loc}`);
      continue;
    }
    const path = loc.replace(SITE_URL, '');
    if (!path.endsWith('/') || path === '') {
      errors.push(`sitemap: URL does not end with slash: ${loc}`);
    }
    if (path === '/error-404/') errors.push(`sitemap: should not list /error-404/`);
    const filePath = join(ROOT, path.replace(/^\//, ''), 'index.html');
    if (!existsSync(filePath)) {
      errors.push(`sitemap: URL has no prerendered index.html: ${loc}`);
      continue;
    }
    if (!readFileSync(filePath, 'utf8')) {
      errors.push(`sitemap: URL has no prerendered index.html: ${loc}`);
    }
  }
}

// Ensure every indexable prerendered page is present in sitemap (error-404 intentionally excluded).
if (readFileSync(sitemapPath, 'utf8')) {
  const sitemap = readFileSync(sitemapPath, 'utf8');
  const locs = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1]));
  for (const file of walkIndexFiles(ROOT)) {
    const route = routeForFile(file);
    if (route === '/error-404/') continue;
    if (!locs.has(`${SITE_URL}${route}`)) {
      errors.push(`indexable page not present in sitemap: ${route}`);
    }
  }
}

if (errors.length) {
  console.error('SEO verification failed:');
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`SEO verification passed for ${ROOT}`);
