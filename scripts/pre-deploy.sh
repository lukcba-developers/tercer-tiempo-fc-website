#!/bin/bash

#############################################
# Script de Pre-Deploy Automatizado
# Tercer Tiempo FC - PWA Complete
#############################################

echo ""
echo "🚀 TERCER TIEMPO FC - PRE-DEPLOY AUTOMATION"
echo "============================================"
echo ""

# Colors
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Counters
ERRORS=0
WARNINGS=0

#############################################
# 1. Clean previous builds
#############################################
echo "🧹 Paso 1: Limpiando builds anteriores..."
if [ -d "build" ]; then
  rm -rf build
  echo -e "${GREEN}✅ Build anterior eliminado${NC}"
else
  echo -e "${YELLOW}⚠️  No hay build anterior${NC}"
fi
echo ""

#############################################
# 2. Install dependencies (if needed)
#############################################
echo "📦 Paso 2: Verificando dependencias..."
if [ ! -d "node_modules" ]; then
  echo -e "${YELLOW}⚠️  Instalando dependencias...${NC}"
  npm install --legacy-peer-deps
else
  echo -e "${GREEN}✅ node_modules existe${NC}"
fi
echo ""

#############################################
# 3. Run linter
#############################################
echo "🔍 Paso 3: Ejecutando linter..."
npm run lint > /tmp/lint.log 2>&1
LINT_EXIT=$?

if [ $LINT_EXIT -eq 0 ]; then
  echo -e "${GREEN}✅ Linting pasó sin errores${NC}"
else
  WARNINGS=$((WARNINGS + 1))
  echo -e "${YELLOW}⚠️  Linting tiene warnings (revisar /tmp/lint.log)${NC}"
fi
echo ""

#############################################
# 4. Run tests
#############################################
echo "🧪 Paso 4: Ejecutando tests..."
npm test -- --watchAll=false --passWithNoTests > /tmp/tests.log 2>&1
TEST_EXIT=$?

if [ $TEST_EXIT -eq 0 ]; then
  PASSING=$(grep -o "[0-9]* passing" /tmp/tests.log | head -1 | awk '{print $1}')
  echo -e "${GREEN}✅ Tests pasaron (${PASSING} passing)${NC}"
else
  ERRORS=$((ERRORS + 1))
  echo -e "${RED}❌ Tests fallaron (revisar /tmp/tests.log)${NC}"
fi
echo ""

#############################################
# 5. Build production
#############################################
echo "🏗️  Paso 5: Construyendo para producción..."
npm run build > /tmp/build.log 2>&1
BUILD_EXIT=$?

if [ $BUILD_EXIT -eq 0 ]; then
  echo -e "${GREEN}✅ Build exitoso${NC}"
  
  # Show bundle sizes
  echo ""
  echo "📦 Tamaños de bundle:"
  tail -20 /tmp/build.log | grep -A 15 "File sizes"
else
  ERRORS=$((ERRORS + 1))
  echo -e "${RED}❌ Build falló (revisar /tmp/build.log)${NC}"
  exit 1
fi
echo ""

#############################################
# 6. Verify critical files
#############################################
echo "📁 Paso 6: Verificando archivos críticos..."

CRITICAL_FILES=(
  "build/index.html"
  "build/manifest.json"
  "build/service-worker.js"
  "build/static/js/main.*.js"
  "build/static/css/main.*.css"
)

for file_pattern in "${CRITICAL_FILES[@]}"; do
  # Handle wildcards
  if [[ $file_pattern == *"*"* ]]; then
    FILE_COUNT=$(ls $file_pattern 2>/dev/null | wc -l)
    if [ $FILE_COUNT -gt 0 ]; then
      echo -e "${GREEN}✅${NC} $(basename $file_pattern)"
    else
      ERRORS=$((ERRORS + 1))
      echo -e "${RED}❌${NC} $(basename $file_pattern) - NO ENCONTRADO"
    fi
  else
    if [ -f "$file_pattern" ]; then
      echo -e "${GREEN}✅${NC} $(basename $file_pattern)"
    else
      ERRORS=$((ERRORS + 1))
      echo -e "${RED}❌${NC} $(basename $file_pattern) - NO ENCONTRADO"
    fi
  fi
done
echo ""

#############################################
# 7. Copy service worker
#############################################
echo "🔧 Paso 7: Verificando Service Worker..."
if [ ! -f "build/service-worker.js" ]; then
  echo -e "${YELLOW}⚠️  Copiando service-worker.js a build/${NC}"
  cp public/service-worker.js build/service-worker.js
  if [ $? -eq 0 ]; then
    echo -e "${GREEN}✅ Service Worker copiado${NC}"
  else
    ERRORS=$((ERRORS + 1))
    echo -e "${RED}❌ Error copiando Service Worker${NC}"
  fi
