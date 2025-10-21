# Stack Tecnológico - Tercer Tiempo FC Website

Documentación completa de las tecnologías, herramientas y arquitectura usada en este proyecto, lista para replicar en nuevos proyectos.

---

## 📦 Core Technologies

### Frontend Framework
- **React 19.1.1** - Biblioteca principal para UI
  - Hooks modernos (useState, useEffect, useCallback, useMemo, useContext)
  - React.memo para optimización de componentes
  - Suspense y lazy loading para code splitting
  - Error Boundaries para manejo de errores

- **React Router 7.9.3** - Navegación SPA
  - Rutas: `/`, `/calendario`, `/contacto`, `/bancanos`
  - Navegación programática con `useNavigate()`
  - Detección de ubicación con `useLocation()`
  - Scroll suave a secciones (#team, #sponsors, etc.)

### Lenguaje
- **JavaScript (ES6+)** - No usa TypeScript
  - Arrow functions, destructuring, spread operator
  - Async/await para operaciones asíncronas
  - Modules (import/export)
  - Optional chaining (`?.`)
  - Nullish coalescing (`??`)

---

## 🎨 Styling & Design

### CSS
- **CSS Puro (CSS3)** - Sin preprocessadores
  - CSS Custom Properties (variables CSS)
  - CSS Grid y Flexbox para layouts
  - Media queries para responsive design
  - CSS Animations y Transitions
  - Gradientes y efectos visuales (glassmorphism)

### Sistema de Diseño
```css
/* Variables globales en src/App.css */
--verde-oscuro: #2D5A3D
--verde-neon: #39FF14
--dorado: #C5A23C
--spacing-system: 8px base (sm, md, lg, xl, xxl)
--radius-sm/md/lg/xl: Border radius consistente
--transition-base: 0.3s ease
```

### Responsive Design
- **Mobile First** approach
- Breakpoints:
  - Desktop: > 768px
  - Tablet: 768px
  - Mobile: < 480px

---

## 🏗️ Arquitectura del Proyecto

### Estructura de Carpetas

```
src/
├── components/           # Componentes de UI
│   ├── common/          # Componentes reutilizables
│   │   ├── Button.js
│   │   ├── Badge.js
│   │   ├── Card.js
│   │   ├── SafeImage.js
│   │   └── ErrorBoundary.js
│   ├── layout/          # Componentes de layout
│   │   ├── Header.js
│   │   └── Footer.js
│   ├── features/        # Componentes específicos
│   │   ├── Hero.js
│   │   ├── News.js
│   │   ├── Team.js
│   │   └── Sponsors.js
│   └── Team/            # Sub-componentes
│       ├── PlayerCard.js
│       └── AccordionTeam.js
├── pages/               # Páginas/Rutas
│   ├── Calendario.js
│   ├── Contacto.js
│   └── Bancanos.js
├── context/             # Context API
│   └── AppContext.js    # Estado global
├── hooks/               # Custom Hooks
│   ├── useNavigation.js
│   ├── useWhatsApp.js
│   ├── useScrollToSection.js
│   ├── useMediaQuery.js
│   └── useTeamFilters.js
├── services/            # Servicios externos
│   ├── api/             # Mock API layer
│   └── instagram/       # Integración Instagram
├── utils/               # Utilidades
│   ├── validation.js
│   ├── whatsapp.js
│   └── analytics.js
├── config/              # Configuración
│   ├── constants.js
│   ├── theme.js
│   └── adsense.js
├── data/                # Datos estáticos
│   ├── team/
│   ├── sponsors/
│   └── news/
└── types/               # PropTypes
    └── propTypes.js
```

### Patrones de Diseño

**1. Atomic Design**
- Atoms: Button, Badge, SafeImage
- Molecules: PlayerCard, SponsorCard
- Organisms: Team, Sponsors, Header
- Templates: App.js structure
- Pages: Calendario, Contacto

**2. Container/Presentational**
- Smart components: Manejan lógica y estado
- Dumb components: Solo reciben props y renderizan

**3. Custom Hooks Pattern**
- Lógica reutilizable extraída a hooks
- Separación de concerns
- Fácil testing

**4. Context API**
- Estado global sin Redux
- AppProvider para toda la app
- Evita props drilling

---

## 🔌 Librerías y Dependencias

### Producción
```json
{
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.3",
  "prop-types": "^15.8.1",           // Validación de props
  "web-vitals": "^2.1.4"             // Métricas de performance
}
```

### Testing
```json
{
  "@testing-library/react": "^16.3.0",
  "@testing-library/jest-dom": "^6.8.0",
  "@testing-library/dom": "^10.4.1",
  "@testing-library/user-event": "^13.5.0"
}
```

### Desarrollo
```json
{
  "react-scripts": "5.0.1",          // Webpack config de CRA
  "eslint-config-prettier": "^10.1.8",
  "eslint-plugin-jsx-a11y": "^6.10.2",      // Accesibilidad
  "eslint-plugin-react-hooks": "^6.1.0",
  "husky": "^9.1.7",                        // Git hooks
  "lint-staged": "^16.2.3",                 // Pre-commit linting
  "prettier": "^3.6.2",                     // Code formatting
  "sharp": "^0.34.4"                        // Optimización imágenes
}
```

---

## 🛠️ Tooling y Scripts

### Scripts NPM
```bash
# Desarrollo
npm start                    # Dev server (localhost:3000)
npm run build                # Build producción
npm test                     # Tests con Jest
npm test -- --coverage       # Tests con cobertura

# Code Quality
npm run lint                 # ESLint check
npm run lint:fix             # ESLint fix automático
npm run format               # Prettier format
npm run format:check         # Prettier check

# Utilities
npm run optimize:images      # Convertir JPG/PNG a WebP
npm run generate:sitemap     # Generar sitemap.xml
```

### Husky + Lint-staged
**Pre-commit hooks automáticos:**
```json
{
  "src/**/*.{js,jsx}": [
    "eslint --fix",
    "prettier --write"
  ],
  "src/**/*.css": [
    "prettier --write"
  ]
}
```

### ESLint Config
- `eslint-plugin-react-hooks` - Reglas para hooks
- `eslint-plugin-jsx-a11y` - Accesibilidad
- `eslint-config-prettier` - Integración con Prettier

---

## 📊 Data Management

### JSON como Base de Datos
```
public/
├── sponsors.json            # Datos de sponsors
├── sponsors-banner.json     # Sponsors para banner
├── team.json                # Plantel completo
└── news.json                # Noticias
```

**Ventajas:**
- No requiere backend
- Deploy estático
- Fácil actualización
- Versionado con Git
- Validación con JSON Schema

### Validación de Datos
```javascript
// src/utils/jsonValidation.js
export const validateSponsorsJSON = (data) => {
  // Validación schema
  // Manejo de errores
  // Sanitización de datos
}
```

---

## 🎯 Features Implementadas

### 1. **Navegación Híbrida**
- Rutas: `/`, `/calendario`, `/contacto`, `/bancanos`
- Scroll a secciones: `#team`, `#sponsors`, `#news`, `#donations`
- Navegación cross-page (ir a / y luego scroll a sección)

### 2. **WhatsApp Integration**
```javascript
// src/utils/whatsapp.js
export const openWhatsApp = (phone, message) => {
  const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`
  window.open(url, '_blank')
}
```

### 3. **Image Optimization**
- Componente SafeImage con lazy loading
- Soporte WebP con fallback JPG/PNG
- Intersection Observer API
- Script de conversión automática (sharp)

### 4. **Google AdSense Integration**
```javascript
// src/config/adsense.js
export const ADSENSE_CONFIG = {
  publisherId: 'ca-pub-XXXXXXXX',
  testMode: false,
}
```

### 5. **Google Analytics**
```javascript
// src/utils/analytics.js
export const trackEvent = (category, action, label) => {
  if (window.gtag) {
    window.gtag('event', action, {
      event_category: category,
      event_label: label,
    })
  }
}
```

### 6. **Instagram Integration (Embeds)**
```javascript
// src/services/instagram/InstagramEmbed.js
// Embeds de posts de Instagram con SDK
```

### 7. **Responsive Images**
```javascript
// LazyImage component con Intersection Observer
const [isLoaded, setIsLoaded] = useState(false)
const imgRef = useRef(null)

