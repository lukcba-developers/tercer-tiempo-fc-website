# Tercer Tiempo FC - Sitio Web Oficial

[![React](https://img.shields.io/badge/React-19.1.1-blue.svg)](https://reactjs.org/)
[![React Router](https://img.shields.io/badge/React_Router-7.9.3-red.svg)](https://reactrouter.com/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

Sitio web oficial del club amateur de fútbol **Tercer Tiempo FC** de Despeñaderos, Córdoba, Argentina. Una aplicación web moderna construida con React que captura la esencia y el espíritu de un verdadero equipo de barrio.

## 🏆 Características

- **Diseño Responsive**: Optimizado para dispositivos móviles y desktop
- **Navegación SPA**: Single Page Application con React Router
- **Identidad Cordobesa**: Contenido auténtico con jerga y tono local
- **Secciones Destacadas**:
  - Hero carousel dinámico
  - Crack de la Cancha (Jugador destacado)
  - Calendario de partidos
  - Sistema de donaciones
  - Historia del club con timeline interactivo
  - Noticias y novedades

## 🛠️ Tecnologías

- **Frontend**: React 19.1.1
- **Routing**: React Router DOM 7.9.3
- **Estilos**: CSS Modules con variables CSS custom
- **Testing**: Jest + React Testing Library
- **Build Tool**: Create React App

## 🚀 Instalación y Desarrollo

### Prerrequisitos

- Node.js >= 16.0.0
- npm >= 8.0.0

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/tercertiempofc/tercer-tiempo-fc-website.git

# Navegar al directorio
cd tercer-tiempo-fc-website

# Instalar dependencias
npm install
```

### Desarrollo

```bash
# Iniciar servidor de desarrollo
npm start
```

El sitio estará disponible en `http://localhost:3000`

### Build de Producción

```bash
# Crear build optimizado
npm run build
```

### Testing

```bash
# Ejecutar tests
npm test

# Ejecutar tests con coverage
npm test -- --coverage
```

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes reutilizables
│   ├── Header/         # Navegación principal
│   ├── Hero/           # Carousel principal
│   ├── PlayerOfTheWeek/ # Crack de la Cancha
│   ├── News/           # Sección de noticias
│   ├── Donations/      # Sistema de donaciones
│   ├── History/        # Timeline del club
│   └── Footer/         # Pie de página
├── pages/              # Páginas de la aplicación
│   ├── Calendario.js   # Página de calendario
│   ├── Picados.js      # Página de picados
│   └── Contacto.js     # Página de contacto
├── App.js              # Componente principal
└── App.css             # Variables CSS globales
```

## 🎨 Sistema de Diseño

### Paleta de Colores

- **Verde Oscuro**: `#2D5A3D` - Color principal del club
- **Verde Medio**: `#3A7350` - Gradientes y acentos
- **Verde Claro**: `#4A8C63` - Elementos secundarios
- **Verde Neón**: `#39FF14` - Títulos destacados
- **Dorado**: `#C5A23C` - CTAs y elementos importantes
- **Colores de UI**: Grises y blancos para contenido

### Tipografía

- **Primaria**: Inter, system fonts
- **Títulos**: Bebas Neue, Montserrat

## 🌟 Características Destacadas

### Hero Carousel
- Carrusel automático con navegación manual
- Efectos de parallax y animaciones suaves
- CTAs dinámicos con React Router

### Crack de la Cancha
- Sistema de jugador destacado semanal
- Efectos glassmorphism y partículas animadas
- Estadísticas interactivas

### Timeline Histórico
- Línea de tiempo interactiva con efectos visuales
- Fondo oscuro para mejor contraste
- Iconos destacados con animaciones

### Sistema de Donaciones
- Niveles de donación con nombres creativos
- Integración con WhatsApp para procesamiento
- Diseño que motiva la participación

## 📱 Integración WhatsApp

El sitio incluye múltiples puntos de contacto via WhatsApp:
- Donaciones
- Inscripciones a picados
- Contacto general
- Confirmación de asistencia

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para detalles.

## 👥 Equipo

**Tercer Tiempo FC** - Club Amateur de Fútbol
- **Fundado**: 2025
- **Ubicación**: Despeñaderos, Córdoba, Argentina
- **Filosofía**: "Donde la amistad se patea y se brinda"

## 📞 Contacto

- **WhatsApp**: +54 9 351 234 5678
- **Email**: info@tercertiempofc.com
- **Ubicación**: Despeñaderos, Córdoba

---

**¡Dale que la banda te está esperando!** ⚽💚
