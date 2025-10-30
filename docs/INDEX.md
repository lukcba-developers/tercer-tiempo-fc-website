# 📚 Índice de Documentación - Tercer Tiempo FC

Este documento es el índice completo de toda la documentación del proyecto. Usa esta guía para encontrar rápidamente la información que necesitás.

---

## 🎯 Documentación Principal

### README.md (Raíz del proyecto)
**Ubicación**: `/README.md`

**Contenido**: Documentación general del proyecto
- Overview del proyecto y objetivos
- Características técnicas y de marketing
- Stack tecnológico (React 19.1.1, React Router 7.9.3)
- Comandos disponibles (npm start, build, test, lint)
- Arquitectura y patrones de diseño
- Estructura del proyecto completa
- Estrategia de sponsors y monetización
- Sistema de analytics
- Testing (11 archivos de test)
- Deployment y hosting
- Guía de contribución

**Cuándo usarlo**: Primera lectura para entender el proyecto completo.

---

### CLAUDE.md (Raíz del proyecto)
**Ubicación**: `/CLAUDE.md`

**Contenido**: Instrucciones específicas para Claude Code AI
- Comandos y scripts disponibles
- Overview de arquitectura
- Decisiones técnicas clave
- Estructura de componentes y hooks
- Sistema de navegación híbrida
- Integración Instagram (Instagram Basic Display API)
- Analytics y conversión de sponsors
- Guías de contenido y lenguaje cordobés
- Testing y coverage
- Archivos importantes de referencia

**Cuándo usarlo**: Si trabajás con Claude Code o querés entender convenciones del proyecto.

---

## 🛠️ Documentación Técnica

### TECH_STACK.md
**Ubicación**: `/docs/TECH_STACK.md`

**Contenido**: Stack tecnológico completo y replicable
- Core technologies (React, React Router, PropTypes)
- Sistema de diseño (CSS custom properties)
- Arquitectura del proyecto (Atomic Design)
- Librerías y dependencias
- Tooling y scripts (ESLint, Prettier, Husky)
- Data management con JSON
- Features implementadas (navegación, WhatsApp, images, analytics)
- Deployment y hosting
- Testing suite
- Mejores prácticas
- Guía para replicar en nuevos proyectos

**Cuándo usarlo**: Para entender el stack tecnológico completo o replicar la arquitectura en otro proyecto.

---

### SOLID_CLEAN_CODE_ANALYSIS.md
**Ubicación**: `/docs/SOLID_CLEAN_CODE_ANALYSIS.md`

**Contenido**: Análisis de código y arquitectura
- Principios SOLID aplicados
- Clean Code patterns
- Separación de responsabilidades
- Análisis de componentes principales
- Code smells y refactoring sugerido

**Cuándo usarlo**: Para entender decisiones arquitectónicas y mejores prácticas de código.

---

## 📊 Analytics y Monetización

### ANALYTICS_SETUP.md
**Ubicación**: `/docs/ANALYTICS_SETUP.md`

**Contenido**: Sistema de analytics para tracking de sponsors
- Configuración de archivos (analytics.js, useAnalytics.js)
- 18 eventos implementados (alta/media/baja prioridad)
- Uso del hook useAnalytics en componentes
- Setup de Google Analytics 4
- Métricas clave y KPIs
- Funnel de conversión de sponsors
- Debug y testing

**Cuándo usarlo**: Para configurar Google Analytics 4 o entender el sistema de tracking.

---

### GOOGLE_ANALYTICS_SETUP.md
**Ubicación**: `/docs/GOOGLE_ANALYTICS_SETUP.md`

**Contenido**: Setup detallado de Google Analytics 4
- Paso a paso para crear cuenta GA4
- Configuración de measurement ID
- Integración con el sitio
- Verificación de instalación

**Cuándo usarlo**: Complemento detallado de ANALYTICS_SETUP.md.

---

### ADSENSE_SETUP.md
**Ubicación**: `/docs/ADSENSE_SETUP.md`

