#!/usr/bin/env node

/**
 * Color Contrast Audit Script
 * 
 * Checks Tailwind color combinations against WCAG 2.1 AA/AAA standards
 * 
 * WCAG Requirements:
 * - AA Normal Text: 4.5:1
 * - AA Large Text: 3:1
 * - AAA Normal Text: 7:1
 * - AAA Large Text: 4.5:1
 * 
 * Usage: node scripts/check-color-contrast.js
 */

const fs = require('fs');
const path = require('path');

// Tailwind colors from config
const colors = {
  primary: {
    50: '#eff6ff',
    100: '#dbeafe',
    200: '#bfdbfe',
    300: '#93c5fd',
    400: '#60a5fa',
    500: '#3b82f6',
    600: '#2563eb',
    700: '#1d4ed8',
    800: '#1e40af',
    900: '#1e3a8a',
  },
  success: {
    500: '#22c55e',
    600: '#16a34a',
  },
  warning: {
    500: '#f59e0b',
    600: '#d97706',
  },
  danger: {
    500: '#ef4444',
    600: '#dc2626',
  },
  gray: {
    50: '#f9fafb',
    100: '#f3f4f6',
    200: '#e5e7eb',
    300: '#d1d5db',
    400: '#9ca3af',
    500: '#6b7280',
    600: '#4b5563',
    700: '#374151',
    800: '#1f2937',
    900: '#111827',
  },
  white: '#ffffff',
  black: '#000000',
};

/**
 * Convert hex to RGB
 */
