# 🔑 Instagram Access Token - Guía de Generación

## Cómo obtener y renovar tu Access Token de Instagram

---

## ✅ Pre-requisitos

Antes de generar el token, asegurate de haber completado:

- [ ] Meta Developer App creada → Ver [INSTAGRAM_META_DEVELOPER_SETUP.md](./INSTAGRAM_META_DEVELOPER_SETUP.md)
- [ ] Instagram Basic Display agregado a tu app
- [ ] Usuario @teamtercertiempo agregado como Instagram Tester
- [ ] Invitación aceptada en Instagram App

---

## 🎫 Paso 1: Generar Short-Lived Token (1 hora)

### 1.1 Ir a User Token Generator

1. Abrir Meta Developer Console: https://developers.facebook.com/apps/
2. Seleccionar tu app **"Tercer Tiempo FC Website"**
3. En el menú lateral, click en **"Instagram Basic Display"**
4. Scroll down hasta **"User Token Generator"**

### 1.2 Generar Token

1. Click en el botón **"Generate Token"** junto a tu usuario @teamtercertiempo
2. Se abre ventana popup de Instagram

### 1.3 Autorizar la App

1. **Login a Instagram** con las credenciales de @teamtercertiempo
2. Leer los permisos solicitados:
   - Ver tu perfil básico
   - Ver tus fotos y videos
3. Click **"Autorizar"** o **"Allow"**

### 1.4 Copiar Token

1. Se cierra el popup
2. Aparece un **Access Token** en el campo de texto
3. **Copiar el token completo** (empieza con `IGQ...` o `IGAAA...`)

**Ejemplo de token:**
```
IGQWRPZAjNQZAlJxMjBwODhEZAGNWZA1k2cWZAmVlM5dGdGZAGRZAeW9hOTJmLWFlZAjktNWU5Yi1kZAWEtNjM4OWRlNGYwZAzIyNDgZD
```

⚠️ **IMPORTANTE:** Este token dura solo **1 hora**. Necesitás cambiarlo por un Long-Lived Token.

---

## ⏰ Paso 2: Convertir a Long-Lived Token (60 días)

### 2.1 Obtener credenciales de tu app

En Meta Developer Console:
1. Ir a **Settings** → **Basic**
2. Copiar:
   - **App ID:** (número de 15 dígitos)
   - **App Secret:** (string alfanumérico) → Click **"Show"**

### 2.2 Hacer request para Long-Lived Token

Usar uno de estos métodos:

#### **Opción A: cURL (Terminal/CMD)**

```bash
curl -X GET "https://graph.instagram.com/access_token?grant_type=ig_exchange_token&client_secret=TU_APP_SECRET&access_token=TU_SHORT_LIVED_TOKEN"
```

**Reemplazar:**
- `TU_APP_SECRET` → Tu App Secret
- `TU_SHORT_LIVED_TOKEN` → El token de 1 hora que generaste

#### **Opción B: Navegador**

Abrir esta URL en tu navegador (reemplazando los valores):

```
https://graph.instagram.com/access_token?grant_type=ig_exchange_token&client_secret=TU_APP_SECRET&access_token=TU_SHORT_LIVED_TOKEN
```

#### **Opción C: Postman**

1. Crear nuevo GET request
2. URL: `https://graph.instagram.com/access_token`
3. Query Params:
   - `grant_type`: `ig_exchange_token`
   - `client_secret`: Tu App Secret
   - `access_token`: Tu Short-Lived Token
4. Send

### 2.3 Respuesta Exitosa

Deberías recibir un JSON como este:

```json
{
  "access_token": "IGQWRPxxx...",
  "token_type": "bearer",
  "expires_in": 5183944
}
```

- **`access_token`**: Tu nuevo Long-Lived Token (¡este es el bueno!)
- **`expires_in`**: Segundos hasta expiración (≈60 días)

⚠️ **Error común:** Si `expires_in` es 3600, te olvidaste de hacer el exchange y seguís con el short-lived token.

