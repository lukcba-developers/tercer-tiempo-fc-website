# 🚀 Guía Completa: Deployment en Hostinger Business Web Hosting

## 📋 Información de tu Plan

**Hostinger Business Web Hosting**
- ✅ 50 sitios web
- ✅ ~100,000 visitas mensuales
- ✅ 50 GB almacenamiento NVMe
- ✅ 600,000 archivos e inodos
- ✅ Soporte para Git deployment

---

## 🎯 Elegir el Método de Deployment

### Opción 1: **GitHub Actions + FTP** (Recomendado - Automatizado)
- ✅ Deployment automático con cada `git push`
- ✅ Build se hace en la nube (no necesitás Node en el servidor)
- ✅ Historial completo en GitHub
- ⏱️ Setup inicial: ~10-15 minutos
- 💡 Ideal para: Proyectos que se actualizan frecuentemente

### Opción 2: **Upload Manual vía File Manager** (Más rápido al principio)
- ✅ Más simple, sin configuración
- ✅ Perfecto para testear rápido
- ⏱️ Setup: ~5 minutos
- 💡 Ideal para: Primera subida o updates ocasionales

**👉 Recomendación**: Si no estás apurado, empezá con GitHub Actions. Es una inversión de tiempo que te ahorrará horas después.

---

## 📝 MÉTODO 1: GitHub Actions + FTP (Automatizado)

### **Paso 1: Preparar el Repositorio de GitHub**

1. **Asegurate de que tu proyecto esté en GitHub**
   ```bash
   # Si no tenés el proyecto en GitHub, creá un repo nuevo en github.com
   git remote -v  # Verificar que tenés un remote configurado
   ```

2. **Hacer commit de todos los cambios**
   ```bash
   git add .
   git commit -m "Preparar para deployment en Hostinger"
   git push origin main
   ```

---

### **Paso 2: Configurar Build en GitHub Actions** ⚙️

Necesitamos que GitHub compile automáticamente tu React app cuando hagas push.

1. **Crear el archivo de workflow**

   En tu proyecto local, creá la estructura de carpetas y el archivo:

   ```bash
   mkdir -p .github/workflows
   ```

   Luego creá el archivo `.github/workflows/deploy.yml` con este contenido:

   ```yaml
   name: Deploy to Hostinger

   on:
     push:
       branches:
         - main

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest

       steps:
       - name: Checkout code
         uses: actions/checkout@v4

       - name: Setup Node.js
         uses: actions/setup-node@v4
         with:
           node-version: '18'
           cache: 'npm'

       - name: Install dependencies
         run: npm ci

       - name: Build React app
         run: npm run build

       - name: Deploy to Hostinger via FTP
         uses: SamKirkland/FTP-Deploy-Action@v4.3.5
         with:
           server: ${{ secrets.FTP_SERVER }}
           username: ${{ secrets.FTP_USERNAME }}
           password: ${{ secrets.FTP_PASSWORD }}
           local-dir: ./build/
           server-dir: /public_html/
           dangerous-clean-slate: true
   ```

   **⚠️ Importante**: `dangerous-clean-slate: true` borra todo el contenido previo en `public_html/` antes de subir. Si tenés otros archivos importantes ahí, cambiar a `false`.

2. **Commit y push del workflow**
   ```bash
   git add .github/workflows/deploy.yml
   git commit -m "Add GitHub Actions deployment workflow"
   git push origin main
   ```

   **Nota**: Este push NO va a deployar todavía porque faltan los secrets (paso 4).

---

### **Paso 3: Obtener Credenciales FTP de Hostinger**

1. **Acceder a hPanel**
   - Ingresá a https://hpanel.hostinger.com/
   - Hacé login con tu cuenta

2. **Ir a la sección FTP**
   - En el menú lateral izquierdo, click en **"Websites"**
   - Seleccioná tu dominio y click en **"Manage"**
   - En el panel de administración, scrolleá hasta encontrar **"FTP Accounts"**
   - Si no tenés una cuenta FTP creada, click en **"Create FTP Account"**