else
  echo -e "${GREEN}✅ Service Worker ya existe en build${NC}"
fi
echo ""

#############################################
# 8. Run verification script
#############################################
echo "✅ Paso 8: Ejecutando verificación completa..."
node scripts/verify-deployment.js > /tmp/verify.log 2>&1
VERIFY_EXIT=$?

if [ $VERIFY_EXIT -eq 0 ]; then
  echo -e "${GREEN}✅ Verificación pasó al 100%${NC}"
else
  WARNINGS=$((WARNINGS + 1))
  echo -e "${YELLOW}⚠️  Verificación tiene warnings${NC}"
fi

# Show summary from verification
tail -20 /tmp/verify.log | grep -A 10 "RESUMEN"
echo ""

#############################################
# 9. Create deployment package
#############################################
echo "📦 Paso 9: Creando paquete de deployment..."

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
PACKAGE_NAME="tercer-tiempo-deploy-${TIMESTAMP}.tar.gz"

cd build
tar -czf "../${PACKAGE_NAME}" * > /dev/null 2>&1
cd ..

if [ -f "${PACKAGE_NAME}" ]; then
  SIZE=$(du -h "${PACKAGE_NAME}" | awk '{print $1}')
  echo -e "${GREEN}✅ Paquete creado: ${PACKAGE_NAME} (${SIZE})${NC}"
else
  WARNINGS=$((WARNINGS + 1))
  echo -e "${YELLOW}⚠️  No se pudo crear paquete${NC}"
fi
echo ""

#############################################
# 10. Generate deployment report
#############################################
echo "📊 Paso 10: Generando reporte..."

cat > deployment-report.txt << EOF
🚀 REPORTE DE PRE-DEPLOYMENT
=======================================
Fecha: $(date)
Proyecto: Tercer Tiempo FC
Versión: $(grep '"version"' package.json | head -1 | awk '{print $2}' | tr -d ',"')

ESTADO DEL BUILD:
- Linting: $([ $LINT_EXIT -eq 0 ] && echo "✅ PASS" || echo "⚠️  WARNINGS")
- Tests: $([ $TEST_EXIT -eq 0 ] && echo "✅ PASS" || echo "❌ FAIL")
- Build: $([ $BUILD_EXIT -eq 0 ] && echo "✅ SUCCESS" || echo "❌ FAIL")
- Verificación: $([ $VERIFY_EXIT -eq 0 ] && echo "✅ PASS 100%" || echo "⚠️  WARNINGS")

ARCHIVOS GENERADOS:
- Build folder: build/
- Package: ${PACKAGE_NAME}
- Service Worker: $([ -f "build/service-worker.js" ] && echo "✅ Presente" || echo "❌ Faltante")

BUNDLE SIZE:
$(tail -20 /tmp/build.log | grep -A 3 "File sizes after gzip:")

PRÓXIMOS PASOS:
1. Revisar este reporte
2. Si todo OK → Deploy el paquete ${PACKAGE_NAME}
3. Verificar en producción:
   - Service Worker activo
   - PWA instalable
   - Exit Intent en /bancanos
   - Lighthouse score >90

LOGS DISPONIBLES:
- Lint: /tmp/lint.log
- Tests: /tmp/tests.log
- Build: /tmp/build.log
- Verify: /tmp/verify.log
=======================================
EOF

echo -e "${GREEN}✅ Reporte generado: deployment-report.txt${NC}"
echo ""

#############################################
# FINAL SUMMARY
#############################################
echo "============================================"
echo ""
echo "📊 RESUMEN FINAL"
echo ""
echo "Errores: $ERRORS"
echo "Warnings: $WARNINGS"
echo ""

if [ $ERRORS -eq 0 ]; then
  echo -e "${GREEN}🎉 ¡TODO LISTO PARA DEPLOYMENT!${NC}"
  echo ""
  echo "Siguiente paso:"
  echo "  1. Revisar: deployment-report.txt"
  echo "  2. Deploy: ${PACKAGE_NAME}"
  echo "  3. O usar: npm run deploy (si está configurado)"
  echo ""
  exit 0
else
  echo -e "${RED}❌ HAY ERRORES QUE CORREGIR${NC}"
  echo ""
  echo "Revisar logs en /tmp/"
  echo ""
  exit 1
fi
