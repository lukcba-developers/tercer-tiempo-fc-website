# 📊 Analytics Setup - Tercer Tiempo FC

Sistema de analytics implementado para tracking de conversiones de sponsors.

## 📋 Tabla de Contenidos

- [Configuración](#configuración)
- [Eventos Implementados](#eventos-implementados)
- [Uso en Componentes](#uso-en-componentes)
- [Google Analytics 4 Setup](#google-analytics-4-setup)
- [Métricas Clave](#métricas-clave)

---

## ⚙️ Configuración

### Archivos principales

```
src/
├── utils/
│   └── analytics.js          # Funciones de tracking
├── config/
│   └── analytics.js          # Configuración de GA4 y FB Pixel
└── hooks/
    └── useAnalytics.js       # Custom hook para componentes
```

### Variables de entorno

El sistema está configurado para **no** trackear en desarrollo por defecto.

Para habilitar tracking en desarrollo, editar `src/config/analytics.js`:

```javascript
export const ANALYTICS_CONFIG = {
  enableInDevelopment: true, // Cambiar a true
  enableGA4: true,
  enableFacebookPixel: false,
  debug: process.env.NODE_ENV === 'development',
};
```

---

## 🎯 Eventos Implementados

### Alta Prioridad (Conversión Directa)

| Evento                      | Descripción                              | Componente              |
| --------------------------- | ---------------------------------------- | ----------------------- |
| `cta_banca_club_click`      | Click en CTA principal "Bancá al Club"   | Hero, WhySupport, etc.  |
| `whatsapp_sponsor_click`    | Click WhatsApp desde página Bancanos     | Bancanos                |
| `paquete_view`              | Visualización de paquetes                | Bancanos                |
| `paquete_contactar_click`   | Click en botón de paquete específico     | Bancanos                |
| `bancanos_page_view`        | Visita a página /bancanos                | useAnalytics (auto)     |

### Media Prioridad (Engagement)

| Evento                      | Descripción                              | Componente              |
| --------------------------- | ---------------------------------------- | ----------------------- |
| `sponsor_section_scroll`    | Scroll hasta sección sponsors            | Sponsors                |
| `testimonial_view`          | Visualización de testimonios             | Bancanos                |
| `faq_sponsor_expand`        | Expansión de FAQ de sponsors             | Bancanos                |
| `why_support_view`          | Visualización sección "Por Qué Bancarnos"| WhySupport (auto)       |
| `social_proof_view`         | Visualización de prueba social sponsors  | SponsorsSocialProof     |

### Baja Prioridad (Navegación)

| Evento                      | Descripción                              | Componente              |
| --------------------------- | ---------------------------------------- | ----------------------- |
| `team_view`                 | Visualización de equipo                  | Team                    |
| `calendar_view`             | Visualización de calendario              | useAnalytics (auto)     |

---

## 🔧 Uso en Componentes

### 1. Importar el hook

```jsx
import useAnalytics from '../hooks/useAnalytics';
```

### 2. Usar en el componente

```jsx
const MyComponent = () => {
  const { trackSponsorCTA, trackWhatsAppSponsor } = useAnalytics();

  const handleClick = () => {
    trackSponsorCTA('component_name');
    // ... resto del código
  };

  return <button onClick={handleClick}>Bancá al Club</button>;
};
```

### 3. Tracking automático de visibilidad

Para trackear cuando una sección es visible:

```jsx
import { useEffect, useRef } from 'react';
import useAnalytics from '../hooks/useAnalytics';

const MySection = () => {
  const { trackWhySupportView } = useAnalytics();
  const sectionRef = useRef(null);

  useEffect(() => {
    const currentRef = sectionRef.current;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          trackWhySupportView();
        }
      },
      { threshold: 0.5 }
    );

    if (currentRef) {
      observer.observe(currentRef);
    }

    return () => {
      if (currentRef) {
        observer.unobserve(currentRef);
      }
    };
  }, [trackWhySupportView]);

  return <section ref={sectionRef}>...</section>;
};
```

---

## 📈 Google Analytics 4 Setup

### Paso 1: Crear cuenta de GA4

1. Ir a [Google Analytics](https://analytics.google.com/)
2. Crear nueva propiedad
3. Copiar el **Measurement ID** (formato: `G-XXXXXXXXXX`)

### Paso 2: Configurar el ID

Editar `src/config/analytics.js`:

```javascript
export const GA4_MEASUREMENT_ID = 'G-TU_ID_REAL_AQUI';
```

### Paso 3: Agregar script a public/index.html

```html
<!-- Google Analytics 4 -->
<script
  async
  src="https://www.googletagmanager.com/gtag/js?id=G-TU_ID_REAL_AQUI"
></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag() {
    dataLayer.push(arguments);
  }
  gtag('js', new Date());
  gtag('config', 'G-TU_ID_REAL_AQUI');
</script>
```

### Paso 4: Verificar instalación

1. Abrir la app en el navegador
2. Abrir DevTools > Console
3. Verificar logs: `[Analytics Event] ...`
4. En GA4, ir a "Realtime" y verificar eventos en vivo

---

## 📊 Métricas Clave

### Funnel de Conversión de Sponsors

```
AWARENESS
↓ Hero CTA Click (cta_banca_club_click)
↓
CONSIDERATION
↓ Bancanos Page View (bancanos_page_view)
↓ Package View (paquete_view)
↓
DECISION
↓ Package Contact Click (paquete_contactar_click)
↓ WhatsApp Click (whatsapp_sponsor_click)
↓
CONVERSION
✅ Sponsor confirmado (fuera del tracking web)
```

### KPIs a monitorear

1. **Tasa de conversión Hero → Bancanos**: % de usuarios que hacen click en CTA del Hero
2. **Engagement en Bancanos**: Tiempo en página + views de paquetes
3. **Tasa de contacto**: % de usuarios que hacen click en WhatsApp
4. **Funnel drop-off**: Identificar dónde se pierden usuarios

### Dashboards recomendados en GA4

1. **Sponsor Funnel Overview**

   - Total events por etapa
   - Conversion rate por etapa
   - Tiempo promedio en cada etapa

2. **CTA Performance**

   - Clicks por fuente (hero_cta, why_support_cta, social_proof_cta)
   - Mejor performing CTA
   - A/B testing de copy

3. **Engagement Metrics**
   - Scroll depth
   - Time on page
   - Secciones más vistas

---

## 🔍 Debug y Testing

### En Development

Los eventos se loguean en consola:

```
[Analytics Event] {
  event_name: "cta_banca_club_click",
  event_category: "sponsor_conversion",
  source: "hero_cta",
  ...
}
```

### Verificar eventos en producción

1. Usar **Google Analytics Debugger** extension
2. O **GA4 DebugView** en el dashboard de Analytics
3. O verificar en consola del navegador (si debug está habilitado)

---

## 🚀 Próximos Pasos

### Implementaciones pendientes

- [ ] Integrar tracking en página **Bancanos** (paquetes, testimonios, FAQs)
- [ ] Agregar tracking de formularios de contacto
- [ ] Implementar scroll depth tracking
- [ ] Configurar Custom Dimensions en GA4
- [ ] Crear dashboards en Looker Studio

### Optimizaciones sugeridas

- [ ] Implementar cookie consent banner (GDPR compliance)
- [ ] A/B testing de CTAs usando GA4 Experiments
- [ ] Heatmaps con Hotjar o Microsoft Clarity
- [ ] Tracking de errores con Sentry

---

## 📝 Notas Importantes

- **Privacy**: El sistema respeta la configuración de `cookieConsent` en `analytics.js`
- **Performance**: Los eventos se envían de forma asíncrona, no afectan UX
- **Development**: Por defecto, analytics está **deshabilitado** en dev
- **Production**: Eventos se envían a GA4 solo si `window.gtag` está disponible

---

## 🤝 Soporte

Para dudas o issues con analytics:

1. Verificar setup de GA4 en `public/index.html`
2. Revisar logs en consola (development mode)
3. Verificar eventos en GA4 Realtime view
4. Consultar documentación de [GA4](https://developers.google.com/analytics/devguides/collection/ga4)

---

**Última actualización**: Octubre 2025
**Versión**: 1.0.0