3. **Crear o copiar credenciales FTP**

   Si estás creando una nueva:
   - **Username**: Poné un nombre (ej: `deploy` o `github`)
   - **Password**: Generá una contraseña fuerte
   - **Directory**: Dejá `/public_html` (es el directorio raíz)
   - Click en **"Create"**

4. **Anotar EXACTAMENTE estas 3 cosas**:
   ```
   FTP_SERVER: ftp.tercertiempofc.com (o la IP que aparece)
   FTP_USERNAME: u123456789.deploy (o el que creaste)
   FTP_PASSWORD: tu_contraseña_generada
   ```

   **⚠️ IMPORTANTE**:
   - El servidor suele ser `ftp.tercertiempofc.com` o una IP tipo `154.56.xxx.xxx`
   - El username suele tener formato `u123456789.nombre` o solo `u123456789`
   - Guardá estos datos, los vas a necesitar en el próximo paso

---

### **Paso 4: Configurar Secrets en GitHub**

Los secrets son variables secretas que GitHub Actions usa sin exponerlas en el código.

1. **Ir a tu repositorio en GitHub**
   - Abrí tu repo en https://github.com (no hPanel, ahora estamos en GitHub)
   - Click en la pestaña **"Settings"** (arriba a la derecha)
   - En el menú lateral izquierdo, buscá **"Secrets and variables"**
   - Click en **"Actions"**

2. **Agregar los 3 secrets (uno por uno)**

   **Secret 1: FTP_SERVER**
   - Click en **"New repository secret"**
   - Name: `FTP_SERVER`
   - Value: `ftp.tercertiempofc.com` (el que anotaste en paso 3)
   - Click **"Add secret"**

   **Secret 2: FTP_USERNAME**
   - Click en **"New repository secret"** de nuevo
   - Name: `FTP_USERNAME`
   - Value: `u123456789.deploy` (el que anotaste en paso 3)
   - Click **"Add secret"**

   **Secret 3: FTP_PASSWORD**
   - Click en **"New repository secret"** de nuevo
   - Name: `FTP_PASSWORD`
   - Value: `tu_contraseña_ftp` (la que anotaste en paso 3)
   - Click **"Add secret"**

3. **Verificar que los 3 secrets estén creados**

   Deberías ver algo así en la página de Secrets:
   ```
   FTP_SERVER          Updated X seconds ago
   FTP_USERNAME        Updated X seconds ago
   FTP_PASSWORD        Updated X seconds ago
   ```

   **⚠️ Nota**: No vas a poder ver los valores después de crearlos, es normal por seguridad.

---

### **Paso 5: Configurar .htaccess para React Router**

Este paso es **CRÍTICO** para que las rutas de React Router (`/calendario`, `/contacto`) funcionen correctamente.

1. **Crear archivo `.htaccess` en la carpeta `public/` de tu proyecto local**

   Creá el archivo `public/.htaccess` con este contenido:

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

   **¿Por qué?** Sin este archivo, cuando alguien entre a `tercertiempofc.com/calendario`, Hostinger va a buscar una carpeta llamada "calendario" que no existe y va a tirar error 404. Con `.htaccess`, todas las rutas redirigen a `index.html` y React Router se encarga del resto.

2. **Agregar `homepage` al package.json**

   Abrí `package.json` y agregá la línea `homepage` (reemplazá con tu dominio real):

   ```json
   {
     "name": "tercer-tiempo-fc-website",
     "version": "1.0.0",
     "homepage": "https://tercertiempofc.com",
     "description": "Sitio web oficial...",
     ...
   }
   ```

   **⚠️ IMPORTANTE**: Si tu sitio va a estar en un subdirectorio (ej: `tercertiempofc.com/club`), poné `"homepage": "https://tercertiempofc.com/club"`.