useEffect(() => {
  const observer = new IntersectionObserver(...)
  if (imgRef.current) observer.observe(imgRef.current)
}, [])
```

### 8. **Error Boundaries**
```javascript
// src/components/common/ErrorBoundary.js
class ErrorBoundary extends React.Component {
  componentDidCatch(error, errorInfo) {
    console.error('Error:', error, errorInfo)
  }
  render() {
    return this.state.hasError ? <Fallback /> : this.props.children
  }
}
```

### 9. **Accessibility (WCAG AA)**
- ARIA labels
- Semantic HTML
- Keyboard navigation
- Skip links
- Alt text en imágenes
- Contrast ratio > 4.5:1

### 10. **Performance Optimizations**
- Lazy loading de páginas
- React.memo en componentes
- useCallback para handlers
- useMemo para cálculos costosos
- Code splitting
- Image optimization (WebP)

---

## 🚀 Deployment

### Hosting Recomendado
1. **Vercel** (Recomendado)
   - Deploy automático desde GitHub
   - SSL gratis
   - CDN global
   - Preview deployments

2. **Netlify**
   - Similar a Vercel
   - Forms integrados
   - Functions serverless

3. **GitHub Pages**
   - Gratis para repos públicos
   - Deploy con GitHub Actions

4. **Hostinger** (Usado actualmente)
   - Hosting tradicional
   - cPanel
   - Deploy manual

### Build Process
```bash
npm run build
# Genera carpeta build/ con archivos optimizados
# Minificación CSS/JS
# Tree shaking
# Image optimization
# Bundle size: ~87 kB (gzipped)
```

---

## 🔐 Security & SEO

### SEO
- Meta tags dinámicas
- sitemap.xml automático
- robots.txt
- Schema.org JSON-LD
- Open Graph tags
- Twitter Cards

### Security Headers
```javascript
// public/.htaccess (si usas Apache)
Header set X-Frame-Options "SAMEORIGIN"
Header set X-Content-Type-Options "nosniff"
Header set X-XSS-Protection "1; mode=block"
```

---

## 📈 Testing

### Test Suite
- **51 tests** implementados
- **4 test suites**
- Cobertura: ~95%

### Tipos de Tests
```javascript
// Unit tests (utils, hooks)
describe('validateEmail', () => {
  it('should validate email correctly', () => {
    expect(validateEmail('test@test.com')).toBe(true)
  })
})

