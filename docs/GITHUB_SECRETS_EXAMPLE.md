# 🔐 Ejemplo: Cómo Configurar GitHub Secrets

## Paso a Paso con Capturas Conceptuales

### 1. Acceder a Settings del Repositorio

```
Tu Repositorio → Settings (⚙️ arriba a la derecha)
```

**Ruta visual:**
```
github.com/tu-usuario/tercerTiempo
    ↓
[Settings] (tab superior)
    ↓
Menú izquierdo → [Secrets and variables] → [Actions]
    ↓
Botón verde: [New repository secret]
```

---

### 2. Agregar Secret #1: FTP_SERVER

**Formulario:**
```
┌─────────────────────────────────────────┐
│ Name *                                  │
│ ┌─────────────────────────────────────┐ │
│ │ FTP_SERVER                          │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ Secret *                                │
│ ┌─────────────────────────────────────┐ │
│ │ ftp.tercertiempofc.com              │ │
│ └─────────────────────────────────────┘ │
│                                         │
│           [Add secret]                  │
└─────────────────────────────────────────┘
```

**Ejemplo real:**
```
Name:   FTP_SERVER
Secret: ftp.tercertiempofc.com
```

---

### 3. Agregar Secret #2: FTP_USERNAME

**Formulario:**
```
┌─────────────────────────────────────────┐
│ Name *                                  │
│ ┌─────────────────────────────────────┐ │
│ │ FTP_USERNAME                        │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ Secret *                                │
│ ┌─────────────────────────────────────┐ │
│ │ webmaster@tercertiempofc.com        │ │
│ └─────────────────────────────────────┘ │
│                                         │
│           [Add secret]                  │
└─────────────────────────────────────────┘
```

**Ejemplo real:**
```
Name:   FTP_USERNAME
Secret: webmaster@tercertiempofc.com
```

---

### 4. Agregar Secret #3: FTP_PASSWORD

**Formulario:**
```
┌─────────────────────────────────────────┐
│ Name *                                  │
│ ┌─────────────────────────────────────┐ │
│ │ FTP_PASSWORD                        │ │
│ └─────────────────────────────────────┘ │
│                                         │
│ Secret *                                │
│ ┌─────────────────────────────────────┐ │
│ │ ••••••••••••••••                    │ │
│ └─────────────────────────────────────┘ │
│                                         │
│           [Add secret]                  │
└─────────────────────────────────────────┘
```

**Ejemplo real:**
```
Name:   FTP_PASSWORD
Secret: TuPasswordSegura123!
```

---

### 5. Resultado Final - Vista de Secrets

Una vez agregados los 3 secrets, deberías ver:

```
Repository secrets
┌──────────────────────────────────────────────────────┐
│ Name              Updated        Actions             │
├──────────────────────────────────────────────────────┤
│ FTP_PASSWORD      2 minutes ago  [Update] [Remove]  │
│ FTP_SERVER        5 minutes ago  [Update] [Remove]  │
│ FTP_USERNAME      4 minutes ago  [Update] [Remove]  │
└──────────────────────────────────────────────────────┘
```

**✅ Importante:**
- Los valores NO se pueden ver después de agregarlos
- Solo se pueden actualizar o eliminar
- Son 100% seguros y encriptados

---

## 📍 Dónde Obtener los Valores FTP de Hostinger

### Opción A: Desde hPanel

```
1. Login en: hpanel.hostinger.com
   ↓
2. [Hosting] → Seleccionar tu plan
   ↓
3. Menú lateral → [FTP Accounts]
   ↓
4. Buscar o crear cuenta FTP
   ↓
5. Copiar:
   - Server: ftp.tercertiempofc.com
   - Username: tu_usuario@tercertiempofc.com
   - Password: (la que configuraste)
```

### Opción B: Email de Bienvenida

Hostinger envía un email con:
```
Subject: Welcome to Hostinger!

FTP Details:
- Host: ftp.yourdomain.com
- Username: youruser@yourdomain.com
- Password: ••••••••
```

---

## 🧪 Probar Credenciales FTP (Opcional)

Antes de configurar GitHub, podés probar con FileZilla:

```
1. Descargar FileZilla: filezilla-project.org
2. Abrir FileZilla
3. Ir a: File → Site Manager
4. [New Site]
5. Ingresar:
   - Host: ftp.tercertiempofc.com
   - Port: 21
   - Protocol: FTP
   - Encryption: Use explicit FTP over TLS
   - Logon Type: Normal
   - User: usuario@tercertiempofc.com
   - Password: tu_password
6. [Connect]
```

**Si conecta exitosamente → Las credenciales son correctas ✅**

---

## ⚠️ Errores Comunes

### Error: "Secret name can only contain alphanumeric characters"

**Incorrecto:**
```
FTP-SERVER    ❌ (guión medio)
FTP.SERVER    ❌ (punto)
FTP SERVER    ❌ (espacio)
```

**Correcto:**
```
FTP_SERVER    ✅ (guión bajo)
FTPSERVER     ✅ (sin espacios)
```

### Error: "Invalid FTP credentials"

**Verificar:**
- ✅ Servidor FTP correcto (sin `ftp://` ni `https://`)
- ✅ Usuario incluye `@tercertiempofc.com`
- ✅ Password sin espacios al inicio/final
- ✅ Puerto 21 (default) está abierto

---

## 🎯 Validación Final

Antes de hacer push, verificar:

```
✅ 3 secrets creados en GitHub
✅ Nombres EXACTOS (mayúsculas, guión bajo)
✅ Credenciales testeadas con FileZilla
✅ Workflow file (.github/workflows/deploy.yml) existe
✅ .htaccess en /public/ existe
```

**Si todo está ✅ → Estás listo para hacer push y deployar**

---

**Creado:** Octubre 2025
**Proyecto:** Tercer Tiempo FC
**Propósito:** Deployment automático con GitHub Actions