3. **Commit y push de los cambios**

   Estos son los últimos cambios antes del primer deploy:

   ```bash
   git add public/.htaccess package.json
   git commit -m "Add .htaccess and homepage config for Hostinger deployment"
   git push origin main
   ```

   **🚀 Este push va a disparar el deployment automático** (porque ya configuraste los secrets).

---

### **Paso 6: Verificar Deployment Automático** ⏳

1. **Ver el workflow en acción**
   - Andá a tu repo en GitHub: `github.com/tu-usuario/tu-repo`
   - Click en la pestaña **"Actions"** (menú superior)
   - Deberías ver un workflow corriendo llamado **"Deploy to Hostinger"**
   - Click en él para ver los detalles en tiempo real

2. **Esperar a que termine (2-5 minutos aprox)**

   El workflow tiene 5 pasos:
   1. ✅ Checkout code (10 seg)
   2. ✅ Setup Node.js (15 seg)
   3. ✅ Install dependencies (30-60 seg)
   4. ✅ Build React app (20-40 seg)
   5. ✅ Deploy to Hostinger via FTP (60-90 seg)

   **Resultado esperado**:
   - ✅ **Verde con checkmark** = Todo OK, el sitio está online
   - ❌ **Rojo con X** = Algo falló (ver troubleshooting abajo)

3. **Verificar el sitio en vivo**

   Una vez que el workflow esté en verde:
   - Abrí tu navegador
   - Andá a `https://tercertiempofc.com` (o `http://` si no tenés SSL todavía)
   - Esperá 1-2 minutos adicionales por propagación de archivos
   - Probá las rutas: `/`, `/calendario`, `/contacto`
   - Verificá que el CSS y las imágenes carguen bien

   **🎉 Si ves tu sitio funcionando, ¡FELICITACIONES! El deployment está completo.**

4. **¿Qué pasa si falla?**

   Si el workflow da error rojo, click en el paso que falló para ver el log. Los errores más comunes:

   - **Error en "Install dependencies" o "Build"**: Problema con el código local, no con Hostinger. Verificá que `npm run build` funcione localmente.
   - **Error en "Deploy to Hostinger"**: Credenciales FTP incorrectas. Revisá los secrets en GitHub (Paso 4).
   - **Error 530 (Login incorrect)**: Username o password FTP mal configurado.
   - **Error "Can't connect to server"**: El `FTP_SERVER` está mal. Verificá en Hostinger que sea correcto.

---

## 🔄 Actualizaciones Futuras

Cada vez que quieras actualizar tu sitio:

```bash
# 1. Hacer cambios en tu código
# 2. Commit
git add .
git commit -m "Descripción de cambios"

# 3. Push (esto dispara el deployment automático)
git push origin main

# 4. Esperá 2-4 minutos y tu sitio se actualiza solo
```

---

## 🆘 MÉTODO 2: Deployment Manual (Upload Manual)

Si querés probar rápido o tenés problemas con GitHub Actions, este método es más directo.

### **Paso 1: Configurar .htaccess y homepage**

Antes de hacer el build, asegurate de tener:

1. **Archivo `public/.htaccess`** (igual que en Método 1):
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

2. **Homepage en `package.json`**:
   ```json
   "homepage": "https://tercertiempofc.com"
   ```

### **Paso 2: Build Local**

Ejecutá el comando de build en tu terminal:

```bash
cd /ruta/a/tu/proyecto
npm run build
```

Esto va a crear una carpeta `build/` con todos los archivos optimizados.

**⚠️ IMPORTANTE**: Verificá que el build se complete sin errores.

### **Paso 3: Acceder al File Manager de Hostinger**

1. **Ir a hPanel**
   - Ingresá a https://hpanel.hostinger.com/
   - Click en **"Websites"** (sidebar izquierdo)
   - Click en **"Manage"** de tu dominio

2. **Abrir File Manager**
   - Scrolleá hasta la sección **"Files"**
   - Click en **"File Manager"**
   - Se va a abrir en una nueva pestaña

### **Paso 4: Limpiar public_html**