// Integration tests (Context API)
describe('AppContext', () => {
  it('should update menu state', () => {
    // Test context provider
  })
})

// Component tests
describe('Button', () => {
  it('should render with correct props', () => {
    render(<Button variant="primary">Click</Button>)
    // Assertions...
  })
})
```

---

## 🎨 Design System

### Colors
```css
/* Palette cordobesa */
--verde-oscuro: #2D5A3D;    /* Primary dark */
--verde-claro: #4A8C63;     /* Primary */
--verde-medio: #3A7450;     /* Primary medium */
--verde-neon: #39FF14;      /* Accent neon */
--dorado: #C5A23C;          /* Gold accent */

/* Neutrals */
--fondo-oscuro: #1a1a1a;
--fondo-claro: #f5f5f5;
--white: #ffffff;
--texto-principal: #333333;
--texto-secundario: #666666;
```

### Typography
```css
/* Font stack */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI',
             Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;

/* Scale */
--font-xs: 0.75rem;   /* 12px */
--font-sm: 0.875rem;  /* 14px */
--font-md: 1rem;      /* 16px */
--font-lg: 1.25rem;   /* 20px */
--font-xl: 1.5rem;    /* 24px */
--font-xxl: 2rem;     /* 32px */
```

### Spacing System (8px base)
```css
--spacing-xs: 4px;    /* 0.5 × base */
--spacing-sm: 8px;    /* 1 × base */
--spacing-md: 16px;   /* 2 × base */
--spacing-lg: 24px;   /* 3 × base */
--spacing-xl: 32px;   /* 4 × base */
--spacing-xxl: 48px;  /* 6 × base */
```

---

## 📝 Best Practices Implementadas

### 1. **Clean Code**
- Nombres descriptivos
- Funciones pequeñas (< 50 líneas)
- Single Responsibility Principle
- DRY (Don't Repeat Yourself)
- Comentarios solo cuando es necesario

### 2. **React Best Practices**
- Functional components
- Custom hooks para lógica reutilizable
- Props destructuring
- PropTypes para validación
- Key props en listas
- Evitar inline functions en JSX

### 3. **Performance**
- React.memo para componentes puros
- useCallback para handlers
- useMemo para cálculos costosos
- Lazy loading
- Code splitting
- Image optimization

### 4. **Accessibility**
- Semantic HTML
- ARIA labels
- Keyboard navigation
- Focus management
- Alt text
- Color contrast

### 5. **Git Workflow**
- Commits descriptivos
- Conventional Commits format
- Feature branches
- Pre-commit hooks
- Co-authoring with Claude

---

## 🔄 Para Replicar en Nuevo Proyecto

### 1. **Inicializar Proyecto**
```bash
# Create React App
npx create-react-app my-new-project
cd my-new-project

