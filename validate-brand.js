// Simple validation script to test brand management functionality
const fs = require('fs');
const path = require('path');

console.log('🔍 Validating Brand Management Implementation...\n');

// Check if brands directory exists
const brandsDir = path.join(__dirname, 'public', 'brands');
if (fs.existsSync(brandsDir)) {
  console.log('✅ Brands directory exists');
  
  // List brand files
  const files = fs.readdirSync(brandsDir).filter(f => f.endsWith('.json'));
  console.log(`✅ Found ${files.length} brand kit files:`);
  
  files.forEach(file => {
    try {
      const content = fs.readFileSync(path.join(brandsDir, file), 'utf-8');
      const brand = JSON.parse(content);
      console.log(`   - ${brand.displayName} (${brand.id})`);
    } catch (error) {
      console.log(`   ❌ Error reading ${file}: ${error.message}`);
    }
  });
} else {
  console.log('❌ Brands directory not found');
}

// Check if components exist
const components = [
  'src/components/brand/BrandManager.tsx',
  'src/components/brand/BrandKitForm.tsx',
  'src/components/brand/BrandKitCard.tsx',
  'src/components/brand/ConfirmDialog.tsx'
];

console.log('\n🔍 Checking components:');
components.forEach(comp => {
  if (fs.existsSync(path.join(__dirname, comp))) {
    console.log(`✅ ${comp}`);
  } else {
    console.log(`❌ ${comp}`);
  }
});

// Check API routes
const apiRoutes = [
  'src/app/api/brands/route.ts',
  'src/app/api/brands/[id]/route.ts'
];

console.log('\n🔍 Checking API routes:');
apiRoutes.forEach(route => {
  if (fs.existsSync(path.join(__dirname, route))) {
    console.log(`✅ ${route}`);
  } else {
    console.log(`❌ ${route}`);
  }
});

// Check brand manager page
const brandManagerPage = 'src/app/brand-manager/page.tsx';
if (fs.existsSync(path.join(__dirname, brandManagerPage))) {
  console.log(`✅ ${brandManagerPage}`);
} else {
  console.log(`❌ ${brandManagerPage}`);
}

console.log('\n🎉 Brand Management Implementation Validation Complete!');
console.log('\n📍 To access the brand management interface:');
console.log('   1. Make sure your dev server is running');
console.log('   2. Navigate to: http://localhost:3001/brand-manager');
console.log('   3. Or click "View Brand Manager" button on the home page');