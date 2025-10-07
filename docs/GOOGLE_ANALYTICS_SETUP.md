# 📊 Configuración de Google Analytics 4

Esta guía te ayudará a configurar Google Analytics 4 (GA4) para el sitio de Tercer Tiempo FC.

## 📝 Paso 1: Crear Cuenta de Google Analytics

1. Ve a [Google Analytics](https://analytics.google.com/)
2. Inicia sesión con tu cuenta de Google
3. Haz click en "Empezar a medir"
4. Crea una cuenta:
   - Nombre de cuenta: `Tercer Tiempo FC`
   - Configura opciones de uso compartido de datos (recomendado: todas activadas)

## 🏠 Paso 2: Crear Propiedad

1. Nombre de la propiedad: `Tercer Tiempo FC Website`
2. Zona horaria: `(GMT-03:00) Argentina`
3. Moneda: `Peso argentino (ARS)`
4. Haz click en "Siguiente"

## 🎯 Paso 3: Configurar Detalles del Negocio

1. Sector: `Deportes y fitness`
2. Tamaño de la empresa: `Pequeña (1-10 empleados)`
3. Objetivos del uso:
   - ✅ Medir el comportamiento de los usuarios
   - ✅ Medir conversiones
   - ✅ Obtener insights de clientes

## 🌐 Paso 4: Crear Flujo de Datos Web

1. Selecciona "Web"
2. URL del sitio web: `https://tercertiempofc.com` (o tu dominio)
3. Nombre del flujo: `Tercer Tiempo FC - Sitio Principal`
4. Haz click en "Crear flujo"

## 🔑 Paso 5: Obtener tu Measurement ID

1. Después de crear el flujo, verás tu **Measurement ID**
   - Formato: `G-XXXXXXXXXX`
2. **Copia este ID** - lo necesitarás en el siguiente paso

## 💻 Paso 6: Configurar el Sitio

### Opción A: Configuración Automática (Recomendada)

1. Abre el archivo `public/index.html`
2. Busca las líneas con `G-XXXXXXXXXX` (aparece 2 veces)
3. Reemplaza ambas con tu Measurement ID real

```html
<!-- Antes -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  gtag('config', 'G-XXXXXXXXXX', {

<!-- Después (con tu ID real) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-ABC123XYZ"></script>
<script>
  gtag('config', 'G-ABC123XYZ', {
```

4. Abre el archivo `src/config/analytics.js`
5. Actualiza la constante `GA4_MEASUREMENT_ID`:

```javascript
// Antes
export const GA4_MEASUREMENT_ID = 'G-XXXXXXXXXX';

// Después (con tu ID real)
export const GA4_MEASUREMENT_ID = 'G-ABC123XYZ';
```

### Opción B: Usar Variables de Entorno

1. Crea un archivo `.env.local` en la raíz del proyecto:
```
REACT_APP_GA_MEASUREMENT_ID=G-ABC123XYZ
```

2. Actualiza `src/config/analytics.js`:
```javascript
export const GA4_MEASUREMENT_ID = process.env.REACT_APP_GA_MEASUREMENT_ID || 'G-XXXXXXXXXX';
```

3. Actualiza `public/index.html` para usar la variable de entorno (requiere configuración adicional)

## ✅ Paso 7: Verificar que Funciona

1. Despliega el sitio o ejecuta en local: `npm start`
2. Visita tu sitio
3. En Google Analytics, ve a **Informes > Tiempo real**
4. Deberías ver tu visita en tiempo real

## 📊 Eventos que se Trackean Automáticamente

El sitio ya está configurado para trackear:

### 🤝 Sponsors/Bancanos
- `bancanos_page_view` - Visitas a la página de sponsors
- `whatsapp_sponsor_click` - Clicks en WhatsApp desde Bancanos
- `paquete_view` - Visualización de paquetes de sponsoreo
- `paquete_contactar_click` - Clicks en botones de contacto

### 💰 Donaciones
- `donaciones_page_view` - Visitas a la página de donaciones
- `donation_amount_click` - Clicks en montos de donación
- `donation_alias_copy` - Copias del alias CBU
- `donation_whatsapp_click` - Clicks en WhatsApp desde Donaciones

### 📱 Navegación General
- `team_view` - Visualización del equipo
- `calendar_view` - Visualización del calendario
- Page views automáticos en todas las páginas

## 🎯 Configurar Objetivos de Conversión

1. En GA4, ve a **Administrar > Eventos**
2. Marca como conversiones:
   - ✅ `whatsapp_sponsor_click`
   - ✅ `paquete_contactar_click`
   - ✅ `donation_amount_click`
   - ✅ `donation_alias_copy`

## 🔍 Ver Reportes Útiles

### Dashboard de Conversiones
- **Informes > Conversiones** - Ver todas las conversiones

### Embudo de Sponsors
- **Explorar > Análisis de embudo**
  1. `bancanos_page_view` → `paquete_view` → `whatsapp_sponsor_click`

### Embudo de Donaciones
- **Explorar > Análisis de embudo**
  1. `donaciones_page_view` → `donation_amount_click` → `donation_alias_copy`

## 🚨 Troubleshooting

### No veo datos en tiempo real
- Verifica que copiaste correctamente el Measurement ID
- Asegúrate de que no tengas bloqueadores de ads activos
- Espera 1-2 minutos, los datos pueden tardar

### Los eventos no aparecen
- Ve a **Administrar > Flujos de datos > Configuración de etiquetas mejorada**
- Activa todos los eventos automáticos

### Quiero más detalle en los eventos
- Puedes agregar parámetros adicionales editando `src/utils/analytics.js`

## 📞 Soporte

Si tenés problemas con la configuración, consultá:
- [Documentación oficial de GA4](https://support.google.com/analytics/answer/9304153)
- [Centro de ayuda de Google Analytics](https://support.google.com/analytics)

---

**Última actualización:** Octubre 2025
**Versión del sitio:** 1.0.0