1. **Navegar a public_html**
   - En File Manager, hacé doble click en la carpeta `public_html`
   - Vas a ver archivos por defecto de Hostinger (index.html, cgi-bin, etc.)

2. **Eliminar TODO el contenido**
   - Seleccioná todos los archivos (checkbox arriba o Ctrl+A)
   - Click derecho > **"Delete"**
   - Confirmá la eliminación

   **⚠️ Cuidado**: Solo eliminá contenido de `public_html`, NO la carpeta misma.

### **Paso 5: Subir archivos del build**

1. **Upload de archivos**
   - Asegurate de estar DENTRO de `public_html`
   - Click en el botón **"Upload Files"** (arriba a la derecha)
   - En tu computadora, andá a la carpeta `build/` de tu proyecto
   - **Seleccioná TODO el contenido DENTRO de build/** (NO la carpeta build misma)

   Lo que tenés que subir:
   ```
   build/
   ├── asset-manifest.json
   ├── favicon.ico
   ├── index.html
   ├── manifest.json
   ├── robots.txt
   ├── .htaccess            <-- Este viene de public/
   ├── static/
   │   ├── css/
   │   ├── js/
   │   └── media/
   └── [todas las imágenes de public/]
   ```

2. **Iniciar la subida**
   - Arrastrá los archivos al File Manager
   - O usá el botón de upload y seleccioná todo
   - Esperá a que la barra de progreso termine (puede tomar 2-5 minutos)

3. **Verificar que los archivos estén subidos**
   - Deberías ver `index.html`, `.htaccess`, carpeta `static/`, etc. en `public_html`
   - Si no ves `.htaccess`, puede estar oculto (es normal, no te preocupes)

### **Paso 6: Verificar el sitio**

1. **Visitar tu dominio**
   - Abrí tu navegador
   - Andá a `https://tercertiempofc.com` (o `http://` si no configuraste SSL)
   - Esperá 1-2 minutos si es la primera vez

2. **Probar navegación**
   - Home: `tercertiempofc.com/`
   - Calendario: `tercertiempofc.com/calendario`
   - Contacto: `tercertiempofc.com/contacto`
   - Links con `#` (Team, Donations, etc.)

**🎉 Si todo funciona, ¡listo! Tu sitio está online.**

### **Actualizaciones futuras con este método**

Cada vez que quieras actualizar:
1. Hacé cambios en tu código
2. Corrí `npm run build` localmente
3. Eliminá el contenido de `public_html` en File Manager
4. Subí el nuevo build

**💡 Tip**: Si hacés muchas actualizaciones, considerá cambiar al Método 1 (GitHub Actions) para ahorrarte tiempo.

---

## 🔧 Troubleshooting Común

### ❌ Problema: Página en blanco (pantalla blanca)

**Causas posibles**:
- El `homepage` en `package.json` no coincide con tu dominio
- Los archivos de `build/static/` no se subieron correctamente

**Soluciones**:
1. Verificá que `package.json` tenga: `"homepage": "https://tercertiempofc.com"` (exactamente tu dominio)
2. Si está en subdirectorio: `"homepage": "https://tercertiempofc.com/subdirectorio"`
3. Hacé rebuild: `npm run build`
4. Volvé a subir todo
5. Abrí el inspector del navegador (F12) → Console, y fijate si hay errores de archivos 404

### ❌ Problema: Error 404 en rutas `/calendario` o `/contacto`

**Causa**: Falta el archivo `.htaccess` o está mal configurado.

**Soluciones**:
1. Verificá que el archivo `public/.htaccess` exista ANTES de hacer el build
2. Verificá que `.htaccess` esté en `public_html/` de Hostinger (puede estar oculto)
3. Si usás File Manager, podés crear `.htaccess` manualmente:
   - Click en "New File"
   - Nombre: `.htaccess` (con el punto al principio)
   - Pegá el contenido del Paso 5
   - Guardá

### ❌ Problema: CSS/JS no cargan (estilos rotos)

**Causa**: Rutas incorrectas por el `homepage` mal configurado.

**Soluciones**:
1. Verificá el `homepage` en `package.json`
2. Si tu sitio está en la raíz: `"homepage": "https://tercertiempofc.com"`
3. Si está en subdirectorio: `"homepage": "https://tercertiempofc.com/subdirectorio"`
4. Rebuild y volvé a subir: `npm run build`
5. Limpiar cache del navegador: Ctrl+Shift+R (Windows) o Cmd+Shift+R (Mac)

### ❌ Problema: GitHub Actions falla con error FTP

**Causa**: Credenciales FTP incorrectas o servidor no responde.

**Soluciones**:
1. Revisá los logs en GitHub → Actions → Click en el workflow rojo → Click en "Deploy to Hostinger"
2. Si dice **"530 Login incorrect"**: Username o password mal configurados
   - Andá a GitHub → Settings → Secrets → Editá `FTP_USERNAME` y `FTP_PASSWORD`
3. Si dice **"Can't connect to server"**: Servidor FTP incorrecto
   - Verificá en Hostinger cuál es el servidor correcto (puede ser IP o dominio)
   - Editá el secret `FTP_SERVER` en GitHub

### ❌ Problema: Build falla localmente (`npm run build`)

**Causa**: Errores en el código o dependencias rotas.

**Soluciones**:
1. Leé el error en la terminal, suele decir qué archivo tiene el problema
2. Verificá que `npm start` funcione sin errores
3. Limpiá node_modules y reinstalá:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   npm run build
   ```
4. Si el error persiste, buscá el mensaje específico en Google o pedí ayuda

### ❌ Problema: File Manager de Hostinger no funciona o es lento

**Causa**: Browser cache, extensiones, o problema temporal de Hostinger.

**Soluciones**:
1. Usá modo incógnito del navegador
2. Desactivá extensiones de ad-blockers
3. Probá con otro navegador (Chrome, Firefox, Safari)
4. Si nada funciona, usá un cliente FTP como FileZilla:
   - Descargá FileZilla (gratis): https://filezilla-project.org/
   - Configurá con las credenciales FTP de Hostinger
   - Conectá y arrastrá archivos a `/public_html/`

### ❌ Problema: Imágenes no cargan

**Causa**: Las imágenes están en rutas incorrectas o no se subieron.

**Soluciones**:
1. Verificá que las imágenes estén en `public/` de tu proyecto (NO en `src/`)
2. Las imágenes en `public/` se copian directamente al build
3. Verificá en File Manager que las imágenes estén en `public_html/`
4. Si usás imágenes importadas en componentes, asegurate que estén en `src/` y el build las procese

### ❌ Problema: El sitio muestra versión vieja después de actualizar

**Causa**: Cache del navegador o CDN de Hostinger.

**Soluciones**:
1. Limpiar cache del navegador: Ctrl+Shift+R (Windows) o Cmd+Shift+R (Mac)
2. Probá en modo incógnito
3. Esperá 5-10 minutos (cache de Hostinger)
4. Si usás Cloudflare, purgá el cache desde el panel de Cloudflare

---

## ✅ Checklist Final: Verificación Completa

Antes de considerarlo 100% completo, verificá cada punto:

### Funcionalidad Básica
- [ ] El sitio carga en `https://tercertiempofc.com` (o `http://` si no tenés SSL)
- [ ] La página principal (home) se ve completa
- [ ] El sitio carga en menos de 3-4 segundos

### Navegación
- [ ] El Header se ve bien y el menú mobile funciona
- [ ] Podés navegar a `/calendario` sin error 404
- [ ] Podés navegar a `/contacto` sin error 404
- [ ] Los links internos con `#` funcionan (Team, Donations, Sponsors, News)
- [ ] El botón "Volver a Home" funciona desde páginas secundarias

### Contenido Visual
- [ ] Las imágenes del Hero cargan correctamente
- [ ] El escudo del club se ve bien
- [ ] Todas las fotos de jugadores cargan
- [ ] Los iconos y badges se ven correctamente
- [ ] El CSS se aplica bien (colores verde neón, dorado, etc.)

### Responsive Design
- [ ] Probaste en desktop (Chrome/Firefox/Safari)
- [ ] Probaste en mobile (o con DevTools responsive mode)
- [ ] El menú hamburguesa funciona en mobile
- [ ] Las tarjetas de jugadores se ven bien en mobile
- [ ] No hay scroll horizontal raro

### Interacciones
- [ ] Los botones de WhatsApp funcionan y abren la app
- [ ] Los filtros de posición en Team funcionan
- [ ] Los botones de "Bancá el Club" redirigen bien
- [ ] Los links de redes sociales en el Footer funcionan
- [ ] El formulario de contacto (si existe) funciona

### SEO y Performance (Opcional pero recomendado)
- [ ] El favicon del club se muestra en la pestaña del navegador
- [ ] El título de la página aparece correcto (F12 → Elements → `<title>`)
- [ ] Las meta tags están configuradas (Open Graph para compartir en redes)

### SSL/HTTPS (Recomendado)
- [ ] Configuraste el SSL gratuito de Hostinger (hPanel → SSL)
- [ ] El sitio redirige automáticamente de `http://` a `https://`

---

## 🎉 ¡Felicitaciones!

Si completaste todos los puntos del checklist, tu sitio de **Tercer Tiempo FC** está **100% operativo** en Hostinger.

**Dale que va, la banda ya está online! ⚽💚**

---

## 🚀 Próximos Pasos Recomendados

Ahora que tu sitio está live, considerá:

1. **Configurar Google Analytics** (archivo `src/config/analytics.js`)
   - Obtené un ID de Google Analytics 4
   - Actualizá la config con tu ID real
   - Empezá a trackear visitas y conversiones de sponsors

2. **Configurar SSL (HTTPS)**
   - En hPanel → SSL → Activá el certificado gratuito
   - Forzá HTTPS en .htaccess si es necesario

3. **Backups automáticos**
   - Hostinger Business tiene backups automáticos
   - Verificá en hPanel → Backups

4. **Dominio custom**
   - Si todavía no lo hiciste, configurá tu dominio propio
   - Apuntá los DNS a Hostinger según las instrucciones

5. **Performance**
   - Activá Cloudflare desde hPanel (gratis)
   - Comprimí imágenes grandes con TinyPNG

6. **Monitoreo**
   - Configurá Google Search Console
   - Verificá el sitio con Hostinger Analytics

---

## 📞 Soporte y Recursos

### Hostinger
- **Panel de control**: https://hpanel.hostinger.com/
- **Soporte oficial**: https://www.hostinger.com/support
- **Chat 24/7**: Disponible en hPanel (esquina inferior derecha)
- **Tutoriales**: https://www.hostinger.com/tutorials

### React y Desarrollo
- **Documentación React**: https://react.dev
- **React Router**: https://reactrouter.com
- **Create React App deployment**: https://create-react-app.dev/docs/deployment/

### GitHub Actions
- **Documentación oficial**: https://docs.github.com/en/actions
- **FTP Deploy Action**: https://github.com/SamKirkland/FTP-Deploy-Action

### Herramientas Útiles
- **FileZilla (cliente FTP)**: https://filezilla-project.org/
- **TinyPNG (comprimir imágenes)**: https://tinypng.com/
- **Google PageSpeed Insights**: https://pagespeed.web.dev/

---

## 🙋 Ayuda Adicional

Si te trabaste o tenés dudas:

1. **Revisá la sección de Troubleshooting** (arriba) - cubre el 90% de problemas comunes
2. **Chequeá los logs**:
   - GitHub Actions: GitHub → Actions → Click en workflow fallido
   - Hostinger: hPanel → Error Logs
3. **Contactá al soporte de Hostinger** - son rápidos y te pueden ayudar con temas de servidor/FTP
4. **Community**: Stack Overflow, Reddit r/webdev, GitHub Discussions

---

**¡Éxitos con Tercer Tiempo FC! 🎯⚽**