**Contenido**: Configuración completa de Google AdSense
- Crear cuenta de AdSense
- Obtener Publisher ID (ca-pub-7749305087095261)
- Crear 6 unidades de anuncios
- Configurar el sitio (adsense.js, AdBanner.js)
- Verificar implementación
- Activar modo producción
- Mejores prácticas y políticas
- Troubleshooting
- Estimación de ingresos

**Cuándo usarlo**: Para configurar o mantener Google AdSense en el sitio.

---

## 🚀 Deployment

### DEPLOYMENT_GUIDE.md
**Ubicación**: `/docs/DEPLOYMENT_GUIDE.md`

**Contenido**: Guía de deployment automático con GitHub Actions
- Requisitos previos
- Obtener credenciales FTP de Hostinger
- Configurar secrets en GitHub
- Subir workflow de GitHub Actions
- Verificar deployment
- Flujo de trabajo automático (git push → deploy)
- Troubleshooting de errores comunes
- Deployment manual opcional
- Monitoreo post-deployment

**Cuándo usarlo**: Para configurar o troubleshootear el deployment automático.

---

### DEPLOYMENT_README.md
**Ubicación**: `/docs/DEPLOYMENT_README.md`

**Contenido**: Instrucciones generales de deployment
- Overview del proceso de deployment
- Opciones de hosting

**Cuándo usarlo**: Lectura complementaria a DEPLOYMENT_GUIDE.md.

---

### GUIA_DEPLOYMENT_HOSTINGER.md
**Ubicación**: `/docs/GUIA_DEPLOYMENT_HOSTINGER.md`

**Contenido**: Deployment específico para Hostinger
- Configuración FTP
- cPanel setup
- Troubleshooting específico de Hostinger

**Cuándo usarlo**: Si usás Hostinger como hosting provider.

---

### VERIFICAR_DEPLOYMENT.md
**Ubicación**: `/docs/VERIFICAR_DEPLOYMENT.md`

**Contenido**: Checklist post-deployment
- Verificación de funcionalidades
- Testing en producción
- Performance checks

**Cuándo usarlo**: Después de cada deployment para verificar que todo funciona.

---

### GITHUB_SECRETS_EXAMPLE.md
**Ubicación**: `/docs/GITHUB_SECRETS_EXAMPLE.md`

**Contenido**: Ejemplo de configuración de GitHub Secrets
- Formato de secrets para CI/CD
- FTP credentials
- API keys

**Cuándo usarlo**: Para configurar secrets en GitHub Actions.

---

## 📝 Guías de Actualización de Contenido

Estas guías están diseñadas para **usuarios no técnicos** que necesitan actualizar contenido del sitio sin tocar código.

### ACTUALIZAR_PLANTEL.md
**Ubicación**: `/docs/ACTUALIZAR_PLANTEL.md`

**Contenido**: Cómo actualizar el plantel del equipo
- Ubicación de archivos (public/plantel.json)
- Actualizar estadísticas de un jugador
- Agregar un jugador nuevo
- Agregar foto de jugador (fotos circulares)
- Posiciones válidas
- Formato de descripción con Markdown
- Actualizar estadísticas del equipo
- Desactivar/eliminar jugadores
- Troubleshooting

**Cuándo usarlo**: Para actualizar jugadores, estadísticas o fotos del plantel.

---

### ACTUALIZAR_CRACK_SEMANAL.md
**Ubicación**: `/docs/ACTUALIZAR_CRACK_SEMANAL.md`

**Contenido**: Guía rápida para actualizar el crack de la semana
- Subir foto del jugador (opcional)
- Editar crack-de-la-semana.json
- Sistema de rotación (actual → cracks anteriores)
- Plantillas copy-paste
- Posiciones válidas
- Tips (sin foto, foto desde internet)
- Ejemplo completo de actualización semanal

**Cuándo usarlo**: Cada semana para destacar al mejor jugador del partido.

---

