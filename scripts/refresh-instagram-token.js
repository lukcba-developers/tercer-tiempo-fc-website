#!/usr/bin/env node

/**
 * Script para renovar el Access Token de Instagram
 *
 * Los Long-Lived Tokens de Instagram Basic Display API expiran cada 60 días.
 * Este script los renueva automáticamente.
 *
 * Uso:
 *   node scripts/refresh-instagram-token.js
 *
 * Requisitos:
 *   - Archivo .env.local con REACT_APP_INSTAGRAM_ACCESS_TOKEN
 *   - Token actual no expirado (puede renovarse hasta antes de expirar)
 */

const https = require('https');
const fs = require('fs');
const path = require('path');

// Colors para terminal
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m',
};

function log(message, color = colors.reset) {
  console.log(`${color}${message}${colors.reset}`);
}

/**
 * Lee el token actual desde .env.local
 */
function getCurrentToken() {
  const envPath = path.join(__dirname, '..', '.env.local');

  if (!fs.existsSync(envPath)) {
    throw new Error('.env.local no encontrado. Crear archivo con REACT_APP_INSTAGRAM_ACCESS_TOKEN');
  }

  const envContent = fs.readFileSync(envPath, 'utf-8');
  const tokenMatch = envContent.match(/REACT_APP_INSTAGRAM_ACCESS_TOKEN=(.+)/);

  if (!tokenMatch || !tokenMatch[1]) {
    throw new Error('REACT_APP_INSTAGRAM_ACCESS_TOKEN no encontrado en .env.local');
  }

  return tokenMatch[1].trim();
}

/**
 * Renueva el access token usando la API de Instagram
 */
function refreshToken(currentToken) {
  return new Promise((resolve, reject) => {
    const url = `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${currentToken}`;

    https
      .get(url, (res) => {
        let data = '';

        res.on('data', (chunk) => {
          data += chunk;
        });

        res.on('end', () => {
          try {
            const parsed = JSON.parse(data);

            if (res.statusCode === 200 && parsed.access_token) {
              resolve(parsed);
            } else {
              reject(
                new Error(
                  `Instagram API error: ${res.statusCode} - ${parsed.error?.message || 'Unknown error'}`
                )
              );
            }
          } catch (err) {
            reject(new Error(`Error parsing response: ${err.message}`));
          }
        });
      })
      .on('error', (err) => {
        reject(err);
      });
  });
}

/**
 * Actualiza el token en .env.local
 */
function updateEnvFile(newToken) {
  const envPath = path.join(__dirname, '..', '.env.local');
  let envContent = fs.readFileSync(envPath, 'utf-8');

  // Reemplazar el token
  envContent = envContent.replace(
    /REACT_APP_INSTAGRAM_ACCESS_TOKEN=.+/,
    `REACT_APP_INSTAGRAM_ACCESS_TOKEN=${newToken}`
  );

  // Backup del archivo anterior
  const backupPath = path.join(__dirname, '..', '.env.local.backup');
  fs.writeFileSync(backupPath, fs.readFileSync(envPath));

  // Escribir nuevo archivo
  fs.writeFileSync(envPath, envContent);

  log(`✅ Backup guardado en: ${backupPath}`, colors.green);
}

/**
 * Formatea segundos a días/horas
 */
function formatExpiration(seconds) {
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor((seconds % 86400) / 3600);

  return `${days} días, ${hours} horas`;
}

/**
 * Main function
 */
async function main() {
  log('\n🔄 Instagram Token Refresh Script', colors.cyan + colors.bright);
  log('====================================\n', colors.cyan);

  try {
    // Paso 1: Leer token actual
    log('📖 Leyendo token actual desde .env.local...', colors.yellow);
    const currentToken = getCurrentToken();
    log(`   Token: ${currentToken.substring(0, 20)}...`, colors.reset);

    // Paso 2: Renovar token
    log('\n🔄 Renovando token con Instagram API...', colors.yellow);
    const response = await refreshToken(currentToken);

    const { access_token: newToken, expires_in: expiresIn } = response;

    log(`   ✅ Nuevo token obtenido`, colors.green);
    log(`   Expira en: ${formatExpiration(expiresIn)}`, colors.reset);

    // Paso 3: Actualizar .env.local
    log('\n💾 Actualizando .env.local...', colors.yellow);
    updateEnvFile(newToken);

    // Success
    log('\n✅ Token renovado exitosamente!', colors.green + colors.bright);
    log('\n📋 Próximos pasos:', colors.cyan);
    log('   1. Reiniciar servidor de desarrollo (npm start)');
    log('   2. Verificar que Instagram carga correctamente');
    log(
      `   3. Programar próxima renovación para: ${new Date(Date.now() + (expiresIn - 10 * 86400) * 1000).toLocaleDateString('es-AR')}`
    );
    log('      (50 días desde ahora)\n');
  } catch (error) {
    log(`\n❌ Error: ${error.message}`, colors.red + colors.bright);
    log('\n🆘 Troubleshooting:', colors.yellow);
    log('   1. Verificar que .env.local existe');
    log('   2. Verificar que REACT_APP_INSTAGRAM_ACCESS_TOKEN está configurado');
    log('   3. Verificar que el token no haya expirado (máx 60 días)');
    log('   4. Si el token expiró, generar uno nuevo manualmente');
    log('      Ver: docs/INSTAGRAM_TOKEN_GENERATION.md\n');

    process.exit(1);
  }
}

// Ejecutar script
if (require.main === module) {
  main();
}

module.exports = { getCurrentToken, refreshToken, updateEnvFile };