---

## 💾 Paso 3: Guardar Token en .env.local

### 3.1 Crear archivo .env.local

En la raíz del proyecto:

```bash
# Si no existe el archivo, crearlo
touch .env.local
```

### 3.2 Agregar el Token

Abrir `.env.local` y pegar:

```bash
# Instagram API Configuration
REACT_APP_INSTAGRAM_ACCESS_TOKEN=IGQWRPxxx...TU_LONG_LIVED_TOKEN_AQUI
REACT_APP_INSTAGRAM_USER_ID=
```

**Ejemplo real:**
```bash
REACT_APP_INSTAGRAM_ACCESS_TOKEN=IGQWRPZAjNQZAlJxMjBwODhEZAGNWZA1k2cWZAmVlM5dGdGZAGRZAeW9hOTJmLWFlZAjktNWU5Yi1kZAWEtNjM4OWRlNGYwZAzIyNDgZD
```

### 3.3 Verificar .gitignore

**CRÍTICO:** Verificar que `.env.local` esté en `.gitignore`:

```bash
# Verificar
cat .gitignore | grep ".env.local"
```

Debe aparecer: `.env.local` ✅

---

## ✅ Paso 4: Verificar que Funciona

### 4.1 Reiniciar servidor de desarrollo

```bash
# Detener npm start (Ctrl+C)
# Volver a iniciar
npm start
```

⚠️ **Importante:** React solo lee variables de entorno al iniciar. Si cambiás `.env.local`, **SIEMPRE** reiniciar el servidor.

### 4.2 Verificar en consola del navegador

1. Abrir http://localhost:3000
2. Abrir DevTools (F12) → Console
3. **NO debe aparecer:**
   ```
   ⚠️ Instagram Access Token no configurado
   ```

4. Si no hay warnings → **Token configurado correctamente ✅**

### 4.3 Test manual del token

Abrir esta URL en tu navegador (reemplazando TU_TOKEN):

```
https://graph.instagram.com/me?fields=id,username&access_token=TU_TOKEN
```

**Respuesta esperada:**
```json
{
  "id": "123456789",
  "username": "teamtercertiempo"
}
```

**Error 190 (token inválido):** El token expiró o es incorrecto.

---

## 🔄 Renovación de Token (Cada 60 días)

### ¿Cuándo renovar?

Los Long-Lived Tokens duran **60 días**. Opciones:

#### **Opción A: Renovación Manual**

Cada 50-55 días, repetir los pasos 1-4 completos.

#### **Opción B: Renovación Automática**

El servicio de Instagram incluye método `refreshAccessToken()`:

```javascript
import { getInstagramService } from './services/instagram/instagramAPI';

// Renovar token programáticamente
const service = getInstagramService();
const newToken = await service.refreshAccessToken();

console.log('Nuevo token:', newToken.accessToken);
console.log('Expira en (segundos):', newToken.expiresIn);
```

**Crear un script de renovación:**

`scripts/refresh-instagram-token.js`:
```javascript
require('dotenv').config({ path: '.env.local' });
const fetch = require('node-fetch');

async function refreshToken() {
  const currentToken = process.env.REACT_APP_INSTAGRAM_ACCESS_TOKEN;

  const url = `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${currentToken}`;

  const response = await fetch(url);
  const data = await response.json();

  console.log('Nuevo token:', data.access_token);
  console.log('Expira en:', data.expires_in, 'segundos');
  console.log('\nActualizar .env.local con el nuevo token');
}

refreshToken();
```

**Ejecutar cada 50 días:**
```bash
node scripts/refresh-instagram-token.js
```

---

## 🆘 Troubleshooting

### Error: "Invalid OAuth access token"

**Posibles causas:**
1. Token expirado (pasaron >60 días)
2. Token revocado en Instagram
3. App de Meta en modo Review (debe estar en Development)

**Solución:** Generar nuevo token desde paso 1.

---