### ACTUALIZAR_LEGENDARIOS.md
**Ubicación**: `/docs/ACTUALIZAR_LEGENDARIOS.md`

**Contenido**: Guía para actualizar jugadores legendarios
- Gestión de legendarios.json
- Agregar nuevos legendarios
- Formato de datos

**Cuándo usarlo**: Para agregar jugadores históricos del club.

---

### ACTUALIZAR_SPONSORS.md
**Ubicación**: `/docs/ACTUALIZAR_SPONSORS.md`

**Contenido**: Guía para actualizar sponsors
- Subir logo del sponsor
- Editar sponsors.json
- Tipos de sponsors (principal, colaborador, amigo)
- Categorías disponibles
- Plantilla para nuevo sponsor
- Tips (sin logo, logo desde internet)
- Ejemplo completo de agregar sponsor
- Optimizar logos (tamaño, formato, compresión)

**Cuándo usarlo**: Para agregar, modificar o eliminar sponsors.

---

### ACTUALIZAR_SPONSORS_BANNER.md
**Ubicación**: `/docs/ACTUALIZAR_SPONSORS_BANNER.md`

**Contenido**: Guía para actualizar el banner de sponsors
- Editar sponsors-banner.json
- Formato de datos del banner
- Orden de aparición

**Cuándo usarlo**: Para actualizar el banner horizontal de sponsors que aparece en la homepage.

---

## 🗂️ Estructura de Archivos del Proyecto

```
tercerTiempo/
├── README.md                           # 📖 Documentación principal
├── CLAUDE.md                           # 🤖 Instrucciones para Claude Code
├── package.json                        # 📦 Dependencias y scripts
│
├── docs/                               # 📚 Documentación
│   ├── INDEX.md                        # 📑 Este archivo (índice de docs)
│   ├── TECH_STACK.md                   # 🛠️ Stack tecnológico
│   ├── SOLID_CLEAN_CODE_ANALYSIS.md    # 🔍 Análisis de código
│   ├── ANALYTICS_SETUP.md              # 📊 Setup de Analytics
│   ├── GOOGLE_ANALYTICS_SETUP.md       # 📊 GA4 detallado
│   ├── ADSENSE_SETUP.md                # 💰 AdSense setup
│   ├── DEPLOYMENT_GUIDE.md             # 🚀 Deployment automático
│   ├── DEPLOYMENT_README.md            # 🚀 Deployment overview
│   ├── GUIA_DEPLOYMENT_HOSTINGER.md    # 🚀 Hostinger específico
│   ├── VERIFICAR_DEPLOYMENT.md         # ✅ Post-deployment checks
│   ├── GITHUB_SECRETS_EXAMPLE.md       # 🔐 GitHub Secrets
│   ├── ACTUALIZAR_PLANTEL.md           # 📝 Actualizar plantel
│   ├── ACTUALIZAR_CRACK_SEMANAL.md     # 🏆 Actualizar crack semanal
│   ├── ACTUALIZAR_LEGENDARIOS.md       # 🌟 Actualizar legendarios
│   ├── ACTUALIZAR_SPONSORS.md          # 🤝 Actualizar sponsors
│   └── ACTUALIZAR_SPONSORS_BANNER.md   # 🎯 Actualizar banner sponsors
│
├── public/                             # 📂 Archivos estáticos
│   ├── plantel.json                    # 👥 Datos del plantel
│   ├── crack-de-la-semana.json         # 🏆 Crack de la semana
│   ├── legendarios.json                # 🌟 Jugadores legendarios
│   ├── sponsors.json                   # 🤝 Sponsors principales
│   ├── sponsors-banner.json            # 🎯 Sponsors del banner
│   └── fotos-jugadores/                # 📸 Fotos de jugadores
│
├── src/                                # 💻 Código fuente
│   ├── components/                     # 🧩 Componentes React
│   │   ├── common/                     # Reutilizables
│   │   ├── features/                   # Features específicas
│   │   ├── layout/                     # Layout components
│   │   ├── Team/                       # Componentes de equipo
│   │   └── Sponsors/                   # Componentes de sponsors
│   │
│   ├── pages/                          # 📄 Páginas/Rutas
│   │   ├── Calendario.js
│   │   ├── Contacto.js
│   │   ├── Bancanos.js                 # 💰 Landing de sponsors
│   │   ├── Donaciones.js
│   │   ├── Picados.js
│   │   └── NotFound.js
│   │
│   ├── hooks/                          # 🪝 Custom Hooks
│   │   ├── useNavigation.js
│   │   ├── useWhatsApp.js
│   │   ├── useAnalytics.js
│   │   ├── useInstagram.js             # Instagram API
│   │   ├── useJsonData.js              # JSON loading
│   │   └── ...
│   │
│   ├── context/                        # 🌐 Global State
│   │   └── AppContext.js
│   │
│   ├── config/                         # ⚙️ Configuración
│   │   ├── constants.js
│   │   ├── analytics.js
│   │   ├── adsense.js
│   │   ├── seo.js
│   │   └── ...
│   │
│   ├── services/                       # 🔧 Servicios
│   │   ├── api/                        # Mock API
│   │   └── instagram/                  # Instagram API
│   │
│   ├── utils/                          # 🛠️ Utilidades
│   │   ├── validation.js
│   │   ├── whatsapp.js
│   │   ├── analytics.js
│   │   └── ...
│   │
│   └── data/                           # 📊 Datos estáticos
│       ├── news/
│       ├── sponsors/
│       └── team/
│
└── .github/                            # 🔄 GitHub Actions
    └── workflows/
        └── deploy.yml                  # CI/CD workflow
```

