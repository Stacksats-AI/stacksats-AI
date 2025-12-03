const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const inputFile = path.join(__dirname, "public", "favicon.png");
const outputDir = path.join(__dirname, "public");

const sizes = [72, 96, 128, 144, 152, 192, 384, 512];

async function generateIcons() {
  try {
    // Check if input file exists
    if (!fs.existsSync(inputFile)) {
      console.error("favicon.png not found in public directory");
      return;
    }

    console.log("Generating PWA icons from favicon.png...");

    for (const size of sizes) {
      const outputFile = path.join(outputDir, `icon-${size}x${size}.png`);

      await sharp(inputFile)
        .resize(size, size, {
          fit: "contain",
          background: { r: 0, g: 43, b: 78, alpha: 1 }, // #002b4e background
        })
        .png()
        .toFile(outputFile);

      console.log(`Generated: icon-${size}x${size}.png`);
    }

    console.log("All PWA icons generated successfully!");
  } catch (error) {
    console.error("Error generating icons:", error);
  }
}

generateIcons();