### Error: "The Instagram user is not authenticated"

**Causa:** No sos Instagram Tester o no aceptaste la invitación.

**Solución:**
1. Ir a Meta Developer → Instagram Basic Display → User Token Generator
2. Verificar que tu usuario aparezca en la lista
3. Ir a Instagram App → Configuración → Seguridad → Apps y sitios web
4. Aceptar invitación si aparece
5. Esperar 10 minutos y reintentar

---

### Error: "Cannot convert to long-lived token"

**Causa:** App Secret incorrecto o token ya expiró.

**Solución:**
1. Verificar App Secret en Settings → Basic
2. Generar nuevo short-lived token (paso 1)
3. Inmediatamente hacer exchange (paso 2)

---

### Token funciona en navegador pero no en la app

**Causa:** Variable de entorno no cargada.

**Solución:**
1. Verificar que `.env.local` esté en la raíz del proyecto (no en `src/`)
2. Verificar nombre exacto: `REACT_APP_INSTAGRAM_ACCESS_TOKEN`
3. Reiniciar `npm start` completamente (Ctrl+C y volver a iniciar)
4. Limpiar cache: `rm -rf node_modules/.cache`

---

## 📅 Checklist de Renovación (Cada 50-55 días)

- [ ] Generar nuevo Short-Lived Token en Meta Developer
- [ ] Convertir a Long-Lived Token con cURL/Postman
- [ ] Actualizar token en `.env.local`
- [ ] Reiniciar servidor de desarrollo (`npm start`)
- [ ] Verificar en navegador que funciona
- [ ] Si está en producción, actualizar variable en Hostinger
- [ ] Probar en producción que carga posts

---

## 🔐 Mejores Prácticas

### ✅ HACER:

- ✅ Renovar token cada 50 días (10 días antes de expirar)
- ✅ Documentar fecha de última renovación
- ✅ Guardar tokens anteriores temporalmente (por si falla)
- ✅ Verificar token funciona antes de commitear código

### ❌ NO HACER:

- ❌ Esperar a que el token expire para renovarlo
- ❌ Commitear `.env.local` al repositorio
- ❌ Hardcodear el token en el código
- ❌ Compartir el token públicamente (Slack, email, screenshots)

---

## 📊 Monitoreo de Expiración

### Calcular días restantes:

```javascript
// En consola del navegador o Node.js
const expiresIn = 5183944; // Valor de expires_in del response
const diasRestantes = Math.floor(expiresIn / 86400);

console.log(`Token expira en ${diasRestantes} días`);
```

### Agregar a tu código (opcional):

```javascript
// src/utils/instagram-token-monitor.js
export function checkTokenExpiration() {
  const tokenDate = localStorage.getItem('instagram_token_date');

  if (!tokenDate) {
    console.warn('Token date not set');
    return;
  }

  const daysSinceToken = Math.floor(
    (Date.now() - new Date(tokenDate).getTime()) / (1000 * 60 * 60 * 24)
  );

  if (daysSinceToken > 50) {
    console.warn(`⚠️ Instagram token tiene ${daysSinceToken} días. Renovar pronto!`);
  }
}
```

---

## 📞 Recursos Adicionales

### Documentación oficial:
- [Long-Lived Tokens](https://developers.facebook.com/docs/instagram-basic-display-api/guides/long-lived-access-tokens)
- [Refreshing Tokens](https://developers.facebook.com/docs/instagram-basic-display-api/guides/long-lived-access-tokens#refresh-a-long-lived-token)
- [Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/)

### Tools útiles:
- [JWT.io](https://jwt.io/) - Decodificar tokens
- [Postman](https://www.postman.com/) - Testing de API
- [Graph API Explorer](https://developers.facebook.com/tools/explorer/)

---

**✅ Token configurado y funcionando!**

Próximo paso: Implementar frontend para mostrar los posts → [INSTAGRAM_QUICK_START.md](./INSTAGRAM_QUICK_START.md)