---

## 🎯 Flujos de Trabajo Comunes

### Para Desarrolladores

1. **Primer Setup**:
   - Leer: `README.md`
   - Leer: `CLAUDE.md`
   - Leer: `docs/TECH_STACK.md`

2. **Configurar Analytics**:
   - Seguir: `docs/ANALYTICS_SETUP.md`
   - Seguir: `docs/GOOGLE_ANALYTICS_SETUP.md`

3. **Configurar AdSense**:
   - Seguir: `docs/ADSENSE_SETUP.md`

4. **Deployment**:
   - Seguir: `docs/DEPLOYMENT_GUIDE.md`
   - Verificar: `docs/VERIFICAR_DEPLOYMENT.md`

### Para Gestores de Contenido

1. **Actualizar Jugadores**:
   - Seguir: `docs/ACTUALIZAR_PLANTEL.md`

2. **Destacar Jugador de la Semana**:
   - Seguir: `docs/ACTUALIZAR_CRACK_SEMANAL.md`

3. **Agregar Sponsor Nuevo**:
   - Seguir: `docs/ACTUALIZAR_SPONSORS.md`
   - Seguir: `docs/ACTUALIZAR_SPONSORS_BANNER.md`

4. **Agregar Legendario**:
   - Seguir: `docs/ACTUALIZAR_LEGENDARIOS.md`

---

## 📞 Contacto y Soporte

**Equipo de Desarrollo**: Tercer Tiempo FC Dev Team  
**Email**: contacto@tercertiempofc.com.ar  
**WhatsApp**: +54 351 460 3456  

**Para problemas técnicos**:
- Revisar este índice y buscar la documentación relevante
- Verificar consola del navegador (F12)
- Revisar logs de GitHub Actions (para deployment)
- Validar JSON con https://jsonlint.com/

---

## 🔄 Actualización de Documentación

**Última actualización**: Octubre 30, 2025  
**Versión del proyecto**: 1.0.0  
**Mantenido por**: Tercer Tiempo FC Dev Team + Claude Code  

**Historial de cambios**:
- 2025-10-30: Creación del índice, actualización de README.md con información real del proyecto
- 2025-10: Documentación inicial del proyecto

---

**💚⚽ Dale que va! Con esta documentación vas a poder manejar el sitio como un campeón. ⚽💚**
