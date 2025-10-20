#!/usr/bin/env node
/*
  Simple image optimizer using sharp. Converts images to AVIF/WebP and writes multiple sizes.
  Usage: node scripts/optimize-images.js ./public/images/projects
*/
const fs = require('fs');
const path = require('path');

async function ensureSharp() {
  try { return require('sharp'); } catch (e) {
    console.error('sharp is not installed. Run: npm i -D sharp');
    process.exit(1);
  }
}

async function processDir(dir) {
  const sharp = await ensureSharp();
  const sizes = [480, 640, 800, 1200];
  const files = fs.readdirSync(dir).filter(f => /\.(png|jpe?g)$/i.test(f));

  for (const file of files) {
    const fp = path.join(dir, file);
    const { name, ext } = path.parse(fp);
    const img = sharp(fp);

    for (const w of sizes) {
      const outWebp = path.join(dir, `${name}-${w}.webp`);
      const outAvif = path.join(dir, `${name}-${w}.avif`);
      await img.resize(w).webp({ quality: 80 }).toFile(outWebp);
      await img.resize(w).avif({ quality: 60 }).toFile(outAvif);
      console.log('wrote', outWebp, outAvif);
    }
  }
}

const target = process.argv[2] || path.join(process.cwd(), 'public/images');
if (!fs.existsSync(target)) {
  console.error('Directory not found:', target);
  process.exit(1);
}
processDir(target).catch((e) => { console.error(e); process.exit(1); });
