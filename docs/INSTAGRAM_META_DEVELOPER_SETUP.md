# 📱 Instagram - Configuración Meta Developer App

## Guía paso a paso para configurar Instagram Basic Display API

---

## ✅ Pre-requisitos

Antes de comenzar, asegurate de tener:

1. **Cuenta de Instagram de Tercer Tiempo FC**
   - Usuario: [@teamtercertiempo](https://www.instagram.com/teamtercertiempo/)
   - Debe ser cuenta **Business** o **Creator** (no Personal)

2. **Cuenta de Facebook vinculada**
   - Necesaria para acceder a Meta Developer Console
   - No es necesario tener página de Facebook, solo cuenta personal

3. **Acceso a Meta Developer Console**
   - Crear cuenta en: https://developers.facebook.com/

---

## 📝 Paso 1: Convertir Instagram a Cuenta Business

Si tu cuenta de Instagram ya es Business o Creator, **saltear este paso**.

### Cómo verificar tipo de cuenta:

1. Abrir Instagram App en celular
2. Ir a tu Perfil → Menú (☰) → Configuración ⚙️
3. Buscar sección **"Cuenta"** o **"Account"**
4. Si dice **"Switch to Personal Account"** → Ya sos Business ✅
5. Si dice **"Switch to Professional Account"** → Necesitás convertir ❌

### Cómo convertir a Business:

1. Instagram App → Perfil → ☰ Menú → **Configuración**
2. **Cuenta** → **Cambiar tipo de cuenta**
3. **Cambiar a cuenta profesional**
4. Seleccionar categoría: **"Deportes y Entretenimiento"** o **"Equipo Deportivo"**
5. Elegir tipo: **"Creador"** (recomendado) o **"Empresa"**
6. Completar datos de contacto
7. ✅ Listo

---

## 🚀 Paso 2: Crear Meta Developer App

### 2.1 Crear Nueva App

1. Ir a: https://developers.facebook.com/apps/create/
2. Click **"Create App"** (botón verde)
3. Seleccionar tipo de app: **"Consumer"** (NO elegir Business)
4. Click **"Next"**

### 2.2 Configurar Detalles de la App

**Formulario de creación:**

- **App Name:** `Tercer Tiempo FC Website`
- **App Contact Email:** (tu email de contacto)
- **App Purpose:** Elegir **"Yourself or your own business"**

Click **"Create App"**

### 2.3 Verificación de Seguridad

- Meta puede pedirte completar un CAPTCHA
- Ingresar tu contraseña de Facebook si te lo pide

---

## 📸 Paso 3: Agregar Instagram Basic Display

### 3.1 Agregar Producto

1. En el dashboard de tu app, buscar sección **"Add Products"**
2. Buscar **"Instagram Basic Display"**
3. Click **"Set Up"**

### 3.2 Crear Instagram App

1. Scroll down hasta **"Create New App"**
2. Click **"Create New App"**
3. Se generará automáticamente:
   - **Instagram App ID**
   - **Instagram App Secret**
   - **Client OAuth Token**

⚠️ **NO CERRAR ESTA PÁGINA AÚN** - Necesitarás estos datos más adelante

---

## ⚙️ Paso 4: Configurar OAuth Settings

### 4.1 Valid OAuth Redirect URIs

Esta URL es donde Instagram redirige después de autorizar la app.

**Para desarrollo local:**
```
https://localhost:3000/auth/instagram/callback
```

**Para producción (cuando lo subas a Hostinger):**
```
https://tercertiempofc.com/auth/instagram/callback
https://www.tercertiempofc.com/auth/instagram/callback
```

### 4.2 Deauthorize Callback URL

URL donde Instagram notifica si un usuario revoca acceso.

```
https://tercertiempofc.com/auth/instagram/deauthorize
```

### 4.3 Data Deletion Request URL

URL para manejar solicitudes de eliminación de datos (GDPR compliance).

```
https://tercertiempofc.com/auth/instagram/delete
```

### 4.4 Guardar Cambios

Click **"Save Changes"** al final de la página

---

## 🔑 Paso 5: Agregar Instagram Test User

### 5.1 Ir a User Token Generator

1. En el panel de Instagram Basic Display
2. Scroll hasta **"User Token Generator"**
3. Buscar sección **"Add or Remove Instagram Testers"**

### 5.2 Agregar Tu Cuenta

1. Click **"Add Instagram Testers"**
2. Ingresar el **username de Instagram** (@teamtercertiempo)
3. Click **"Submit"**

### 5.3 Aceptar Invitación en Instagram

1. Abrir Instagram App en celular
2. Ir a **Configuración ⚙️** → **Seguridad** → **Apps y sitios web**
3. Buscar **"Tester Invites"** o **"Invitaciones de Prueba"**
4. Aceptar la invitación de **"Tercer Tiempo FC Website"**

⚠️ **IMPORTANTE:** Sin este paso NO podrás generar tokens

---

## 🎫 Paso 6: Generar Access Token

Ver guía detallada en: [INSTAGRAM_TOKEN_GENERATION.md](./INSTAGRAM_TOKEN_GENERATION.md)

**Resumen rápido:**

1. En User Token Generator, click **"Generate Token"**
2. Se abre ventana de autorización de Instagram
3. Login con @teamtercertiempo
4. Autorizar la app
5. Copiar el **Access Token** generado
6. Guardar en `.env.local`:

```bash
REACT_APP_INSTAGRAM_ACCESS_TOKEN=IGQWRPxxx...
```

---

## ✅ Verificación Final

### Checklist de configuración:

- [ ] Cuenta de Instagram convertida a Business/Creator
- [ ] Meta Developer App creada
- [ ] Instagram Basic Display agregado
- [ ] OAuth Redirect URIs configuradas
- [ ] Instagram Tester agregado y aceptado
- [ ] Access Token generado
- [ ] Token guardado en `.env.local`
- [ ] `.env.local` está en `.gitignore`

---

## 🆘 Troubleshooting

### Error: "The Instagram user is not a tester"

**Solución:**
- Verificar que aceptaste la invitación en Instagram App
- Esperar 5-10 minutos y reintentar

### Error: "Redirect URI mismatch"

**Solución:**
- Verificar que la URI en Meta Developer sea exactamente igual a la configurada
- Incluir o excluir `www.` según corresponda
- Verificar protocolo `https://`

### No puedo generar token

**Solución:**
1. Verificar que la app esté en modo **"Development"**
2. Verificar que tu usuario sea Instagram Tester
3. Logout y login de Instagram
4. Probar desde navegador en modo incógnito

### App no aparece en Instagram → Apps y sitios web

**Solución:**
- Verificar que agregaste el usuario correcto en User Token Generator
- Escribir el username SIN el @
- Esperar hasta 30 minutos para que sincronice

---

## 📚 Recursos Adicionales

### Documentación oficial:
- [Instagram Basic Display API](https://developers.facebook.com/docs/instagram-basic-display-api/getting-started)
- [User Token Generator](https://developers.facebook.com/docs/instagram-basic-display-api/overview#user-token-generator)
- [Instagram Platform Policy](https://developers.facebook.com/docs/instagram-platform)

### Tools útiles:
- [Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/)
- [Graph API Explorer](https://developers.facebook.com/tools/explorer/)

---

## 🔐 Seguridad

### ⚠️ NUNCA hacer:

- ❌ Commitear `.env.local` al repositorio
- ❌ Compartir tu Access Token públicamente
- ❌ Subir screenshots con tokens visibles
- ❌ Hardcodear el token en el código fuente

### ✅ SIEMPRE hacer:

- ✅ Guardar token solo en `.env.local`
- ✅ Verificar que `.env.local` esté en `.gitignore`
- ✅ Rotar token cada 60 días (o usar refresh automático)
- ✅ Usar variables de entorno en producción (Hostinger)

---

## 📞 Soporte

Si tenés problemas con la configuración:

1. Revisar la guía de troubleshooting arriba
2. Consultar [INSTAGRAM_QUICK_START.md](./INSTAGRAM_QUICK_START.md)
3. Verificar documentación oficial de Meta
4. Buscar en [Meta Developer Community](https://developers.facebook.com/community/)

---

**✅ Setup completado!**

Siguiente paso: [Generar Access Token](./INSTAGRAM_TOKEN_GENERATION.md)
