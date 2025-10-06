# 🔧 Solución al Error ENOTFOUND en GitHub Actions

## ❌ Error actual:
```
Error: getaddrinfo ENOTFOUND ***
Password length: 0
```

## 🔍 Problemas identificados:

1. **El password está vacío** (Password length: 0)
2. **El servidor FTP no se puede resolver** (ENOTFOUND)

---

## ✅ SOLUCIÓN PASO A PASO

### **Paso 1: Obtener las credenciales FTP CORRECTAS desde Hostinger**

1. **Ingresá a hPanel de Hostinger:**
   - https://hpanel.hostinger.com/
   - Iniciá sesión

2. **Ir a FTP Accounts:**
   - Click en **"Websites"** (menú izquierdo)
   - Seleccioná tu dominio → Click **"Manage"**
   - Scrolleá hasta **"FTP Accounts"**

3. **Anotar EXACTAMENTE estos datos:**

   El servidor FTP puede tener varios formatos. Verificá cuál es el tuyo:

   **Opción A - Dominio FTP:**
   ```
   FTP_SERVER: ftp.tudominio.com
   ```

   **Opción B - Subdominio de Hostinger:**
   ```
   FTP_SERVER: ftp.hostinger.com
   ```

   **Opción C - IP directa:**
   ```
   FTP_SERVER: 123.45.67.89
   ```

   **Username:** Puede ser:
   ```
   u123456789
   u123456789@tudominio.com
   ```

   **Password:** La contraseña que creaste o generaste

---

### **Paso 2: Actualizar los GitHub Secrets CORRECTAMENTE**

⚠️ **IMPORTANTE:** Si los secrets ya existen, hay que BORRARLOS y crearlos de nuevo.

1. **Ir a tu repositorio en GitHub:**
   ```
   https://github.com/tu-usuario/tercerTiempo
   ```

2. **Click en "Settings"** (pestaña superior)

3. **En el menú izquierdo:**
   - Click en **"Secrets and variables"**
   - Click en **"Actions"**

4. **BORRAR los secrets existentes** (si existen):
   - Click en cada secret (FTP_SERVER, FTP_USERNAME, FTP_PASSWORD)
   - Click en **"Remove secret"**
   - Confirmá la eliminación

5. **Crear los secrets NUEVOS:**

   **Secret 1: FTP_SERVER**
   - Click **"New repository secret"**
   - Name: `FTP_SERVER`
   - Value: (pegar el servidor que obtuviste de Hostinger, SIN `ftp://`, SIN espacios)
     - Ejemplo correcto: `ftp.tudominio.com`
     - Ejemplo INCORRECTO: `ftp://ftp.tudominio.com` ❌
     - Ejemplo INCORRECTO: ` ftp.tudominio.com ` (con espacios) ❌
   - Click **"Add secret"**

   **Secret 2: FTP_USERNAME**
   - Click **"New repository secret"**
   - Name: `FTP_USERNAME`
   - Value: (pegar el username exacto de Hostinger, SIN espacios)
     - Ejemplo: `u123456789`
   - Click **"Add secret"**

   **Secret 3: FTP_PASSWORD**
   - Click **"New repository secret"**
   - Name: `FTP_PASSWORD`
   - Value: (pegar la contraseña exacta, SIN espacios)
   - Click **"Add secret"**

6. **Verificar que los 3 secrets estén creados:**
   ```
   ✓ FTP_SERVER          Updated now
   ✓ FTP_USERNAME        Updated now
   ✓ FTP_PASSWORD        Updated now
   ```

---

### **Paso 3: Probar la conexión FTP localmente (OPCIONAL pero recomendado)**

Antes de hacer push, podés probar si las credenciales funcionan con FileZilla:

1. **Descargar FileZilla (gratis):**
   - https://filezilla-project.org/

2. **Configurar conexión:**
   - Host: `ftp.tudominio.com` (el FTP_SERVER)
   - Username: `u123456789` (el FTP_USERNAME)
   - Password: (tu FTP_PASSWORD)
   - Port: `21`

3. **Click "Quickconnect"**

4. **Resultado esperado:**
   - ✅ Si conecta: Las credenciales están OK, el problema era de GitHub
   - ❌ Si NO conecta: Las credenciales están mal, verificá en Hostinger

---

### **Paso 4: Hacer push para disparar el workflow**

Una vez que los secrets estén correctos:

