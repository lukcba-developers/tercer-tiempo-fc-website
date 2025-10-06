# 🚀 Guía de Deployment Automático - GitHub Actions + Hostinger FTP

Esta guía te lleva paso a paso para configurar deployment automático con cada `git push`.

---

## 📋 Requisitos Previos

- ✅ Cuenta de GitHub con el repositorio del proyecto
- ✅ Hosting en Hostinger Business Web Hosting
- ✅ Acceso FTP a Hostinger
- ✅ Git instalado localmente

---

## 🔧 Paso 1: Obtener Credenciales FTP de Hostinger

### 1.1 Acceder al Panel de Hostinger

1. Ingresar a [hpanel.hostinger.com](https://hpanel.hostinger.com)
2. Login con tus credenciales

### 1.2 Obtener Datos FTP

1. Ir a **Hosting** → Seleccionar tu plan
2. Click en **Administrador de archivos** o **FTP**
3. Buscar sección **Cuentas FTP**
4. Crear una nueva cuenta FTP (o usar la existente)

**Datos que necesitás:**
- 📡 **FTP Server**: `ftp.tercertiempofc.com` (o la IP del servidor)
- 👤 **FTP Username**: `usuario@tercertiempofc.com`
- 🔑 **FTP Password**: (la contraseña que configuraste)

**Ejemplo:**
```
FTP Server:   ftp.tercertiempofc.com
Username:     webmaster@tercertiempofc.com
Password:     Tu_Password_Segura_123
```

### 1.3 Verificar Ruta del Servidor

La ruta típica en Hostinger es:
- `/public_html/` → Raíz del sitio web
- `/public_html/subdirectorio/` → Si usás un subdirectorio

---

## 🔐 Paso 2: Configurar Secrets en GitHub

### 2.1 Acceder a Settings del Repositorio

1. Ir a tu repositorio en GitHub
2. Click en **Settings** (⚙️)
3. En el menú izquierdo → **Secrets and variables** → **Actions**
4. Click en **New repository secret**

### 2.2 Agregar los 3 Secrets Requeridos

Agregar uno por uno:

#### Secret 1: FTP_SERVER
```
Name:  FTP_SERVER
Value: ftp.tercertiempofc.com
```

#### Secret 2: FTP_USERNAME
```
Name:  FTP_USERNAME
Value: usuario@tercertiempofc.com
```

#### Secret 3: FTP_PASSWORD
```
Name:  FTP_PASSWORD
Value: Tu_Password_Segura_123
```

**⚠️ Importante:** Los nombres de los secrets deben ser EXACTAMENTE como se muestran (en mayúsculas).

---

## 📁 Paso 3: Subir el Workflow a GitHub

### 3.1 Verificar que el archivo existe

El workflow ya está creado en:
```
.github/workflows/deploy.yml
```

### 3.2 Commit y Push

```bash
# Agregar archivos
git add .github/workflows/deploy.yml
git add DEPLOYMENT_GUIDE.md

# Commit
git commit -m "feat: Configurar GitHub Actions para deployment automático a Hostinger"

# Push a main (esto disparará el primer deployment)
git push origin main
```

---

## ✅ Paso 4: Verificar el Deployment

### 4.1 Monitorear en GitHub Actions

1. Ir a tu repositorio en GitHub
2. Click en la pestaña **Actions** (▶️)
3. Verás el workflow "Deploy to Hostinger" ejecutándose
4. Click en el workflow para ver los logs en tiempo real

**Estados posibles:**
- 🟡 **Amarillo (Running)**: Deployment en progreso
- 🟢 **Verde (Success)**: Deployment exitoso ✅
- 🔴 **Rojo (Failed)**: Hubo un error ❌

### 4.2 Verificar en el Servidor

1. Acceder a tu sitio: `https://tercertiempofc.com`
2. Verificar que los cambios se aplicaron
3. Revisar consola del navegador (F12) para errores

---

## 🔄 Flujo de Trabajo Automático

Una vez configurado, el flujo es:

```
1. Hacés cambios en el código localmente
   ↓
2. git add . && git commit -m "mensaje"
   ↓
3. git push origin main
   ↓
4. GitHub Actions detecta el push
   ↓
5. Ejecuta: npm install → npm run build
   ↓
6. Sube archivos a Hostinger vía FTP
   ↓
7. Sitio actualizado automáticamente 🎉
```

**⏱️ Tiempo total:** ~2-5 minutos por deployment

---

## 🐛 Troubleshooting - Errores Comunes

### Error 1: "FTP connection failed"

**Causa:** Credenciales FTP incorrectas

**Solución:**
1. Verificar que los secrets estén bien escritos
2. Probar conexión FTP manualmente con FileZilla
3. Verificar que el servidor FTP sea correcto (sin `ftp://`)

### Error 2: "Permission denied"

**Causa:** Usuario FTP no tiene permisos en `/public_html/`

**Solución:**
1. En Hostinger, verificar permisos de la cuenta FTP
2. Asegurarse que el directorio sea `/public_html/` (con slash final)
3. Verificar que la cuenta FTP tenga acceso completo

### Error 3: "Build failed"

**Causa:** Error en el código o dependencias

**Solución:**
1. Ejecutar `npm run build` localmente primero
2. Corregir errores de código
3. Verificar que `package.json` tenga todas las dependencias

### Error 4: "404 Not Found" en el sitio

**Causa:** Rutas incorrectas o falta `.htaccess` para React Router

**Solución:**
Crear archivo `.htaccess` en `/public_html/`:

```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
  RewriteRule ^index\.html$ - [L]
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteCond %{REQUEST_FILENAME} !-l
  RewriteRule . /index.html [L]
</IfModule>
```

---

## 🎯 Deployment Manual (Opcional)

Si querés deployar sin hacer push:

1. Ir a tu repo en GitHub
2. **Actions** → **Deploy to Hostinger**
3. Click en **Run workflow** → **Run workflow**

---

## 📊 Monitoreo Post-Deployment

### Verificar que todo funciona:

- ✅ Homepage carga correctamente
- ✅ Navegación entre páginas funciona
- ✅ Imágenes y assets se cargan
- ✅ Sponsors se muestran correctamente
- ✅ Formularios funcionan
- ✅ WhatsApp links funcionan
- ✅ No hay errores en consola (F12)

### Herramientas útiles:

- **PageSpeed Insights**: https://pagespeed.web.dev/
- **GTmetrix**: https://gtmetrix.com/
- **Uptime Monitor**: UptimeRobot (gratis)

---

## 🔒 Seguridad

**⚠️ NUNCA subir a GitHub:**
- ❌ Contraseñas FTP en el código
- ❌ API keys en archivos
- ❌ Credenciales en `.env` (usar GitHub Secrets)

**✅ Siempre usar:**
- ✅ GitHub Secrets para credenciales
- ✅ `.gitignore` para archivos sensibles
- ✅ HTTPS en producción

---

## 📈 Optimizaciones Futuras

1. **Cache de Build**: Reducir tiempo de deployment
2. **Notificaciones**: Email o Slack cuando deploy falla
3. **Testing Automático**: Correr tests antes de deployar
4. **Staging Environment**: Probar antes de producción
5. **Rollback Automático**: Volver a versión anterior si falla

---

## 🆘 Soporte

**Si tenés problemas:**

1. Revisar logs en GitHub Actions
2. Verificar credenciales FTP
3. Probar conexión FTP con FileZilla
4. Revisar consola del navegador (F12)
5. Contactar soporte de Hostinger si el servidor falla

---

## ✨ Resultado Final

Una vez configurado correctamente:

```
✅ Cada git push → Deploy automático
✅ Build optimizado en la nube
✅ Sin configuración local de FTP
✅ Historial completo en GitHub
✅ Rollback fácil a commits anteriores
```

**🎉 ¡Listo! Ahora tenés deployment profesional con CI/CD.**

---

**Fecha:** Octubre 2025
**Proyecto:** Tercer Tiempo FC Website
**Stack:** React + GitHub Actions + Hostinger FTP
