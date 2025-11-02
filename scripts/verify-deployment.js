#!/usr/bin/env node

/**
 * Script de verificación pre-deployment
 * Verifica que todas las mejoras críticas estén implementadas
 */

const fs = require('fs');
const path = require('path');

console.log('\n🔍 VERIFICACIÓN PRE-DEPLOYMENT - Tercer Tiempo FC\n');
console.log('='.repeat(60));

const checks = [];

// 1. Verificar archivos críticos
console.log('\n📁 Verificando archivos críticos...\n');

const criticalFiles = [
  { path: 'src/components/ExitIntent.js', name: 'Exit Intent Modal' },
  { path: 'src/hooks/useExitIntent.js', name: 'Exit Intent Hook' },
  { path: 'src/components/InstallPWA.js', name: 'Install PWA Banner' },
  { path: 'src/utils/pwa.js', name: 'PWA Utilities' },
  { path: 'public/service-worker.js', name: 'Service Worker' },
  { path: 'public/manifest.json', name: 'PWA Manifest' },
  { path: 'scripts/analyze-bundle.js', name: 'Bundle Analyzer' },
  { path: 'MEJORAS_IMPLEMENTADAS.md', name: 'Documentación Mejoras' },
];

criticalFiles.forEach(({ path: filePath, name }) => {
  const exists = fs.existsSync(path.join(__dirname, '..', filePath));
  const status = exists ? '✅' : '❌';
  console.log(`  ${status} ${name.padEnd(35)} ${filePath}`);
  checks.push({ name, status: exists });
});

// 2. Verificar manifest.json
console.log('\n🎨 Verificando PWA Manifest...\n');

try {
  const manifestPath = path.join(__dirname, '../public/manifest.json');
  const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
  
  const manifestChecks = [
    { key: 'short_name', expected: 'Tercer Tiempo FC', value: manifest.short_name },
    { key: 'theme_color', expected: '#2D5A3D', value: manifest.theme_color },
    { key: 'display', expected: 'standalone', value: manifest.display },
  ];

  manifestChecks.forEach(({ key, expected, value }) => {
    const match = value === expected;
    const status = match ? '✅' : '⚠️';
    console.log(`  ${status} ${key.padEnd(20)} ${value || 'NO DEFINIDO'}`);
    checks.push({ name: `Manifest ${key}`, status: match });
  });
} catch (error) {
  console.log('  ❌ Error leyendo manifest.json');
  checks.push({ name: 'Manifest readable', status: false });
}

// 3. Verificar package.json scripts
console.log('\n📦 Verificando scripts npm...\n');

try {
  const packagePath = path.join(__dirname, '../package.json');
  const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
  
  const requiredScripts = [
    'analyze:bundle',
    'build',
    'test',
    'lint',
  ];

  requiredScripts.forEach((script) => {
    const exists = !!packageJson.scripts[script];
    const status = exists ? '✅' : '❌';
    console.log(`  ${status} ${script.padEnd(20)} ${exists ? 'Definido' : 'NO DEFINIDO'}`);
    checks.push({ name: `Script ${script}`, status: exists });
  });
} catch (error) {
  console.log('  ❌ Error leyendo package.json');
}

// 4. Verificar configuraciones críticas
console.log('\n⚙️  Verificando configuraciones...\n');

try {
  // Verificar index.html tiene Clarity placeholder
  const indexPath = path.join(__dirname, '../public/index.html');
  const indexContent = fs.readFileSync(indexPath, 'utf8');
  
  const hasClarity = indexContent.includes('CLARITY_PROJECT_ID');
  const hasGA4 = indexContent.includes('G-NT6WWSXQDR');
  const hasAdSense = indexContent.includes('ca-pub-7749305087095261');
  
  console.log(`  ${hasClarity ? '⚠️' : '✅'} Microsoft Clarity        ${hasClarity ? 'Requiere configurar ID' : 'Configurado'}`);
  console.log(`  ${hasGA4 ? '✅' : '❌'} Google Analytics 4     ${hasGA4 ? 'Configurado (G-NT6WWSXQDR)' : 'NO configurado'}`);
  console.log(`  ${hasAdSense ? '✅' : '❌'} Google AdSense         ${hasAdSense ? 'Configurado' : 'NO configurado'}`);
  
  checks.push({ name: 'GA4', status: hasGA4 });
  checks.push({ name: 'AdSense', status: hasAdSense });
} catch (error) {
  console.log('  ❌ Error verificando configuraciones');
}

// 5. Verificar build funciona
console.log('\n🏗️  Verificando build...\n');

const buildPath = path.join(__dirname, '../build');
const buildExists = fs.existsSync(buildPath);

if (buildExists) {
  const buildFiles = fs.readdirSync(buildPath);
  console.log(`  ✅ Build existe                (${buildFiles.length} archivos)`);
  
  const hasIndex = fs.existsSync(path.join(buildPath, 'index.html'));
  const hasServiceWorker = fs.existsSync(path.join(buildPath, 'service-worker.js'));
  
  console.log(`  ${hasIndex ? '✅' : '❌'} index.html             ${hasIndex ? 'Presente' : 'Faltante'}`);
  console.log(`  ${hasServiceWorker ? '✅' : '⚠️'} service-worker.js      ${hasServiceWorker ? 'Presente' : 'Debe copiarse en build'}`);
} else {
  console.log('  ⚠️  Build no existe             Ejecutar: npm run build');
}

// Resumen
console.log('\n' + '='.repeat(60));
console.log('\n📊 RESUMEN\n');

const total = checks.length;
const passed = checks.filter((c) => c.status).length;
const percentage = ((passed / total) * 100).toFixed(1);

console.log(`  Total checks: ${total}`);
console.log(`  Pasados: ${passed} (${percentage}%)`);
console.log(`  Fallados: ${total - passed}`);

console.log('\n');

if (percentage >= 90) {
  console.log('🎉 ¡EXCELENTE! El proyecto está listo para deployment.\n');
} else if (percentage >= 70) {
  console.log('⚠️  ATENCIÓN: Hay algunos issues menores. Review recomendado.\n');
} else {
  console.log('❌ CRÍTICO: Múltiples problemas detectados. No deployar aún.\n');
}

// Recordatorios
console.log('📝 RECORDATORIOS:\n');
console.log('  1. Configurar CLARITY_PROJECT_ID en public/index.html');
console.log('  2. Copiar service-worker.js a build/ manualmente');
console.log('  3. Verificar HTTPS en producción (requerido para PWA)');
console.log('  4. Testear instalación en mobile post-deploy');
console.log('  5. Ejecutar Lighthouse audit (meta: PWA score >90)');

console.log('\n' + '='.repeat(60) + '\n');

// Exit code
process.exit(percentage >= 90 ? 0 : 1);