```bash
# En tu proyecto local
git add .github/workflows/deploy.yml
git commit -m "Fix FTP deployment configuration"
git push origin main
```

---

### **Paso 5: Verificar el nuevo intento de deploy**

1. **Ir a GitHub → Actions**
   - https://github.com/tu-usuario/tercerTiempo/actions

2. **Ver el workflow en tiempo real**
   - Deberías ver el nuevo workflow corriendo

3. **Revisar los logs mejorados:**
   - Ahora vas a ver más información de debug:
     - Password configured: YES (length: XX) ← **Debe decir YES**
     - DNS lookup del servidor
     - Test de conexión al puerto 21

4. **Resultado esperado:**
   - ✅ **Verde**: Deploy exitoso
   - ❌ **Rojo**: Ver logs para identificar el error específico

---

## 🔍 Errores comunes y soluciones

### Error: "Password length: 0" o "Password configured: NO"
**Causa:** El secret `FTP_PASSWORD` está vacío o no existe.
**Solución:** Borrar y recrear el secret `FTP_PASSWORD` en GitHub.

### Error: "ENOTFOUND"
**Causa:** El `FTP_SERVER` es incorrecto o tiene formato inválido.
**Solución:**
- Verificar en Hostinger el servidor FTP correcto
- Asegurarse que NO tenga `ftp://` al principio
- Probar con IP directa si el dominio falla

### Error: "530 Login incorrect"
**Causa:** Username o password incorrectos.
**Solución:**
- Verificar que el username sea exacto (puede incluir `@dominio.com`)
- Resetear la password FTP en Hostinger y actualizar el secret

### Error: "Connection timeout"
**Causa:** Hostinger puede estar bloqueando IPs de GitHub Actions.
**Solución:**
- Contactar al soporte de Hostinger
- Preguntar si permiten conexiones FTP desde GitHub Actions IPs
- Alternativa: Usar SFTP en lugar de FTP (requiere cambiar el workflow)

### Error: "Port 21 no responde"
**Causa:** El servidor FTP puede usar SFTP (puerto 22) en lugar de FTP.
**Solución:**
- Verificar en Hostinger si usan FTP o SFTP
- Si es SFTP, cambiar el workflow para usar SFTP

---

## 🚀 Si todo sigue fallando: Alternativa con SFTP

Algunos hostings (incluyendo Hostinger en ciertos planes) solo permiten SFTP. Si FTP no funciona, probá este workflow alternativo:

```yaml
# Reemplazar el step de Deploy con esto:
- name: Deploy via SFTP
  uses: wlixcc/SFTP-Deploy-Action@v1.2.4
  with:
    server: ${{ secrets.FTP_SERVER }}
    username: ${{ secrets.FTP_USERNAME }}
    password: ${{ secrets.FTP_PASSWORD }}
    port: 22
    local_path: './build/*'
    remote_path: '/public_html/'
    sftp_only: true
```

---

## 📞 Contactar Soporte de Hostinger

Si después de todo esto sigue sin funcionar:

1. **Abrir chat de soporte en hPanel:**
   - https://hpanel.hostinger.com/
   - Click en el chat (esquina inferior derecha)

2. **Preguntarles:**
   ```
   Hola, estoy intentando configurar GitHub Actions para hacer deploy
   automático via FTP/SFTP a mi hosting. ¿Podrían confirmarme:

   1. ¿El servidor FTP correcto para mi dominio?
   2. ¿Usan FTP (puerto 21) o SFTP (puerto 22)?
   3. ¿Hay alguna restricción de IP para conexiones FTP desde servidores externos?
   4. ¿El formato correcto del username FTP?

   Mi dominio es: tudominio.com
   ```

3. **Ellos te van a dar la info exacta para tu caso.**

---

## ✅ Checklist final antes de reintentar:

- [ ] Obtuve las credenciales FTP directamente de Hostinger hPanel
- [ ] Borré y recreé los 3 secrets en GitHub (FTP_SERVER, FTP_USERNAME, FTP_PASSWORD)
- [ ] El FTP_SERVER NO tiene `ftp://` al principio
- [ ] El FTP_SERVER NO tiene espacios antes/después
- [ ] Probé las credenciales con FileZilla (opcional)
- [ ] Hice push del workflow actualizado
- [ ] Revisé los nuevos logs de debug en GitHub Actions

---

**¡Dale que va! Con estos cambios debería funcionar.** 🚀
