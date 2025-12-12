const fs = require('fs');
const path = require('path');
const glob = require('glob');

// Find all files with ModuleComingSoon
const files = [
  'src/app/assets/page.tsx',
  'src/app/attendance/page.tsx',
  'src/app/bom/page.tsx',
  'src/app/customize/page.tsx',
  'src/app/data/page.tsx',
  'src/app/e-commerce/page.tsx',
  'src/app/email/page.tsx',
  'src/app/housekeeping/page.tsx',
  'src/app/integrations/page.tsx',
  'src/app/kds/page.tsx',
  'src/app/leads/page.tsx',
  'src/app/leave/page.tsx',
  'src/app/manufacturing/page.tsx',
  'src/app/print-designer/page.tsx',
  'src/app/production/page.tsx',
  'src/app/projects/page.tsx',
  'src/app/quality/page.tsx',
  'src/app/setup/page.tsx',
  'src/app/venue-map/page.tsx',
  'src/app/tasks/page.tsx',
  'src/app/users/page.tsx',
  'src/app/support/page.tsx',
  'src/app/website/page.tsx',
];

files.forEach(file => {
  try {
    let content = fs.readFileSync(file, 'utf8');
    
    // Extract the icon import
    const iconMatch = content.match(/import\s+{\s*(\w+)\s*}\s+from\s+['"]lucide-react['"]/);
    if (!iconMatch) {
      console.log(`Skipping ${file} - no icon import found`);
      return;
    }
    
    const iconName = iconMatch[1];
    
    // Fix the ModuleComingSoon call
    // First, fix any broken lines where description got merged with moduleName
    content = content.replace(
      /(<ModuleComingSoon[\s\S]*?moduleName="[^"]+")([a-z])/g,
      '$1\n      $2'
    );
    
    // Check if icon prop is missing
    if (!content.includes('icon={')) {
      // Add icon prop after <ModuleComingSoon
      content = content.replace(
        /<ModuleComingSoon\s+/,
        `<ModuleComingSoon\n      icon={${iconName}}\n      `
      );
    }
    
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Fixed ${file}`);
  } catch (error) {
    console.error(`Error fixing ${file}:`, error.message);
  }
});

console.log('Done!');

