#!/usr/bin/env node
'use strict';

/**
 * Download image URLs referenced in a Divi 5 portability JSON and embed them
 * as base64 records in the top-level `images` map so Divi's importer can
 * sideload them into the WordPress media library.
 *
 * Usage: node scripts/embed-images.js <layout.json> [--dry-run]
 */

const fs = require('fs');
const path = require('path');
const https = require('https');
const http = require('http');

const IMAGE_EXT = /\.(?:png|jpe?g|gif|webp|svg|avif|bmp|ico)(?:\?[^"'\\\s]*)?$/i;
const ABSOLUTE_URL = /https?:\/\/[^\s"'\\<>]+/gi;
const IMG_SRC = /<img\b[^>]*\bsrc\s*=\s*["'](https?:\/\/[^"']+)["']/gi;

function collectContentStrings(document) {
  const strings = [];
  if (!document.data || typeof document.data !== 'object') return strings;
  for (const value of Object.values(document.data)) {
    if (typeof value === 'string') strings.push(value);
    else if (value && typeof value.post_content === 'string') strings.push(value.post_content);
  }
  return strings;
}

function walkForUrlFields(value, urls) {
  if (Array.isArray(value)) {
    value.forEach((item) => walkForUrlFields(item, urls));
    return;
  }
  if (!value || typeof value !== 'object') return;
  for (const [key, child] of Object.entries(value)) {
    if (typeof child === 'string' && /^https?:\/\//i.test(child)) {
      if (key === 'src' || key === 'url' || IMAGE_EXT.test(child)) {
        urls.add(child);
      }
    } else {
      walkForUrlFields(child, urls);
    }
  }
}

function extractImageUrls(content) {
  const urls = new Set();
  let match;

  IMG_SRC.lastIndex = 0;
  while ((match = IMG_SRC.exec(content)) !== null) {
    urls.add(match[1]);
  }

  ABSOLUTE_URL.lastIndex = 0;
  while ((match = ABSOLUTE_URL.exec(content)) !== null) {
    const url = match[0].replace(/[),.;]+$/, '');
    if (IMAGE_EXT.test(url)) urls.add(url);
  }

  const tokenPattern = /<!--\s*wp:(divi\/[a-z0-9-]+)([\s\S]*?)-->/gi;
  while ((match = tokenPattern.exec(content)) !== null) {
    let tail = match[2].trim();
    if (tail.endsWith('/')) tail = tail.slice(0, -1).trim();
    if (!tail) continue;
    try {
      walkForUrlFields(JSON.parse(tail), urls);
    } catch {
      // Ignore malformed attrs; validator covers that separately.
    }
  }

  return urls;
}

function download(url) {
  return new Promise((resolve, reject) => {
    const client = url.startsWith('https:') ? https : http;
    const request = client.get(url, { timeout: 30000 }, (response) => {
      const { statusCode, headers } = response;
      if (statusCode >= 300 && statusCode < 400 && headers.location) {
        response.resume();
        resolve(download(new URL(headers.location, url).toString()));
        return;
      }
      if (statusCode !== 200) {
        response.resume();
        reject(new Error(`HTTP ${statusCode} for ${url}`));
        return;
      }
      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => resolve(Buffer.concat(chunks)));
      response.on('error', reject);
    });
    request.on('timeout', () => {
      request.destroy(new Error(`Timeout downloading ${url}`));
    });
    request.on('error', reject);
  });
}

async function embedImages(file, { dryRun = false } = {}) {
  const absolute = path.resolve(file);
  const document = JSON.parse(fs.readFileSync(absolute, 'utf8'));
  if (!document.images || typeof document.images !== 'object' || Array.isArray(document.images)) {
    document.images = {};
  }

  const urls = new Set();
  for (const content of collectContentStrings(document)) {
    extractImageUrls(content).forEach((url) => urls.add(url));
  }

  const sorted = [...urls].sort();
  const report = {
    source: absolute,
    discovered: sorted.length,
    alreadyEmbedded: 0,
    downloaded: 0,
    failed: [],
    dryRun,
  };

  for (const url of sorted) {
    const existing = document.images[url];
    if (
      existing
      && typeof existing === 'object'
      && typeof existing.encoded === 'string'
      && existing.encoded.length > 0
    ) {
      report.alreadyEmbedded += 1;
      continue;
    }
    if (dryRun) {
      report.downloaded += 1;
      continue;
    }
    try {
      const buffer = await download(url);
      document.images[url] = {
        encoded: buffer.toString('base64'),
        url,
        id: 0,
      };
      report.downloaded += 1;
      process.stderr.write(`Embedded ${url} (${buffer.length} bytes)\n`);
    } catch (error) {
      report.failed.push({ url, message: error.message });
      process.stderr.write(`FAILED ${url}: ${error.message}\n`);
    }
  }

  if (!dryRun) {
    fs.writeFileSync(absolute, `${JSON.stringify(document, null, 2)}\n`);
  }

  report.embeddedTotal = Object.keys(document.images).length;
  report.bytes = dryRun ? null : fs.statSync(absolute).size;
  return report;
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const dryRun = args.includes('--dry-run');
  const file = args.find((arg) => !arg.startsWith('--'));
  if (!file) {
    console.error('Usage: node scripts/embed-images.js <layout.json> [--dry-run]');
    process.exitCode = 2;
  } else {
    embedImages(file, { dryRun })
      .then((report) => {
        console.log(JSON.stringify(report, null, 2));
        if (report.failed.length) process.exitCode = 1;
      })
      .catch((error) => {
        console.error(error.message || error);
        process.exitCode = 1;
      });
  }
}

module.exports = { embedImages, extractImageUrls };
