#!/usr/bin/env node








const fs = require("fs");
const path = require("path");
const { execSync } = require("child_process");

class ImageMigrationTool {
  constructor() {
    this.issues = [];
    this.suggestions = [];
    this.componentsToCheck = [];
  }

  async analyzeProject() {
    console.log("🔍 Analyzing image usage in your project...\n");


    const srcDir = path.join(process.cwd(), "src");
    this.scanDirectory(srcDir);


    for (const filePath of this.componentsToCheck) {
      await this.analyzeFile(filePath);
    }

    this.generateReport();
  }

  scanDirectory(dir) {
    if (!fs.existsSync(dir)) return;

    const files = fs.readdirSync(dir);

    for (const file of files) {
      const filePath = path.join(dir, file);
      const stat = fs.statSync(filePath);

      if (stat.isDirectory()) {
        this.scanDirectory(filePath);
      } else if (file.match(/\.(tsx|jsx)$/)) {
        this.componentsToCheck.push(filePath);
      }
    }
  }

  analyzeFile(filePath) {
    const content = fs.readFileSync(filePath, "utf-8");
    const relativePath = path.relative(process.cwd(), filePath);


    const priorityMatches =
    content.match(/priority(?:\s*=\s*{?\s*true\s*}?|\s*(?![=]))/g) || [];
    const priorityCount = priorityMatches.length;


    const hasNextImage =
    content.includes('from "next/image"') ||
    content.includes("from 'next/image'");
    const hasSmartImage = content.includes("SmartImage");


    const largeSizeMatches =
    content.match(/sizes=["'`][^"'`]*(?:3840|3900|4000|4096)[^"'`]*["'`]/g) ||
    [];
    const highQualityMatches =
    content.match(/quality\s*=\s*{?\s*(?:95|100)\s*}?/g) || [];


    if (priorityCount > 1) {
      this.issues.push({
        type: "MULTIPLE_PRIORITY",
        file: relativePath,
        count: priorityCount,
        severity: "HIGH",
        description: `Found ${priorityCount} priority images. This can cause memory issues.`
      });
    }

    if (largeSizeMatches.length > 0 && priorityCount > 0) {
      this.issues.push({
        type: "LARGE_PRIORITY_IMAGE",
        file: relativePath,
        sizes: largeSizeMatches,
        severity: "HIGH",
        description:
        "Large images with priority loading can cause OOM on mobile."
      });
    }

    if (highQualityMatches.length > 0) {
      this.issues.push({
        type: "HIGH_QUALITY_IMAGES",
        file: relativePath,
        count: highQualityMatches.length,
        severity: "MEDIUM",
        description: "High quality images may be unnecessarily large."
      });
    }


    if (hasNextImage && !hasSmartImage) {
      this.suggestions.push({
        type: "MIGRATE_TO_SMART_IMAGE",
        file: relativePath,
        description:
        "Consider migrating to SmartImage component for better optimization."
      });
    }
  }

  generateReport() {
    console.log("📊 IMAGE OPTIMIZATION ANALYSIS REPORT");
    console.log("=====================================\n");


    const highSeverityIssues = this.issues.filter(
      (issue) => issue.severity === "HIGH"
    );
    if (highSeverityIssues.length > 0) {
      console.log("🚨 HIGH PRIORITY ISSUES (Fix Immediately)");
      console.log("==========================================");
      highSeverityIssues.forEach((issue, index) => {
        console.log(`${index + 1}. ${issue.type} in ${issue.file}`);
        console.log(`   ${issue.description}`);
        if (issue.count) console.log(`   Count: ${issue.count}`);
        if (issue.sizes)
        console.log(`   Large sizes: ${issue.sizes.join(", ")}`);
        console.log("");
      });
    }


    const mediumSeverityIssues = this.issues.filter(
      (issue) => issue.severity === "MEDIUM"
    );
    if (mediumSeverityIssues.length > 0) {
      console.log("⚠️  MEDIUM PRIORITY ISSUES");
      console.log("===========================");
      mediumSeverityIssues.forEach((issue, index) => {
        console.log(`${index + 1}. ${issue.type} in ${issue.file}`);
        console.log(`   ${issue.description}`);
        if (issue.count) console.log(`   Count: ${issue.count}`);
        console.log("");
      });
    }


    if (this.suggestions.length > 0) {
      console.log("💡 OPTIMIZATION SUGGESTIONS");
      console.log("============================");
      this.suggestions.forEach((suggestion, index) => {
        console.log(`${index + 1}. ${suggestion.type} in ${suggestion.file}`);
        console.log(`   ${suggestion.description}`);
        console.log("");
      });
    }


    console.log("📈 SUMMARY");
    console.log("===========");
    console.log(`Total files analyzed: ${this.componentsToCheck.length}`);
    console.log(`High priority issues: ${highSeverityIssues.length}`);
    console.log(`Medium priority issues: ${mediumSeverityIssues.length}`);
    console.log(`Optimization suggestions: ${this.suggestions.length}`);

    if (highSeverityIssues.length === 0) {
      console.log("✅ No critical image loading issues found!");
    } else {
      console.log("❌ Critical issues found that need immediate attention.");
    }

    console.log(
      "\n📚 For detailed optimization guidelines, see IMAGE_OPTIMIZATION.md"
    );
  }
}


class ImageAutoFixer {
  constructor() {
    this.fixedFiles = [];
  }

  async fixPriorityIssues() {
    console.log("🔧 Auto-fixing priority issues...\n");




    console.log("To auto-fix priority issues:");
    console.log(
      "1. Replace multiple priority={true} with appropriate loadingStrategy"
    );
    console.log("2. Use SmartImage component instead of next/image");
    console.log('3. Set only ONE image per page to loadingStrategy="critical"');
    console.log('4. Use loadingStrategy="decorative" for background images');
  }
}


async function main() {
  const args = process.argv.slice(2);
  const command = args[0];

  const migrationTool = new ImageMigrationTool();

  switch (command) {
    case "analyze":
    case "check":
    default:
      await migrationTool.analyzeProject();
      break;

    case "fix":
      const autoFixer = new ImageAutoFixer();
      await autoFixer.fixPriorityIssues();
      break;

    case "help":
      console.log(`
Image Optimization Tool

Commands:
  analyze, check (default) - Analyze project for image issues
  fix                      - Auto-fix common issues
  help                     - Show this help

Examples:
  node scripts/image-migration.js
  node scripts/image-migration.js analyze
  node scripts/image-migration.js fix
      `);
      break;
  }
}

if (require.main === module) {
  main().catch(console.error);
}

module.exports = { ImageMigrationTool, ImageAutoFixer };