#!/usr/bin/env node








const sharp = require("sharp");
const fs = require("fs").promises;
const path = require("path");


sharp.cache(false);
sharp.concurrency(1);

const PUBLIC_DIR = path.join(process.cwd(), "public");
const BACKUP_DIR = path.join(PUBLIC_DIR, "_originals");


const SIZE_THRESHOLD = 1024 * 1024;


const OPTIMIZATION_CONFIG = {

  large: {
    maxWidth: 1400,
    maxHeight: 1000,
    quality: 90,
    format: "webp"
  },

  medium: {
    maxWidth: 1000,
    maxHeight: 800,
    quality: 92,
    format: "webp"
  },

  small: {
    maxWidth: 600,
    maxHeight: 600,
    quality: 95,
    format: "webp"
  }
};


const IMAGE_CATEGORIES = {

  "mobile-img-1.png": "large",
  "mobile-img.png": "large",
  "whale-3.png": "large",
  "ipad.png": "large",
  "pricing-herobanner.png": "large",
  "second-herobanner-1.png": "large",


  "blue-meme-4.png": "medium",
  "whale-1.png": "medium",
  "pop-up-mobile.png": "medium",
  "price-treasure.png": "medium",
  "favicon.png": "medium",
  "alert-meme-pause.png": "medium",
  "alert-whale.png": "medium",
  "blue-mem-3.png": "medium",


  "price-1.png": "small",
  "price-shrimp.png": "small",
  "blue-meme-2.png": "small",
  "alert-bubble.png": "small",
  "blue-meme.png": "small",
  "eth.png": "small",
  "tether.png": "small",
  "lock.png": "small",
  "lock-black.png": "small",
  "warning.png": "small"
};

async function createBackupDir() {
  try {
    await fs.access(BACKUP_DIR);
    console.log("📁 Backup directory already exists");
  } catch {
    await fs.mkdir(BACKUP_DIR, { recursive: true });
    console.log("📁 Created backup directory");
  }
}

async function getFileSize(filePath) {
  try {
    const stats = await fs.stat(filePath);
    return stats.size;
  } catch {
    return 0;
  }
}

async function formatFileSize(bytes) {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
}

async function optimizeImage(inputPath, outputPath, config) {
  try {
    const originalSize = await getFileSize(inputPath);

    if (originalSize < SIZE_THRESHOLD) {
      console.log(
        `⏭️  Skipping ${path.basename(inputPath)} (${await formatFileSize(originalSize)} - below threshold)`
      );
      return false;
    }

    console.log(
      `🔄 Optimizing ${path.basename(inputPath)} (${await formatFileSize(originalSize)})...`
    );


    const image = sharp(inputPath, {
      limitInputPixels: false,
      sequentialRead: true
    });

    await image.
    resize(config.maxWidth, config.maxHeight, {
      fit: "inside",
      withoutEnlargement: true
    }).
    webp({ quality: config.quality }).
    toFile(outputPath);

    const optimizedSize = await getFileSize(outputPath);
    const savings = (
    (originalSize - optimizedSize) / originalSize *
    100).
    toFixed(1);

    console.log(
      `✅ ${path.basename(inputPath)} → ${path.basename(outputPath)}`
    );
    console.log(
      `   ${await formatFileSize(originalSize)} → ${await formatFileSize(optimizedSize)} (${savings}% reduction)`
    );

    return true;
  } catch (error) {
    console.error(
      `❌ Error optimizing ${path.basename(inputPath)}:`,
      error.message
    );
    return false;
  }
}

async function backupOriginal(filePath) {
  const fileName = path.basename(filePath);
  const backupPath = path.join(BACKUP_DIR, fileName);

  try {
    await fs.copyFile(filePath, backupPath);
    console.log(`💾 Backed up ${fileName}`);
  } catch (error) {
    console.error(`❌ Error backing up ${fileName}:`, error.message);
  }
}

async function main() {
  console.log("🚀 Starting StackSats Image Optimization...\n");

  try {
    await createBackupDir();

    let totalOriginalSize = 0;
    let totalOptimizedSize = 0;
    let optimizedCount = 0;

    for (const [fileName, category] of Object.entries(IMAGE_CATEGORIES)) {
      const inputPath = path.join(PUBLIC_DIR, fileName);
      const outputPath = path.join(
        PUBLIC_DIR,
        fileName.replace(".png", ".webp")
      );
      const config = OPTIMIZATION_CONFIG[category];

      try {
        await fs.access(inputPath);

        const originalSize = await getFileSize(inputPath);
        totalOriginalSize += originalSize;


        await backupOriginal(inputPath);


        const wasOptimized = await optimizeImage(inputPath, outputPath, config);

        if (wasOptimized) {
          const optimizedSize = await getFileSize(outputPath);
          totalOptimizedSize += optimizedSize;
          optimizedCount++;
        }

        console.log("");
      } catch (error) {
        if (error.code === "ENOENT") {
          console.log(`⚠️  ${fileName} not found, skipping...`);
        } else {
          console.error(`❌ Error processing ${fileName}:`, error.message);
        }
      }
    }


    console.log("📊 OPTIMIZATION SUMMARY:");
    console.log(`   Images optimized: ${optimizedCount}`);
    console.log(
      `   Total original size: ${await formatFileSize(totalOriginalSize)}`
    );
    console.log(
      `   Total optimized size: ${await formatFileSize(totalOptimizedSize)}`
    );

    if (totalOriginalSize > 0) {
      const totalSavings = (
      (totalOriginalSize - totalOptimizedSize) / totalOriginalSize *
      100).
      toFixed(1);
      console.log(`   Total savings: ${totalSavings}%`);
      console.log(
        `   Space saved: ${await formatFileSize(totalOriginalSize - totalOptimizedSize)}`
      );
    }

    console.log("\n🎉 Optimization complete!");
    console.log("\n📝 Next steps:");
    console.log("   1. Update your components to use .webp extensions");
    console.log("   2. Test your app to ensure all images load correctly");
    console.log("   3. Original files are backed up in public/_originals/");
  } catch (error) {
    console.error("❌ Optimization failed:", error.message);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { main };