# Instalar dependencias
npm install react-router-dom prop-types

# Dev dependencies
npm install -D prettier eslint-config-prettier \
  eslint-plugin-jsx-a11y eslint-plugin-react-hooks \
  husky lint-staged sharp
```

### 2. **Configurar Herramientas**
```bash
# Inicializar Husky
npx husky init

# Crear pre-commit hook
npx husky add .husky/pre-commit "npx lint-staged"
```

### 3. **Copiar Archivos de Configuración**
- `.prettierrc` - Prettier config
- `.eslintrc.json` - ESLint config
- `package.json` scripts y lint-staged
- `.gitignore`

### 4. **Copiar Estructura Base**
```bash
# Crear estructura de carpetas
mkdir -p src/{components/{common,layout,features},pages,hooks,context,utils,config,data,services,types}
```

### 5. **Copiar Archivos Reutilizables**
- `src/components/common/` - Todos los componentes comunes
- `src/hooks/` - Todos los custom hooks
- `src/utils/` - Utilidades (validation, whatsapp, etc.)
- `src/config/` - Archivos de configuración
- `src/context/AppContext.js` - Context API base
- `src/App.css` - Variables CSS y estilos globales

### 6. **Adaptar al Nuevo Proyecto**
- Cambiar palette de colores en `App.css`
- Modificar constantes en `config/constants.js`
- Actualizar meta tags en `public/index.html`
- Crear nuevos componentes basados en los existentes
- Adaptar estructura de datos JSON

---

## 📊 Métricas del Proyecto

### Bundle Size
- **Total (gzipped)**: ~87 kB
- **JavaScript**: ~60 kB
- **CSS**: ~15 kB
- **Images**: Optimizadas con WebP

### Performance (Lighthouse)
- Performance: 95+
- Accessibility: 100
- Best Practices: 95+
- SEO: 100

### Code Quality
- **Tests**: 51/51 passing
- **Coverage**: ~95%
- **ESLint**: 0 errors
- **Prettier**: Formateado consistente

---

## 🎯 Tecnologías Clave Para Replicar

### Must Have:
1. ✅ **React 19** - Framework principal
2. ✅ **React Router 7** - Navegación
3. ✅ **PropTypes** - Validación
4. ✅ **CSS Custom Properties** - Variables CSS
5. ✅ **Custom Hooks** - Lógica reutilizable
6. ✅ **Context API** - Estado global
7. ✅ **Prettier + ESLint** - Code quality
8. ✅ **Husky + Lint-staged** - Git hooks
9. ✅ **JSON files** - Data storage

### Nice to Have:
- Sharp - Image optimization
- React Testing Library - Testing
- Google Analytics - Analytics
- Google AdSense - Monetización
- Instagram Embed SDK - Social media

---

## 📚 Recursos y Documentación

### Documentación del Proyecto
- `README.md` - Overview y comandos
- `CLAUDE.md` - Instrucciones para Claude Code
- `TECH_STACK.md` - Este archivo
- `REFACTORING_SUMMARY.md` - Decisiones arquitectónicas
- `ANALYTICS_SETUP.md` - Setup de analytics

### Links Útiles
- [React Docs](https://react.dev/)
- [React Router](https://reactrouter.com/)
- [ESLint](https://eslint.org/)
- [Prettier](https://prettier.io/)
- [Testing Library](https://testing-library.com/)

---

## 💡 Lecciones Aprendidas

### Lo que funcionó bien:
✅ Arquitectura modular con carpetas bien definidas
✅ Custom hooks para lógica reutilizable
✅ JSON files para datos (no requiere backend)
✅ Sistema de diseño con CSS variables
✅ Pre-commit hooks para code quality
✅ Image optimization con WebP
✅ Context API en lugar de Redux (más simple)
✅ Testing desde el principio

### Lo que mejoraríamos:
❌ TypeScript hubiera ayudado con type safety
❌ Storybook para documentar componentes
❌ E2E tests con Cypress/Playwright
❌ CI/CD pipeline más robusto
❌ Backend real para contenido dinámico

---

**Versión**: 1.0.0
**Última actualización**: Octubre 2025
**Mantenido por**: Tercer Tiempo FC Team + Claude Code
