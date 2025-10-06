# ✅ Checklist de Deployment - GitHub Actions + Hostinger

## 🎯 Setup Inicial (Solo una vez)

### 1. Obtener Credenciales FTP de Hostinger
- [ ] Acceder a [hpanel.hostinger.com](https://hpanel.hostinger.com)
- [ ] Ir a **Hosting** → **FTP Accounts**
- [ ] Anotar:
  - FTP Server: `_________________`
  - FTP Username: `_________________`
  - FTP Password: `_________________`

### 2. Configurar GitHub Secrets
- [ ] Ir a tu repo → **Settings** → **Secrets and variables** → **Actions**
- [ ] Crear secret: `FTP_SERVER` → valor del servidor FTP
- [ ] Crear secret: `FTP_USERNAME` → usuario FTP
- [ ] Crear secret: `FTP_PASSWORD` → contraseña FTP

### 3. Subir Archivos a GitHub
```bash
git add .github/workflows/deploy.yml
git add public/.htaccess
git add DEPLOYMENT_GUIDE.md
git commit -m "feat: Setup GitHub Actions deployment"
git push origin main
```

### 4. Verificar Primer Deployment
- [ ] Ir a GitHub → **Actions**
- [ ] Esperar que el workflow termine (verde ✅)
- [ ] Acceder a tu sitio web
- [ ] Verificar que todo funciona

---

## 🚀 Flujo de Trabajo Diario

Cada vez que querés deployar cambios:

```bash
# 1. Hacer cambios en el código
# 2. Probar localmente (npm start)
# 3. Commit y push

git add .
git commit -m "tu mensaje descriptivo"
git push origin main

# 4. El deployment se hace automáticamente
# 5. Verificar en GitHub Actions que termine exitoso
# 6. Verificar el sitio web
```

---

## 🔍 Verificación Post-Deployment

- [ ] Homepage carga: `https://tercertiempofc.com`
- [ ] Calendario: `https://tercertiempofc.com/calendario`
- [ ] Bancanos: `https://tercertiempofc.com/bancanos`
- [ ] Contacto: `https://tercertiempofc.com/contacto`
- [ ] Imágenes de sponsors cargan
- [ ] Logos de jugadores cargan
- [ ] WhatsApp links funcionan
- [ ] No hay errores en consola (F12)

---

## 🐛 Si Algo Falla

### Deployment Rojo en GitHub Actions:
1. Click en el workflow fallido
2. Ver logs para identificar el error
3. Corregir el problema
4. Hacer nuevo commit y push

### Sitio web no actualiza:
1. Limpiar cache del navegador (Ctrl + Shift + R)
2. Verificar que GitHub Actions terminó exitoso
3. Esperar ~2-3 minutos (propagación de archivos)

### Error 404 en rutas:
1. Verificar que `.htaccess` esté en el servidor
2. Verificar que mod_rewrite esté habilitado en Hostinger
3. Contactar soporte Hostinger si persiste

---

## 📱 Contactos de Soporte

- **GitHub Actions Issues**: https://github.com/SamKirkland/FTP-Deploy-Action/issues
- **Hostinger Support**: https://www.hostinger.com/contact
- **React Router Docs**: https://reactrouter.com/

---

**Estado:** ⬜ No configurado | ✅ Configurado y funcionando

**Última actualización:** Octubre 2025
