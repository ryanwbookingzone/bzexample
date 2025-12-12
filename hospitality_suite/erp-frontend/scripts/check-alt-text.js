#!/usr/bin/env node

/**
 * Alt Text Audit Script
 * 
 * Scans all TSX/JSX files for <img> tags without alt attributes
 * and generates a report of accessibility issues.
 * 
 * Usage: node scripts/check-alt-text.js
 */

const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, '../src');
const OUTPUT_FILE = path.join(__dirname, '../ALT_TEXT_AUDIT.md');

// Patterns to match
const IMG_TAG_PATTERN = /<img\s+[^>]*>/gi;
const ALT_ATTR_PATTERN = /alt=["'][^"']*["']/i;
const NEXT_IMAGE_PATTERN = /<Image\s+[^>]*>/gi;

const issues = [];
let totalImages = 0;
let imagesWithAlt = 0;

/**
 * Recursively scan directory for TSX/JSX files
 */
function scanDirectory(dir) {
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      // Skip node_modules, .next, etc.
      if (!['node_modules', '.next', 'dist', 'build'].includes(entry.name)) {
        scanDirectory(fullPath);
      }
    } else if (entry.isFile() && /\.(tsx|jsx)$/.test(entry.name)) {
      scanFile(fullPath);
    }
  }
}

/**
 * Scan individual file for images without alt text
 */
function scanFile(filePath) {
  const content = fs.readFileSync(filePath, 'utf8');
  const lines = content.split('\n');
  const relativePath = path.relative(SRC_DIR, filePath);

  // Check <img> tags
  const imgMatches = content.match(IMG_TAG_PATTERN) || [];
  imgMatches.forEach((imgTag) => {
    totalImages++;
    const lineNumber = findLineNumber(content, imgTag);
    
    if (ALT_ATTR_PATTERN.test(imgTag)) {
      imagesWithAlt++;
      // Check if alt is empty
      const altMatch = imgTag.match(/alt=["']([^"']*)["']/);
      if (altMatch && altMatch[1].trim() === '') {
        issues.push({
          file: relativePath,
          line: lineNumber,
          type: 'empty-alt',
          code: imgTag.trim(),
          severity: 'warning',
        });
      }
    } else {
      issues.push({
        file: relativePath,
        line: lineNumber,
        type: 'missing-alt',
        code: imgTag.trim(),
        severity: 'error',
      });
    }
  });

  // Check Next.js <Image> components
  const imageMatches = content.match(NEXT_IMAGE_PATTERN) || [];
  imageMatches.forEach((imageTag) => {
    totalImages++;
    const lineNumber = findLineNumber(content, imageTag);
    
    if (ALT_ATTR_PATTERN.test(imageTag)) {
      imagesWithAlt++;
      const altMatch = imageTag.match(/alt=["']([^"']*)["']/);
      if (altMatch && altMatch[1].trim() === '') {
        issues.push({
          file: relativePath,
          line: lineNumber,
          type: 'empty-alt',
          code: imageTag.trim(),
          severity: 'warning',
        });
      }
    } else {
      issues.push({
        file: relativePath,
        line: lineNumber,
        type: 'missing-alt',
        code: imageTag.trim(),
        severity: 'error',
      });
    }
  });
}

/**
 * Find line number of a string in content
 */
function findLineNumber(content, searchString) {
  const lines = content.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (lines[i].includes(searchString.substring(0, 50))) {
      return i + 1;
    }
  }
  return 0;
}

/**
 * Generate markdown report
 */
function generateReport() {
  const errors = issues.filter((i) => i.severity === 'error');
  const warnings = issues.filter((i) => i.severity === 'warning');
  
  const coverage = totalImages > 0 
    ? ((imagesWithAlt / totalImages) * 100).toFixed(1) 
    : 100;

  let report = `# Alt Text Accessibility Audit\n\n`;
  report += `**Generated:** ${new Date().toISOString()}\n\n`;
  report += `## Summary\n\n`;
  report += `- **Total Images:** ${totalImages}\n`;
  report += `- **Images with Alt Text:** ${imagesWithAlt}\n`;
  report += `- **Coverage:** ${coverage}%\n`;
  report += `- **Errors:** ${errors.length} (missing alt)\n`;
  report += `- **Warnings:** ${warnings.length} (empty alt)\n\n`;

  if (issues.length === 0) {
    report += `## ✅ All Good!\n\nAll images have proper alt text. Great job!\n\n`;
  } else {
    report += `## Issues Found\n\n`;

    if (errors.length > 0) {
      report += `### ❌ Missing Alt Text (${errors.length})\n\n`;
      errors.forEach((issue, index) => {
        report += `${index + 1}. **${issue.file}:${issue.line}**\n`;
        report += `   \`\`\`jsx\n   ${issue.code}\n   \`\`\`\n\n`;
      });
    }

    if (warnings.length > 0) {
      report += `### ⚠️ Empty Alt Text (${warnings.length})\n\n`;
      warnings.forEach((issue, index) => {
        report += `${index + 1}. **${issue.file}:${issue.line}**\n`;
        report += `   \`\`\`jsx\n   ${issue.code}\n   \`\`\`\n\n`;
      });
    }

    report += `## How to Fix\n\n`;
    report += `### Missing Alt Text\n`;
    report += `Add descriptive alt text that conveys the purpose of the image:\n\n`;
    report += `\`\`\`jsx\n`;
    report += `// Bad\n`;
    report += `<img src="/logo.png" />\n\n`;
    report += `// Good\n`;
    report += `<img src="/logo.png" alt="BookingZone - Hospitality Management" />\n`;
    report += `\`\`\`\n\n`;
    report += `### Empty Alt Text\n`;
    report += `Use empty alt for decorative images only:\n\n`;
    report += `\`\`\`jsx\n`;
    report += `// Decorative (OK)\n`;
    report += `<img src="/decoration.svg" alt="" />\n\n`;
    report += `// Functional (needs description)\n`;
    report += `<img src="/icon.svg" alt="User profile icon" />\n`;
    report += `\`\`\`\n\n`;
    report += `## Best Practices\n\n`;
    report += `1. **Be Descriptive:** Describe what the image shows and its purpose\n`;
    report += `2. **Be Concise:** Keep alt text under 125 characters when possible\n`;
    report += `3. **Avoid Redundancy:** Don't say "image of" or "picture of"\n`;
    report += `4. **Context Matters:** Consider surrounding text and purpose\n`;
    report += `5. **Decorative Images:** Use empty alt="" if image is purely decorative\n`;
    report += `6. **Complex Images:** Consider longer descriptions or aria-describedby\n\n`;
  }

  fs.writeFileSync(OUTPUT_FILE, report);
  console.log(`\n✅ Audit complete!`);
  console.log(`📊 Coverage: ${coverage}%`);
  console.log(`❌ Errors: ${errors.length}`);
  console.log(`⚠️  Warnings: ${warnings.length}`);
  console.log(`📄 Report saved to: ${OUTPUT_FILE}\n`);
}

// Run audit
console.log('🔍 Scanning for images without alt text...\n');
scanDirectory(SRC_DIR);
generateReport();

// Exit with error code if issues found
process.exit(issues.filter((i) => i.severity === 'error').length > 0 ? 1 : 0);

