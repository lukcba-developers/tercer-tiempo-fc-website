# ✅ Cómo Verificar que el Deployment Funcionó

Si el GitHub Action dice que está OK pero no ves los cambios en el sitio, seguí estos pasos:

---

## 🔍 PASO 1: Verificar Caché del Navegador

**El problema más común es el caché del navegador.**

### **Solución Rápida:**

1. **Hard Refresh (Forzar recarga):**
   - **Windows/Linux:** `Ctrl + Shift + R`
   - **Mac:** `Cmd + Shift + R`
   - **Chrome:** `Ctrl/Cmd + F5`

2. **O abrí en modo incógnito:**
   - **Windows/Linux:** `Ctrl + Shift + N`
   - **Mac:** `Cmd + Shift + N`

3. **O limpiá el caché completamente:**
   - Chrome: `Configuración` → `Privacidad` → `Borrar datos` → Seleccionar "Imágenes y archivos en caché"

---

## 🌐 PASO 2: Verificar que el Archivo Existe en el Servidor

Abrí estas URLs directamente en el navegador para verificar que se subieron:

### **Archivos nuevos que agregamos:**

```
https://tercertiempofc.com/sponsors-banner.json
https://tercertiempofc.com/logos-sponsors/logo-ramos-generales.png
https://tercertiempofc.com/logos-sponsors/logo-de-pasarela.png
https://tercertiempofc.com/logos-sponsors/logo-pelu-dl.png
```

**Resultado esperado:**
- El JSON debería mostrar el contenido
- Los logos deberían mostrar las imágenes

**Si da error 404:**
- El archivo NO se subió correctamente
- Ver troubleshooting abajo

---

## 📊 PASO 3: Verificar GitHub Actions Logs

1. **Ir a GitHub Actions:**
   ```
   https://github.com/lukcba-developers/tercer-tiempo-fc-website/actions
   ```

2. **Click en el último workflow** (el más reciente arriba)

3. **Click en "Deploy to Hostinger via FTP"**

4. **Buscar estas líneas:**
   ```
   ✅ Build successful
   ✅ Uploading files to FTP
   ✅ Deployment complete
   ```

5. **Si hay errores:**
   - Buscar líneas rojas con `❌` o `Error`
   - Copiar el mensaje de error
   - Ver troubleshooting abajo

---

## 🔧 PASO 4: Troubleshooting Común

### **Problema: "Los archivos no aparecen en el servidor"**

**Causa:** El FTP no subió los archivos correctamente.

**Solución:**
1. Verificá los secrets de GitHub:
   - GitHub → Settings → Secrets
   - Verificar que `FTP_SERVER`, `FTP_USERNAME`, `FTP_PASSWORD` estén configurados

2. Re-ejecutar el workflow manualmente:
   - GitHub → Actions → Click en "Deploy to Hostinger"
   - Click en "Run workflow" → "Run workflow"

### **Problema: "El sitio muestra versión vieja después de hard refresh"**

**Causa:** Caché del CDN de Hostinger.

**Solución:**
1. Esperar 5-10 minutos (el CDN se actualiza solo)
2. O contactar soporte de Hostinger para purgar caché
3. O desactivar temporalmente el CDN en hPanel

### **Problema: "sponsors-banner.json da 404"**

**Causa:** El archivo está en `/public/` pero no se copió al build.

**Solución:**
Los archivos en `/public/` deberían copiarse automáticamente. Verificar:

```bash
# En tu terminal local
npm run build
ls -la build/sponsors-banner.json
```

Si NO aparece:
- Verificar que el archivo esté en `/public/sponsors-banner.json`
- Hacer rebuild: `npm run build`

### **Problema: "El componente SponsorsBanner no se muestra"**

**Causa:** Error de JavaScript que rompe la app.

**Solución:**
1. Abrir la consola del navegador (F12)
2. Ir a la pestaña "Console"
3. Buscar errores en rojo
4. Si hay un error de `SponsorsBanner`, verificar que:
   - El componente esté importado en `App.js`
   - El archivo `SponsorsBanner.js` y `SponsorsBanner.css` existan

---

## 🛠️ PASO 5: Verificación Manual por FTP

Si todo lo anterior falla, conectarte por FTP y verificar manualmente:

### **Usando FileZilla:**

1. **Descargar FileZilla:** https://filezilla-project.org/

2. **Conectar:**
   - Host: `212.85.28.160` (tu FTP_SERVER)
   - Username: (tu FTP_USERNAME)
   - Password: (tu FTP_PASSWORD)
   - Port: `21`

3. **Navegar a `/public_html/`**

4. **Verificar que existan:**
   ```
   public_html/
   ├── index.html
   ├── sponsors-banner.json  ← Debe estar aquí
   ├── logos-sponsors/       ← Carpeta debe existir
   │   ├── logo-ramos-generales.png
   │   ├── logo-de-pasarela.png
   │   └── logo-pelu-dl.png
   └── static/
   ```

5. **Si faltan archivos:**
   - Subirlos manualmente desde tu carpeta `build/`
   - O re-ejecutar el GitHub Action

---

## 📞 PASO 6: Contactar Soporte

Si después de todo esto sigue sin funcionar:

### **Hostinger Support:**
- Chat 24/7 en hPanel (esquina inferior derecha)
- Preguntar: "¿Por qué los archivos que subo por FTP no se reflejan en mi sitio?"

### **GitHub Issues:**
- Si el problema es del workflow: https://github.com/SamKirkland/FTP-Deploy-Action/issues

---

## ✅ Checklist de Verificación Rápida

Antes de entrar en pánico, verificá:

- [ ] Hiciste hard refresh en el navegador (Ctrl+Shift+R)
- [ ] Esperaste al menos 2-4 minutos después del push
- [ ] El GitHub Action terminó con checkmark verde ✅
- [ ] Probaste en modo incógnito
- [ ] El archivo `sponsors-banner.json` existe en `https://tercertiempofc.com/sponsors-banner.json`
- [ ] Los logos existen en `https://tercertiempofc.com/logos-sponsors/`
- [ ] No hay errores en la consola del navegador (F12)

---

## 🎯 Comando Rápido de Verificación

Desde tu terminal local, verificá que el build tenga todo:

```bash
cd /Users/lukcba-macbook-pro/WebstormProjects/tercerTiempo
npm run build

# Verificar archivos críticos
echo "📄 sponsors-banner.json:"
cat build/sponsors-banner.json

echo ""
echo "📁 Logos sponsors:"
ls -lh build/logos-sponsors/

echo ""
echo "✅ Si todo está aquí, el build es correcto."
echo "El problema es del FTP o caché del navegador."
```

---

**¡Dale que va!** Si seguís estos pasos, vas a encontrar el problema. 🚀