function hexToRgb(hex) {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

/**
 * Calculate relative luminance
 */
function getLuminance(hex) {
  const rgb = hexToRgb(hex);
  if (!rgb) return 0;

  const rsRGB = rgb.r / 255;
  const gsRGB = rgb.g / 255;
  const bsRGB = rgb.b / 255;

  const r = rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
  const g = gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
  const b = bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);

  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Calculate contrast ratio
 */
function getContrastRatio(color1, color2) {
  const lum1 = getLuminance(color1);
  const lum2 = getLuminance(color2);
  const lighter = Math.max(lum1, lum2);
  const darker = Math.min(lum1, lum2);
  return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Check if contrast meets WCAG standards
 */
function checkContrast(ratio) {
  return {
    aa: ratio >= 4.5,
    aaLarge: ratio >= 3,
    aaa: ratio >= 7,
    aaaLarge: ratio >= 4.5,
  };
}

/**
 * Common color combinations used in the app
 */
const combinations = [
  // Primary on white
  { fg: colors.primary[500], bg: colors.white, use: 'Primary buttons, links' },
  { fg: colors.primary[600], bg: colors.white, use: 'Primary hover states' },
  { fg: colors.primary[700], bg: colors.white, use: 'Primary active states' },
  
  // Text on primary
  { fg: colors.white, bg: colors.primary[500], use: 'Primary button text' },
  { fg: colors.white, bg: colors.primary[600], use: 'Primary button hover text' },
  
  // Gray text on white
  { fg: colors.gray[600], bg: colors.white, use: 'Secondary text' },
  { fg: colors.gray[700], bg: colors.white, use: 'Body text' },
  { fg: colors.gray[900], bg: colors.white, use: 'Headings' },
  
  // Text on gray backgrounds
  { fg: colors.gray[900], bg: colors.gray[50], use: 'Text on light gray' },
  { fg: colors.gray[900], bg: colors.gray[100], use: 'Text on medium gray' },
  { fg: colors.white, bg: colors.gray[800], use: 'Text on dark gray' },
  { fg: colors.white, bg: colors.gray[900], use: 'Text on darkest gray' },
  
  // Status colors on white
  { fg: colors.success[600], bg: colors.white, use: 'Success text/icons' },
  { fg: colors.warning[600], bg: colors.white, use: 'Warning text/icons' },
  { fg: colors.danger[600], bg: colors.white, use: 'Error text/icons' },
  
  // Status backgrounds
  { fg: colors.white, bg: colors.success[600], use: 'Success buttons' },
  { fg: colors.white, bg: colors.warning[600], use: 'Warning buttons' },
  { fg: colors.white, bg: colors.danger[600], use: 'Error buttons' },
];

/**
 * Generate report
 */
function generateReport() {
  const issues = [];
  const passes = [];

  console.log('\n🎨 Checking color contrast ratios...\n');

  combinations.forEach((combo) => {
    const ratio = getContrastRatio(combo.fg, combo.bg);
    const standards = checkContrast(ratio);

    const result = {
      foreground: combo.fg,
      background: combo.bg,
      use: combo.use,
      ratio: ratio.toFixed(2),
      ...standards,
    };

    if (!standards.aa) {
      issues.push(result);
    } else {
      passes.push(result);
    }
  });

  // Generate markdown report
  let report = `# Color Contrast Accessibility Audit\n\n`;
  report += `**Generated:** ${new Date().toISOString()}\n\n`;
  report += `## Summary\n\n`;
  report += `- **Total Combinations:** ${combinations.length}\n`;
  report += `- **WCAG AA Pass:** ${passes.length}\n`;
  report += `- **WCAG AA Fail:** ${issues.length}\n`;
  report += `- **Pass Rate:** ${((passes.length / combinations.length) * 100).toFixed(1)}%\n\n`;

  if (issues.length > 0) {
    report += `## ❌ Failing Combinations (${issues.length})\n\n`;
    report += `| Foreground | Background | Ratio | AA | AAA | Usage |\n`;
    report += `|------------|------------|-------|----|----|-------|\n`;
    issues.forEach((issue) => {
      report += `| \`${issue.foreground}\` | \`${issue.background}\` | ${issue.ratio}:1 | ${issue.aa ? '✅' : '❌'} | ${issue.aaa ? '✅' : '❌'} | ${issue.use} |\n`;
    });
    report += `\n`;
  }

  report += `## ✅ Passing Combinations (${passes.length})\n\n`;
  report += `| Foreground | Background | Ratio | AA | AAA | Usage |\n`;
  report += `|------------|------------|-------|----|----|-------|\n`;
  passes.forEach((pass) => {
    report += `| \`${pass.foreground}\` | \`${pass.background}\` | ${pass.ratio}:1 | ${pass.aa ? '✅' : '❌'} | ${pass.aaa ? '✅' : '❌'} | ${pass.use} |\n`;
  });
  report += `\n`;

  report += `## WCAG Standards\n\n`;
  report += `- **AA (Normal Text):** 4.5:1 minimum\n`;
  report += `- **AA (Large Text):** 3:1 minimum (18pt+ or 14pt+ bold)\n`;
  report += `- **AAA (Normal Text):** 7:1 minimum (enhanced)\n`;
  report += `- **AAA (Large Text):** 4.5:1 minimum (enhanced)\n\n`;

  report += `## Recommendations\n\n`;
  if (issues.length > 0) {
    report += `### Failing Combinations\n\n`;
    issues.forEach((issue, index) => {
      report += `${index + 1}. **${issue.use}** (${issue.ratio}:1)\n`;
      report += `   - Current: ${issue.foreground} on ${issue.background}\n`;
      report += `   - Suggested: Use a darker shade for foreground or lighter shade for background\n\n`;
    });
  } else {
    report += `✅ All color combinations meet WCAG AA standards! Excellent work!\n\n`;
  }

  report += `## Testing Tools\n\n`;
  report += `- **WebAIM Contrast Checker:** https://webaim.org/resources/contrastchecker/\n`;
  report += `- **Contrast Ratio:** https://contrast-ratio.com/\n`;
  report += `- **Chrome DevTools:** Built-in contrast ratio in color picker\n`;
  report += `- **axe DevTools:** Browser extension for automated testing\n\n`;

  const outputFile = path.join(__dirname, '../COLOR_CONTRAST_AUDIT.md');
  fs.writeFileSync(outputFile, report);

  console.log(`✅ Audit complete!`);
  console.log(`📊 Pass Rate: ${((passes.length / combinations.length) * 100).toFixed(1)}%`);
  console.log(`✅ Passing: ${passes.length}`);
  console.log(`❌ Failing: ${issues.length}`);
  console.log(`📄 Report saved to: ${outputFile}\n`);

  return issues.length;
}

// Run audit
const issueCount = generateReport();
process.exit(issueCount > 0 ? 1 : 0);

