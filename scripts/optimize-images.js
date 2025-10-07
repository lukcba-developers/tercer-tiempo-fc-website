#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const PUBLIC_DIR = path.join(__dirname, '..', 'public');
const IMAGE_DIRS = [
  'fotos-jugadores',
  'fotos-leyendas',
  'logos-sponsors',
  '', // root public dir
];

// Configuración de optimización
const OPTIMIZATION_CONFIG = {
  webp: {
    quality: 85,
    effort: 6,
  },
  jpeg: {
    quality: 85,
    progressive: true,
  },
  png: {
    quality: 85,
    compressionLevel: 9,
  },
};

async function optimizeImage(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  const fileName = path.basename(filePath, ext);
  const dirName = path.dirname(filePath);

  // Skip already optimized WebP files
  if (ext === '.webp') {
    console.log(`⏭️  Skipping WebP file: ${path.relative(PUBLIC_DIR, filePath)}`);
    return;
  }

  try {
    const image = sharp(filePath);
    const metadata = await image.metadata();

    console.log(`\n🖼️  Processing: ${path.relative(PUBLIC_DIR, filePath)}`);
    console.log(`   Original: ${metadata.format}, ${metadata.width}x${metadata.height}`);

    // Generate WebP version
    const webpPath = path.join(dirName, `${fileName}.webp`);
    await image
      .webp(OPTIMIZATION_CONFIG.webp)
      .toFile(webpPath);

    const webpStats = fs.statSync(webpPath);
    const originalStats = fs.statSync(filePath);
    const savings = ((1 - webpStats.size / originalStats.size) * 100).toFixed(1);

    console.log(`   ✅ WebP created: ${path.basename(webpPath)}`);
    console.log(`   💾 Size: ${(originalStats.size / 1024).toFixed(1)}KB → ${(webpStats.size / 1024).toFixed(1)}KB (${savings}% smaller)`);

    // Optimize original file in place
    if (ext === '.jpg' || ext === '.jpeg') {
      await image
        .jpeg(OPTIMIZATION_CONFIG.jpeg)
        .toFile(filePath + '.tmp');
      fs.renameSync(filePath + '.tmp', filePath);
      console.log(`   🔧 JPEG optimized`);
    } else if (ext === '.png') {
      await image
        .png(OPTIMIZATION_CONFIG.png)
        .toFile(filePath + '.tmp');
      fs.renameSync(filePath + '.tmp', filePath);
      console.log(`   🔧 PNG optimized`);
    }
  } catch (error) {
    console.error(`   ❌ Error processing ${filePath}:`, error.message);
  }
}

async function findAndOptimizeImages() {
  console.log('🚀 Starting image optimization...\n');

  let processedCount = 0;
  let totalOriginalSize = 0;
  let totalWebpSize = 0;

  for (const dir of IMAGE_DIRS) {
    const fullPath = path.join(PUBLIC_DIR, dir);

    if (!fs.existsSync(fullPath)) {
      continue;
    }

    const files = fs.readdirSync(fullPath);

    for (const file of files) {
      const filePath = path.join(fullPath, file);

      if (!fs.statSync(filePath).isFile()) {
        continue;
      }

      const ext = path.extname(file).toLowerCase();
      if (['.jpg', '.jpeg', '.png'].includes(ext)) {
        const originalStats = fs.statSync(filePath);
        totalOriginalSize += originalStats.size;

        await optimizeImage(filePath);

        const webpPath = filePath.replace(/\.(jpg|jpeg|png)$/i, '.webp');
        if (fs.existsSync(webpPath)) {
          const webpStats = fs.statSync(webpPath);
          totalWebpSize += webpStats.size;
        }

        processedCount++;
      }
    }
  }

  console.log('\n' + '='.repeat(60));
  console.log('✨ Optimization complete!');
  console.log(`📊 Processed: ${processedCount} images`);
  console.log(`💾 Total savings: ${(totalOriginalSize / 1024).toFixed(1)}KB → ${(totalWebpSize / 1024).toFixed(1)}KB`);
  console.log(`📉 Overall reduction: ${((1 - totalWebpSize / totalOriginalSize) * 100).toFixed(1)}%`);
  console.log('='.repeat(60));
}

// Run optimization
findAndOptimizeImages().catch(console.error);
