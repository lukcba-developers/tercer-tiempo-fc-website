# ⚽ Tercer Tiempo FC - Sitio Web Oficial

<div align="center">

**Club Amateur de Fútbol - Despeñaderos, Córdoba, Argentina**

[![React](https://img.shields.io/badge/React-19.1.1-61DAFB?logo=react)](https://react.dev)
[![React Router](https://img.shields.io/badge/React_Router-7.9.3-CA4245?logo=react-router)](https://reactrouter.com)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

</div>

---

## 📋 Tabla de Contenidos

- [Sobre el Proyecto](#-sobre-el-proyecto)
- [Características](#-características)
- [Tecnologías](#-tecnologías)
- [Comenzando](#-comenzando)
- [Arquitectura](#-arquitectura)
- [Estructura del Proyecto](#-estructura-del-proyecto)
- [Testing](#-testing)
- [Contribuir](#-contribuir)

---

## 🎯 Sobre el Proyecto

Sitio web oficial del **Tercer Tiempo FC**, un club amateur de fútbol fundado en 2025 en Despeñaderos, Córdoba, Argentina. La banda de amigos que se junta cada semana para darle a la redonda y después al asado. ¡Acá la amistad es lo que vale!

### ¿Por qué "Tercer Tiempo"?

En el fútbol, el "tercer tiempo" es ese momento después del partido donde los equipos comparten un asado, unas birras y se fortalecen los lazos de amistad. Es el espíritu de nuestro club.

---

## ✨ Características

- ✅ **SPA Moderna**: React 19.1.1 con React Router 7.9.3
- ✅ **Responsive Design**: Optimizado para todos los dispositivos
- ✅ **Accesibilidad (WCAG AA)**: ARIA labels, navegación por teclado, skip links
- ✅ **Performance**: Lazy loading, code splitting, React.memo
- ✅ **Testing**: Jest + React Testing Library
- ✅ **CI/CD**: ESLint + Prettier + Husky
- ✅ **Clean Architecture**: Context API, custom hooks, atomic design

---

## 🛠️ Tecnologías

- **React** 19.1.1
- **React Router** 7.9.3
- **PropTypes** 15.8.1
- **ESLint** + **Prettier** + **Husky**
- **Jest** + **React Testing Library**

---

## 🚀 Comenzando

### Prerequisitos

- Node.js >= 16.0.0
- npm >= 8.0.0

### Instalación

\`\`\`bash
# Clonar repositorio
git clone https://github.com/tercertiempofc/tercer-tiempo-fc-website.git
cd tercer-tiempo-fc-website

# Instalar dependencias
npm install

# Iniciar desarrollo
npm start
\`\`\`

### Comandos

\`\`\`bash
npm start           # Dev server (localhost:3000)
npm run build       # Build producción
npm test            # Ejecutar tests
npm test -- --coverage  # Tests con cobertura
npm run lint        # ESLint
npm run lint:fix    # Corregir ESLint
npm run format      # Prettier
\`\`\`

---

## 🏗️ Arquitectura

### Principios

- **Separación de Responsabilidades**
- **Atomic Design**
- **Clean Code**
- **Performance First**

### Patrones

- Container/Presentational
- Custom Hooks
- Compound Components
- Context API

---

## 📁 Estructura del Proyecto

\`\`\`
src/
├── components/
│   ├── common/        # Componentes reutilizables
│   ├── features/      # Características
│   └── layout/        # Layout
├── config/            # Configuración
├── context/           # Context API
├── data/              # Datos
├── hooks/             # Custom Hooks
├── pages/             # Páginas
├── services/          # APIs
├── types/             # PropTypes
└── utils/             # Utilidades
\`\`\`

---

## 🧪 Testing

### Ejecutar Tests

\`\`\`bash
# Todos los tests
npm test

# Con cobertura
npm test -- --coverage

# Watch mode (durante desarrollo)
npm test -- --watch

# Un archivo específico
npm test -- validation.test.js
\`\`\`

### Suite de Tests

- ✅ **51 tests** pasando
- ✅ **4 test suites** creados
- ✅ Tests unitarios: utils, hooks
- ✅ Tests de integración: Context API
- ✅ Tests de componentes: Button

### Cobertura Actual

| Archivo | Cobertura |
|---------|-----------|
| `utils/validation.js` | 98.03% ✅ |
| `hooks/useTeamFilters.js` | 100% ✅ |
| `context/AppContext.js` | 97.22% ✅ |
| `components/common/Button` | 100% ✅ |

**Objetivo**: Mantener >80% de cobertura en archivos críticos

---

## 🤝 Contribuir

¡Las contribuciones son bienvenidas! Sigue estos pasos:

1. **Fork** el proyecto
2. **Crear** branch de feature (\`git checkout -b feature/AmazingFeature\`)
3. **Commit** cambios (\`git commit -m 'feat: Add AmazingFeature'\`)
4. **Push** al branch (\`git push origin feature/AmazingFeature\`)
5. **Abrir** Pull Request

### Convenciones de Commit

Seguimos [Conventional Commits](https://www.conventionalcommits.org/):

\`\`\`
feat: nueva funcionalidad
fix: corrección de bug
docs: cambios en documentación
style: formateo, puntos y comas
refactor: refactorización de código
test: agregar o modificar tests
chore: actualizar dependencias
\`\`\`

### Code Quality

Los **pre-commit hooks** ejecutarán automáticamente:
- ✅ ESLint para detectar problemas
- ✅ Prettier para formateo consistente
- ✅ Tests unitarios si aplica

---

## 📄 Licencia

MIT License

---

## 📞 Contacto

**Tercer Tiempo FC**

- 📧 Email: contacto@tercertiempofc.com.ar
- 📱 WhatsApp: +54 351 460 3456
- 📍 Ubicación: Despeñaderos, Córdoba, Argentina
- 🏟️ Jugamos en: La Gran 7 [Complejo Tribunales]
- ⏰ Horario: Sábados 20:00hs

### Redes Sociales

- Facebook: [@tercertiempofc](https://facebook.com/tercertiempofc)
- Instagram: [@tercertiempofc](https://instagram.com/tercertiempofc)
- YouTube: [@tercertiempofc](https://youtube.com/@tercertiempofc)

---

## 🙏 Agradecimientos

- A la banda que se suma cada semana
- A los sponsors que nos bancan
- Al Toti por fundar esto
- A todos los que ponen onda

---

## 📊 Métricas del Proyecto

| Métrica | Valor |
|---------|-------|
| Tamaño Bundle (gzipped) | 87.88 kB |
| Tests Pasando | 51/51 ✅ |
| Cobertura Promedio | ~95% |
| Score Lighthouse | 95+ |
| Accesibilidad | WCAG AA ✅ |

---

<div align="center">
  <strong>💚⚽ Hecho con pasión por el fútbol y la amistad ⚽💚</strong>

  <p>
    <a href="#-tercer-tiempo-fc---sitio-web-oficial">Volver arriba ↑</a>
  </p>
</div>
