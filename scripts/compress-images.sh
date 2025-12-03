#!/bin/bash

# Aggressive Image Compression Script
# This will compress the massive PNG files to reasonable sizes

cd "$(dirname "$0")/../public" || exit 1

echo "🗜️  Starting aggressive image compression..."
echo ""

# Check if ImageMagick is installed
if ! command -v convert &> /dev/null; then
    echo "❌ ImageMagick not installed. Installing via Homebrew..."
    brew install imagemagick
fi

# Backup originals (just in case)
mkdir -p ../backups/images
echo "📦 Creating backups..."

# Compress massive images (17MB, 15MB, 8.9MB, 8MB, 6MB)
IMAGES=(
    "mobile-img-1.png"
    "mobile-img.png"
    "setting-whale-2.png"
    "whale-3.png"
    "whale-1.png"
    "whale-cal.png"
)

for img in "${IMAGES[@]}"; do
    if [ -f "$img" ]; then
        echo "Processing $img..."
        
        # Backup original
        cp "$img" "../backups/images/${img}.backup"
        
        # Get original size
        original_size=$(du -h "$img" | cut -f1)
        
        # Aggressive compression:
        # 1. Resize to max 2000px width (mobile screens are max 428px)
        # 2. Convert to 75% quality
        # 3. Strip metadata
        # 4. Optimize PNG compression
        convert "$img" \
            -resize '2000x2000>' \
            -quality 75 \
            -strip \
            -define png:compression-level=9 \
            -define png:compression-strategy=1 \
            "${img}.tmp"
        
        # Replace original
        mv "${img}.tmp" "$img"
        
        # Get new size
        new_size=$(du -h "$img" | cut -f1)
        
        echo "  ✅ $img: $original_size → $new_size"
    fi
done

echo ""
echo "🎉 Compression complete!"
echo "💾 Originals backed up to: ../backups/images/"
echo ""
echo "Total sizes:"
ls -lh "${IMAGES[@]}" 2>/dev/null | awk '{print $9, $5}'
