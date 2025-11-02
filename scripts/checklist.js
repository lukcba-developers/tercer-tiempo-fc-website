#!/usr/bin/env node

/**
 * Checklist interactivo final antes de deployment
 */

const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n🎯 CHECKLIST FINAL PRE-DEPLOYMENT - Tercer Tiempo FC\n');
console.log('='.repeat(60));
console.log('\nResponde SÍ/NO a cada pregunta:\n');

const questions = [
  {
    id: 'clarity',
    text: '¿Configuraste Microsoft Clarity Project ID en public/index.html?',
    critical: false,
    hint: '(Opcional pero recomendado - línea 33)',
  },
  {
    id: 'build',
    text: '¿Ejecutaste npm run build exitosamente?',
    critical: true,
    hint: 'Debe compilar sin errores',
  },
  {
    id: 'service_worker',
    text: '¿Verificaste que service-worker.js está en build/?',
    critical: true,
    hint: 'Debe existir build/service-worker.js',
  },
  {
    id: 'tests',
    text: '¿Los tests pasan correctamente?',
    critical: true,
    hint: 'npm test debe pasar',
  },
  {
    id: 'git',
    text: '¿Hiciste commit de todos los cambios?',
    critical: true,
    hint: 'git status debe estar limpio',
  },
  {
    id: 'env',
    text: '¿Verificaste las variables de entorno necesarias?',
    critical: false,
    hint: 'Instagram token si está configurado',
  },
  {
    id: 'docs',
    text: '¿Revisaste la documentación de deployment?',
    critical: false,
    hint: 'docs/DEPLOYMENT_STEP_BY_STEP.md',
  },
  {
    id: 'backup',
    text: '¿Tienes backup del sitio actual en producción?',
    critical: true,
    hint: 'Por si necesitas rollback',
  },
];

const answers = {};
let currentIndex = 0;

function askQuestion() {
  if (currentIndex >= questions.length) {
    showResults();
    return;
  }

  const q = questions[currentIndex];
  const marker = q.critical ? '⚠️ ' : '📋 ';
  
  rl.question(
    `${marker}${currentIndex + 1}. ${q.text}\n   ${q.hint}\n   → `,
    (answer) => {
      const normalized = answer.trim().toLowerCase();
      answers[q.id] = ['si', 'sí', 's', 'yes', 'y'].includes(normalized);
      currentIndex++;
      console.log('');
      askQuestion();
    }
  );
}

function showResults() {
  console.log('='.repeat(60));
  console.log('\n📊 RESULTADOS\n');

  const critical = questions.filter(q => q.critical);
  const optional = questions.filter(q => !q.critical);

  const criticalPassed = critical.filter(q => answers[q.id]).length;
  const optionalPassed = optional.filter(q => answers[q.id]).length;

  console.log(`Críticos: ${criticalPassed}/${critical.length}`);
  console.log(`Opcionales: ${optionalPassed}/${optional.length}`);

  console.log('\n');

  // Show details
  questions.forEach((q, i) => {
    const status = answers[q.id] ? '✅' : '❌';
    const marker = q.critical ? '⚠️ ' : '   ';
    console.log(`${status} ${marker}${i + 1}. ${q.text}`);
  });

  console.log('\n' + '='.repeat(60));

  // Verdict
  const allCriticalPassed = critical.every(q => answers[q.id]);
  const allPassed = questions.every(q => answers[q.id]);

  console.log('\n');

  if (allPassed) {
    console.log('🎉 PERFECTO! Estás listo para deployment.\n');
    console.log('Próximos pasos:');
    console.log('  1. Ejecuta: npm run predeploy');
    console.log('  2. Luego deploy con tu método preferido');
    console.log('  3. Verifica en producción con Lighthouse\n');
    rl.close();
    process.exit(0);
  } else if (allCriticalPassed) {
    console.log('✅ Checks CRÍTICOS pasados. Puedes deployar.\n');
    console.log('⚠️  Algunos checks opcionales no pasaron:');
    
    optional.forEach(q => {
      if (!answers[q.id]) {
        console.log(`   - ${q.text}`);
      }
    });
    
    console.log('\nRecomendación: Completar opcionales, pero puedes deployar.\n');
    rl.close();
    process.exit(0);
  } else {
    console.log('❌ ATENCIÓN: Checks CRÍTICOS fallaron.\n');
    console.log('No se recomienda deployar. Corrige estos items:\n');
    
    critical.forEach(q => {
      if (!answers[q.id]) {
        console.log(`   ❌ ${q.text}`);
        console.log(`      ${q.hint}\n`);
      }
    });
    
    console.log('Una vez corregidos, ejecuta nuevamente este checklist.\n');
    rl.close();
    process.exit(1);
  }
}

// Start
askQuestion();
