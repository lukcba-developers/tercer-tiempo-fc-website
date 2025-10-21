# Google AdSense - Guía Completa de Configuración

Esta guía te ayudará a configurar Google AdSense en el sitio de Tercer Tiempo FC paso a paso.

## 📋 Tabla de Contenidos

1. [Resumen de Implementación](#resumen-de-implementación)
2. [Crear Cuenta de Google AdSense](#1-crear-cuenta-de-google-adsense)
3. [Obtener Publisher ID](#2-obtener-publisher-id)
4. [Crear Unidades de Anuncios](#3-crear-unidades-de-anuncios)
5. [Configurar el Sitio](#4-configurar-el-sitio)
6. [Verificar Implementación](#5-verificar-implementación)
7. [Activar Modo Producción](#6-activar-modo-producción)
8. [Mejores Prácticas](#7-mejores-prácticas)
9. [Troubleshooting](#8-troubleshooting)

---

## Resumen de Implementación

✅ **CONFIGURACIÓN COMPLETA - ANUNCIOS ACTIVOS:**

### Sistema Implementado:
- ✅ Componente `AdBanner` reutilizable con lazy loading
- ✅ 3 espacios publicitarios en Homepage
- ✅ 3 espacios publicitarios en Calendario
- ✅ Configuración centralizada en `src/config/adsense.js`
- ✅ Script de AdSense cargando en `public/index.html`

### Configuración de AdSense:
- ✅ Cuenta de Google AdSense creada
- ✅ Publisher ID configurado: `ca-pub-7749305087095261`
- ✅ 6 Ad Units creadas en Google AdSense
- ✅ 6 Slot IDs reales configurados:
  - Homepage Top: `1765596163`
  - Homepage Between: `8856143344`
  - Homepage Bottom: `8139432827`
  - Calendario Top: `1490263990`
  - Calendario Between: `4200187817`
  - Calendario Sidebar: `6578939148`
- ✅ **Modo producción ACTIVADO** (`testMode: false`)

### ⏳ Pendiente (Acciones de Seguimiento):
1. **Desactivar Auto Ads** en panel de AdSense (recomendado)
2. **Esperar aprobación de Google** (24-48 horas)
3. **Hacer deploy a producción**
4. **Monitorear panel de AdSense** semanalmente

---

## 1. Crear Cuenta de Google AdSense

### Paso 1.1: Registrarse en AdSense

1. Ve a [https://www.google.com/adsense/start/](https://www.google.com/adsense/start/)
2. Hace click en **"Comenzar"** o **"Sign Up"**
3. Ingresá tu email de Gmail (o creá uno nuevo para el club)
4. Ingresá la URL del sitio: `https://tercertiempo.com` (o tu dominio real)
5. Seleccioná tu país: **Argentina**
6. Aceptá los Términos y Condiciones

### Paso 1.2: Completar Información de Pago

1. **Nombre y dirección**: Datos del club o representante legal
2. **Método de pago**:
   - Transferencia bancaria (recomendado para Argentina)
   - Cheque (tarda más)
3. **Umbral de pago**: $100 USD (mínimo para recibir pagos)

⏱️ **Tiempo estimado**: 10-15 minutos

---

## 2. Obtener Publisher ID

### Paso 2.1: Verificar el Sitio

Una vez creada la cuenta, AdSense te pedirá verificar que sos dueño del sitio:

1. Copiar el código de verificación que te da AdSense
2. Pegarlo en `public/index.html` dentro del `<head>`:

```html
<!-- Google AdSense Verification Code -->
<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXXXXXXXXXXXXXX"
     crossorigin="anonymous"></script>
```

3. Hacer deploy del sitio con el código
4. Volver a AdSense y hacer click en **"Verificar"**

### Paso 2.2: Copiar tu Publisher ID

Una vez verificado el sitio, verás tu **Publisher ID** en el panel de AdSense:

- Se ve así: `ca-pub-1234567890123456`
- Está en la esquina superior derecha del panel
- También en **Configuración → Información de la cuenta**

**🔥 Guardá este ID, lo vas a necesitar!**

⏱️ **Tiempo de verificación**: 24-48 horas (a veces inmediato)

---

## 3. Crear Unidades de Anuncios

### Paso 3.1: Entender los Espacios Publicitarios

El sitio tiene **6 espacios publicitarios** configurados:

| Ubicación | Tamaño | Descripción |
|-----------|--------|-------------|
| **Homepage - Top Banner** | 728x90 (Leaderboard) | Después de "Por Qué Bancarnos" |
| **Homepage - Between Sections** | Responsive (Auto) | Entre secciones (después de Team) |
| **Homepage - Bottom Banner** | 728x90 (Leaderboard) | Final de página (después de News) |
| **Calendario - Top Banner** | 728x90 (Leaderboard) | Después del hero |
| **Calendario - Between Results** | Responsive (Auto) | Después de los resultados |
| **Calendario - Sidebar** | 300x250 (Rectangle) | Antes del CTA final |

### Paso 3.2: Crear las Ad Units en AdSense

1. En el panel de AdSense, andá a **Anuncios → Por sitio**
2. Hacé click en **"Crear nueva unidad de anuncios"**
3. Para cada espacio publicitario:

#### Homepage - Top Banner
- **Nombre**: `Tercer Tiempo - Homepage Top`
- **Tipo**: Display ads
- **Tamaño**: Leaderboard (728x90)
- **Responsive**: No
- Click en **"Crear"** y **copiar el Slot ID** (ej: `1234567890`)

#### Homepage - Between Sections
- **Nombre**: `Tercer Tiempo - Homepage Between`
- **Tipo**: Display ads
- **Tamaño**: Responsive
- **Responsive**: Sí
- Copiar el Slot ID

#### Homepage - Bottom Banner
- **Nombre**: `Tercer Tiempo - Homepage Bottom`
- **Tipo**: Display ads
- **Tamaño**: Leaderboard (728x90)
- **Responsive**: No
- Copiar el Slot ID

#### Calendario - Top Banner
- **Nombre**: `Tercer Tiempo - Calendario Top`
- **Tipo**: Display ads
- **Tamaño**: Leaderboard (728x90)
- **Responsive**: No
- Copiar el Slot ID

#### Calendario - Between Results
- **Nombre**: `Tercer Tiempo - Calendario Between`
- **Tipo**: Display ads
- **Tamaño**: Responsive
- **Responsive**: Sí
- Copiar el Slot ID

#### Calendario - Sidebar
- **Nombre**: `Tercer Tiempo - Calendario Sidebar`
- **Tipo**: Display ads
- **Tamaño**: Medium Rectangle (300x250)
- **Responsive**: No
- Copiar el Slot ID

⏱️ **Tiempo estimado**: 15-20 minutos

**📝 Anotá todos los Slot IDs en un archivo, los vas a necesitar en el siguiente paso!**

---

## 4. Configurar el Sitio

### Paso 4.1: Actualizar el Publisher ID

Abrí el archivo `src/config/adsense.js` y reemplazá el Publisher ID:

```javascript
export const ADSENSE_CONFIG = {
  // Reemplazar con tu Publisher ID real
  publisherId: 'ca-pub-1234567890123456', // ← TU ID REAL ACÁ
  testMode: true, // Mantener en true por ahora
  scriptSrc: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',
};
```

### Paso 4.2: Actualizar los Slot IDs

En el mismo archivo, reemplazá cada `slot` con los IDs reales de las Ad Units que creaste:

```javascript
export const AD_SLOTS = {
  homepage: {
    topBanner: {
      slot: '1234567890', // ← Tu Slot ID real de "Homepage Top"
      size: 'leaderboard',
      format: 'horizontal',
      description: 'Banner superior homepage (728x90)',
    },
    betweenSections: {
      slot: '3456789012', // ← Tu Slot ID real de "Homepage Between"
      size: 'auto',
      format: 'auto',
      description: 'Entre secciones responsive',
    },
    bottomBanner: {
      slot: '4567890123', // ← Tu Slot ID real de "Homepage Bottom"
      size: 'leaderboard',
      format: 'horizontal',
      description: 'Banner inferior homepage (728x90)',
    },
  },
  calendario: {
    topBanner: {
      slot: '5678901234', // ← Tu Slot ID real de "Calendario Top"
      size: 'leaderboard',
      format: 'horizontal',
      description: 'Banner superior calendario (728x90)',
    },
    betweenResults: {
      slot: '7890123456', // ← Tu Slot ID real de "Calendario Between"
      size: 'auto',
      format: 'auto',
      description: 'Entre resultados',
    },
    sidebar: {
      slot: '6789012345', // ← Tu Slot ID real de "Calendario Sidebar"
      size: 'rectangle',
      format: 'rectangle',
      description: 'Sidebar calendario (300x250)',
    },
  },
  // ... otros slots
};
```

### Paso 4.3: Actualizar el Publisher ID en AdBanner.js

Abrí `src/components/AdBanner.js` y reemplazá el Publisher ID en la línea 122:

```javascript
<ins
  className="adsbygoogle"
  style={{ display: 'block' }}
  data-ad-client="ca-pub-1234567890123456" // ← TU ID REAL ACÁ
  data-ad-slot={slot}
  data-ad-format={format}
  data-full-width-responsive={responsive ? 'true' : 'false'}
/>
```

### Paso 4.4: Agregar Script Global de AdSense

Abrí `public/index.html` y agregá el script de AdSense en el `<head>`:

```html
<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="utf-8" />
    <!-- ... otros meta tags ... -->

    <!-- Google AdSense Script -->
    <script
      async
      src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1234567890123456"
      crossorigin="anonymous"
    ></script>

    <title>Tercer Tiempo FC</title>
  </head>
  <body>
    <!-- ... -->
  </body>
</html>
```

⏱️ **Tiempo estimado**: 10 minutos

---

## 5. Verificar Implementación

### Paso 5.1: Probar en Modo Test

1. Asegurate de que `testMode: true` en `src/config/adsense.js`
2. Ejecutá el servidor de desarrollo:
   ```bash
   npm start
   ```
3. Abrí [http://localhost:3000](http://localhost:3000)
4. Deberías ver **placeholders de anuncios** con el ícono 📢

**✅ Si ves los placeholders, la implementación está correcta!**

### Paso 5.2: Probar en Modo Producción (Local)

1. Cambiá `testMode: false` en `src/config/adsense.js`
2. Reiniciá el servidor (`Ctrl+C` y `npm start`)
3. Deberías ver **anuncios reales de AdSense** o espacios en blanco (si aún no fueron aprobados)

⚠️ **Importante**: Los anuncios pueden tardar **24-48 horas** en aparecer después de crear las Ad Units.

### Paso 5.3: Probar en Producción

1. Hacé un build de producción:
   ```bash
   npm run build
   ```
2. Hacé deploy del sitio (Netlify, Vercel, Hostinger, etc.)
3. Visitá el sitio en producción y verificá los anuncios

⏱️ **Tiempo de aprobación de anuncios**: 24-48 horas (a veces hasta 1 semana)

---

## 6. Activar Modo Producción

Una vez que:
- ✅ Tenés el Publisher ID real
- ✅ Tenés todos los Slot IDs reales
- ✅ Actualizaste `adsense.js` y `AdBanner.js`
- ✅ Los anuncios fueron aprobados por Google

### Cambiar a Producción:

Abrí `src/config/adsense.js` y cambiá:

```javascript
export const ADSENSE_CONFIG = {
  publisherId: 'ca-pub-1234567890123456', // Tu ID real
  testMode: false, // ← Cambiar a false
  scriptSrc: 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js',
};
```

Hacé commit y push:

```bash
git add .
git commit -m "feat: Activar Google AdSense en producción"
git push origin main
```

**🎉 ¡Listo! Los anuncios están activos y generando ingresos.**

---

## 7. Mejores Prácticas

### 7.1 Optimización de Ingresos

- **No poner demasiados anuncios**: Máximo 3 por página (ya configurado)
- **Ubicaciones estratégicas**: Los anuncios "above the fold" (visibles sin scroll) suelen generar más clicks
- **Responsive**: Los anuncios auto se adaptan mejor a mobile

### 7.2 Experiencia de Usuario

- **No molestar a sponsors potenciales**: Las páginas `/bancanos` y `/donaciones` NO tienen anuncios (ya configurado)
- **Lazy loading**: Los anuncios solo cargan cuando están cerca del viewport (ya implementado)
- **Diseño coherente**: Los anuncios tienen el estilo del sitio (fondo oscuro, bordes dorados)

### 7.3 Monitoreo

- **Revisá el panel de AdSense semanalmente**:
  - Ver cuánto ganaste
  - Qué anuncios rinden mejor
  - Optimizar ubicaciones
- **Google Analytics**: Integralo con AdSense para ver correlación tráfico/ingresos

### 7.4 Políticas de AdSense

⚠️ **MUY IMPORTANTE - No violar estas reglas o te banean:**
- ❌ NO hacer click en tus propios anuncios
- ❌ NO pedir a otros que hagan click
- ❌ NO poner texto tipo "Click acá" cerca de anuncios
- ❌ NO modificar el código de AdSense
- ✅ Contenido original y de calidad
- ✅ Cumplir políticas de contenido (no violencia, no adultos, etc.)

[Leer políticas completas](https://support.google.com/adsense/answer/48182)

---

## 8. Troubleshooting

### Problema: Los anuncios no aparecen

**Posibles causas:**

1. **AdSense aún no aprobó el sitio**
   - Solución: Esperar 24-48 horas después de verificar el sitio
   - Revisar el panel de AdSense para ver el estado

2. **Slot IDs incorrectos**
   - Solución: Verificar que los Slot IDs en `adsense.js` coincidan con los de AdSense
   - Revisar la consola del navegador (F12) para errores

3. **Publisher ID incorrecto**
   - Solución: Verificar que el ID en `adsense.js` y `AdBanner.js` sea el mismo que en AdSense

4. **Script no cargó**
   - Solución: Verificar que el script esté en `public/index.html`
   - Revisar la consola para errores de red
   - Verificar que el navegador no tenga AdBlock activo

5. **AdSense bloqueó los anuncios en esa página**
   - Solución: Revisar el panel de AdSense → "Bloqueo de anuncios"
   - Verificar que el contenido cumpla las políticas

### Problema: Aparece "Espacio Publicitario" (placeholder)

**Causa**: `testMode: true` en `src/config/adsense.js`

**Solución**: Cambiar a `testMode: false`

### Problema: Aparece "⚠️ AdSense no configurado"

**Causa**: No hay Slot ID configurado para ese espacio publicitario

**Solución**: Verificar que el slot esté en `AD_SLOTS` en `adsense.js`

### Problema: Los anuncios se ven cortados en mobile

**Causa**: Tamaños fijos (leaderboard, rectangle) no son responsive

**Solución**: Cambiar a `size="auto"` y `format="auto"` para mobile

### Problema: Los ingresos son muy bajos

**Posibles causas:**

1. **Poco tráfico**: Necesitás más visitas al sitio
   - Solución: SEO, redes sociales, promoción del sitio

2. **Clicks bajos**: Los usuarios no hacen click en los anuncios
   - Solución: Reposicionar anuncios, probar diferentes tamaños

3. **Nicho de bajo CPC**: Fútbol amateur puede tener CPC bajo
   - Solución: Diversificar contenido, crear más páginas

4. **AdSense aún está "aprendiendo"**: Los primeros meses el CPC es más bajo
   - Solución: Esperar 2-3 meses para que AdSense optimice

---

## 📊 Estimación de Ingresos

**Factores que afectan:**
- Tráfico mensual
- CTR (Click-Through Rate): 1-2% promedio
- CPC (Cost Per Click): $0.10 - $1.00 para Argentina
- RPM (Revenue Per Mille): $1-5 por cada 1000 visitas

**Ejemplo:**
```
1000 visitas/mes × 1% CTR × $0.30 CPC = $3 USD/mes
10,000 visitas/mes × 1.5% CTR × $0.50 CPC = $75 USD/mes
50,000 visitas/mes × 2% CTR × $0.80 CPC = $800 USD/mes
```

**Umbral de pago**: $100 USD (cuando llegues a $100, AdSense te paga)

---

## 📚 Recursos Adicionales

- [Guía oficial de AdSense](https://support.google.com/adsense)
- [Políticas de AdSense](https://support.google.com/adsense/answer/48182)
- [Optimización de ingresos](https://support.google.com/adsense/answer/17957)
- [Formatos de anuncios](https://support.google.com/adsense/answer/185665)

---

## ✅ Checklist Final

Antes de lanzar a producción, verificá que:

- [ ] Cuenta de AdSense creada y verificada
- [ ] Publisher ID obtenido y configurado en `adsense.js` y `AdBanner.js`
- [ ] 6 Ad Units creadas en AdSense
- [ ] 6 Slot IDs copiados y configurados en `adsense.js`
- [ ] Script de AdSense agregado en `public/index.html`
- [ ] `testMode: false` en producción
- [ ] Anuncios visibles en localhost
- [ ] Build de producción exitoso (`npm run build`)
- [ ] Deploy del sitio con anuncios
- [ ] Anuncios visibles en producción (puede tardar 24-48hs)
- [ ] Panel de AdSense mostrando impresiones

---

**🚀 ¡Éxitos con la monetización del sitio!**

Si tenés dudas, revisá la [documentación oficial de AdSense](https://support.google.com/adsense) o contactá a soporte de Google.

---

*Última actualización: Octubre 2025*

📋 Ahora necesitás crear las otras 5 Ad Units

Seguí el mismo proceso 5 veces más y anotá cada Slot ID:

Ad Unit #2 - Homepage Between Sections

1. Volvé a Anuncios → Por bloque de anuncios
2. Click en "Anuncios de display"
3. Nombre: Homepage - Between Sections
4. Formato: Horizontal
5. Tamaño: Adaptable
6. Click "Crear"
7. Copiá el Slot ID (el número en data-ad-slot="XXXXXX")

Ad Unit #3 - Homepage Bottom Banner

1. Mismo proceso
2. Nombre: Homepage - Bottom Banner
3. Formato: Horizontal
4. Tamaño: Adaptable
5. Copiá el Slot ID

Ad Unit #4 - Calendario Top Banner

1. Mismo proceso
2. Nombre: Calendario - Top Banner
3. Formato: Horizontal
4. Tamaño: Adaptable
5. Copiá el Slot ID

Ad Unit #5 - Calendario Between Results

1. Mismo proceso
2. Nombre: Calendario - Between Results
3. Formato: Horizontal
4. Tamaño: Adaptable
5. Copiá el Slot ID

Ad Unit #6 - Calendario Sidebar

1. Mismo proceso
2. Nombre: Calendario - Sidebar
3. Formato: Cuadrado 👈 (diferente, este es cuadrado)
4. Tamaño: Adaptable
5. Copiá el Slot ID

  ---