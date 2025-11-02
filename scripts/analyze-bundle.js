#!/usr/bin/env node

/**
 * Script para analizar el tamaño del bundle de producción
 * Ejecutar después de npm run build
 */

const fs = require('fs');
const path = require('path');

const buildDir = path.join(__dirname, '../build/static/js');
const cssDir = path.join(__dirname, '../build/static/css');

// Función para obtener tamaño en KB
const getFileSizeKB = (filePath) => {
  const stats = fs.statSync(filePath);
  return (stats.size / 1024).toFixed(2);
};

// Analizar archivos JS
console.log('\n📦 Análisis de Bundle - JavaScript\n');
console.log('=' .repeat(60));

if (fs.existsSync(buildDir)) {
  const jsFiles = fs.readdirSync(buildDir).filter((file) => file.endsWith('.js'));

  const filesSorted = jsFiles
    .map((file) => ({
      name: file,
      size: parseFloat(getFileSizeKB(path.join(buildDir, file))),
    }))
    .sort((a, b) => b.size - a.size);

  let totalSize = 0;

  filesSorted.forEach((file) => {
    console.log(`${file.name.padEnd(40)} ${file.size.toString().padStart(10)} KB`);
    totalSize += file.size;
  });

  console.log('=' .repeat(60));
  console.log(`TOTAL JS:${' '.repeat(32)} ${totalSize.toFixed(2)} KB\n`);
}

// Analizar archivos CSS
console.log('🎨 Análisis de Bundle - CSS\n');
console.log('=' .repeat(60));

if (fs.existsSync(cssDir)) {
  const cssFiles = fs.readdirSync(cssDir).filter((file) => file.endsWith('.css'));

  const filesSorted = cssFiles
    .map((file) => ({
      name: file,
      size: parseFloat(getFileSizeKB(path.join(cssDir, file))),
    }))
    .sort((a, b) => b.size - a.size);

  let totalSize = 0;

  filesSorted.forEach((file) => {
    console.log(`${file.name.padEnd(40)} ${file.size.toString().padStart(10)} KB`);
    totalSize += file.size;
  });

  console.log('=' .repeat(60));
  console.log(`TOTAL CSS:${' '.repeat(31)} ${totalSize.toFixed(2)} KB\n`);
}

// Recomendaciones
console.log('💡 Recomendaciones:\n');
console.log('  1. Archivos > 100KB deberían ser code-splitted');
console.log('  2. Lazy load componentes que no se usan en la primera pantalla');
console.log('  3. Verificar imports innecesarios de bibliotecas grandes');
console.log('  4. Considerar tree-shaking para dependencias no utilizadas\n');
