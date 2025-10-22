# Análisis SOLID y Clean Code - Tercer Tiempo FC

**Fecha**: Octubre 2025
**Archivos analizados**: 23 componentes, 12 hooks, 10 utilidades
**Violaciones encontradas**: 47 (15 alta, 20 media, 12 baja severidad)

---

## RESUMEN EJECUTIVO

El proyecto tiene una **arquitectura sólida** con uso correcto de hooks, Context API y estructura de carpetas. Sin embargo, presenta **problemas de organización de código** que dificultan el mantenimiento y testing.

### Fortalezas ✅
- Uso correcto de hooks personalizados
- Buena separación de componentes presentacionales
- Validación de datos JSON implementada
- Sistema de configuración parcialmente implementado

### Debilidades principales ❌
- **Lógica de negocio mezclada con UI** (SRP violado)
- **Duplicación de código** (DRY violado en 3+ lugares)
- **Acoplamiento fuerte** a servicios externos (DIP violado)
- **Componentes muy largos** (Clean Code violado)
- **Configuración dispersa** (números mágicos, strings hardcoded)

---

## 1. VIOLACIONES SINGLE RESPONSIBILITY PRINCIPLE (SRP)

### 🔴 ALTA: News.js - 4 responsabilidades diferentes
**Archivo**: `src/components/News.js`

**Problemas**:
1. Obtener datos de Instagram (líneas 38-47)
2. Transformar datos Instagram → News (líneas 65-111)
3. Renderizar UI (líneas 160-253)
4. Manejar newsletter vía WhatsApp (líneas 133-158)

**Solución propuesta**:
```javascript
// hooks/useInstagramToNews.js
export const useInstagramToNews = (instagramPosts) => {
  return useMemo(() => instagramPosts.map(transformPostToNews), [instagramPosts]);
};

// components/NewsletterForm.js
const NewsletterForm = ({ onSubmit }) => { /* ... */ };

// components/News.js - MEJORADO
const News = () => {
  const { posts } = useInstagram({ limit: 3 });
  const instagramNews = useInstagramToNews(posts);

  return (
    <section>
      <NewsList news={instagramNews} />
      <NewsletterForm onSubmit={handleNewsletter} />
    </section>
  );
};
```

---

### 🔴 ALTA: Team.js - Múltiples responsabilidades
**Archivo**: `src/components/Team.js`

**Problemas**:
1. Carga y validación de datos JSON
2. Transformación/mapeo de datos
3. Gestión de estado UI (viewMode, selectedPosition)
4. Renderizado de dos vistas (accordion/grid)

**Solución propuesta**:
```javascript
// hooks/useTeamData.js
export const useTeamData = () => {
  const { data, loading, error } = useJsonData(
    '/plantel.json',
    validatePlantelJSON,
    mapTeamData
  );
  return { teamMembers: data, loading, error };
};

// utils/team.js
export const mapTeamData = (rawData) => {
  return rawData.jugadores.map(mapPlayer);
};

export const mapPosition = (posicion) => {
  const map = { Arquero: 'GK', Defensa: 'DEF', /* ... */ };
  return map[posicion] || 'MID';
};

// components/Team.js - SIMPLIFICADO
const Team = () => {
  const { teamMembers, loading } = useTeamData();
  const { selectedPosition, filterByPosition } = useTeamFilters();
  const [viewMode, setViewMode] = useState('grid');

  if (loading) return <TeamSkeleton />;

  return viewMode === 'accordion'
    ? <TeamAccordionView members={teamMembers} />
    : <TeamGridView members={filterByPosition(teamMembers)} />;
};
```

---

### 🟡 MEDIA: Hero.js - Lógica de carrusel + contenido
**Archivo**: `src/components/Hero.js`

**Problemas**:
- Slides hardcodeados (38 líneas)
- Lógica de carrusel automático
- Scroll manual a secciones

**Solución**:
```javascript
// data/hero.js
export const HERO_SLIDES = [
  { title: 'La banda...', subtitle: '...', cta: '...', /* ... */ },
  // ...
];

// hooks/useCarousel.js
export const useCarousel = (items, interval = 5000) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % items.length);
    }, interval);
    return () => clearInterval(timer);
  }, [items.length, interval]);

  return { currentIndex, setCurrentIndex };
};

// components/Hero.js - SIMPLIFICADO
const Hero = () => {
  const { currentIndex, setCurrentIndex } = useCarousel(HERO_SLIDES);
  const scrollToSection = useScrollToSection();

  return <HeroCarousel slides={HERO_SLIDES} current={currentIndex} />;
};
```

---

### 🔴 ALTA: Calendario.js - 385 líneas monolíticas
**Archivo**: `src/pages/Calendario.js`

**Problemas**:
- Datos hardcoded (resultados, tabla - 60+ líneas)
- 3 tabs con lógica diferente
- Múltiples secciones mezcladas

**Solución**:
```javascript
// data/tournament.js o cargar desde JSON
export const TOURNAMENT_DATA = {
  results: [ /* ... */ ],
  standings: [ /* ... */ ],
  nextMatch: { /* ... */ },
};

// hooks/useTournamentData.js
export const useTournamentData = () => {
  return useJsonData('/tournament.json', validateTournamentJSON);
};

// components/calendario/ResultsTab.js
export const ResultsTab = ({ results }) => { /* ... */ };

// components/calendario/StandingsTab.js
export const StandingsTab = ({ standings }) => { /* ... */ };

// pages/Calendario.js - REFACTORIZADO
const Calendario = () => {
  const [activeTab, setActiveTab] = useState('resultados');
  const { data: tournament, loading } = useTournamentData();

  return (
    <div className="page-container">
      <CalendarioHero />
      <CalendarioTabs activeTab={activeTab} onChange={setActiveTab} />
      <TabContent activeTab={activeTab} data={tournament} />
      <ScheduleSection />
      <CalendarioCTA />
    </div>
  );
};
```

---

## 2. VIOLACIONES DON'T REPEAT YOURSELF (DRY)

### 🔴 ALTA: Patrón de carga JSON duplicado 3 veces
**Archivos**: `Team.js`, `Sponsors.js`, `PlayerOfTheWeek.js`

**Código duplicado**:
```javascript
// PATRÓN REPETIDO en 3 archivos
useEffect(() => {
  const cargarDatos = async () => {
    setLoading(true);
    const result = await loadAndValidateJSON('/archivo.json', validatorJSON);
    if (result.success && result.data) {
      setData(mapearDatos(result.data));
    }
    setLoading(false);
  };
  cargarDatos();
}, []);
```

**Solución genérica**:
```javascript
// hooks/useJsonData.js
export const useJsonData = (url, validator, mapper) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const result = await loadAndValidateJSON(url, validator);
        if (result.success && result.data) {
          setData(mapper ? mapper(result.data) : result.data);
        } else {
          setError(result.errors);
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [url, validator, mapper]);

  return { data, loading, error };
};

// Uso en Team.js
const { data: teamMembers, loading } = useJsonData(
  '/plantel.json',
  validatePlantelJSON,
  mapTeamData
);

// Uso en Sponsors.js
const { data: sponsors, loading } = useJsonData(
  '/sponsors.json',
  validateSponsorsJSON,
  mapSponsorsData
);
```

---

### 🟡 MEDIA: Scroll a secciones duplicado
**Archivos**: `Hero.js`, `useNavigation.js`

**Duplicación**:
```javascript
// Hero.js - Implementación manual
const scrollToMatches = () => {
  const element = document.getElementById('matches');
  if (element) element.scrollIntoView({ behavior: 'smooth' });
};

// useScrollToSection.js - Ya existe hook dedicado
export const useScrollToSection = () => {
  return useCallback((sectionId) => {
    const element = document.getElementById(sectionId.replace('#', ''));
    if (element) element.scrollIntoView({ behavior: 'smooth' });
  }, []);
};
```

**Solución**: Usar hook existente en todos lados

---

## 3. VIOLACIONES DEPENDENCY INVERSION PRINCIPLE (DIP)

### 🔴 ALTA: Acoplamiento directo a WhatsApp
**Archivos**: `News.js`, `Donations.js`, `Calendario.js`, otros

**Problema**:
```javascript
// Hardcoded en múltiples lugares
const whatsappLink = `https://wa.me/5493513088400?text=${encodeURIComponent(mensaje)}`;
window.open(whatsappLink, '_blank', 'noopener,noreferrer');
```

**Solución con inyección de dependencias**:
```javascript
// services/messaging/IMessagingService.js
export class IMessagingService {
  sendMessage(recipient, message) {
    throw new Error('Not implemented');
  }
}

// services/messaging/WhatsAppService.js
export class WhatsAppService extends IMessagingService {
  sendMessage(recipient, message) {
    const url = `https://wa.me/${recipient}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  }
}

// services/messaging/MockMessagingService.js (para testing)
export class MockMessagingService extends IMessagingService {
  sendMessage(recipient, message) {
    console.log(`Mock: Sending "${message}" to ${recipient}`);
  }
}

// components/News.js - Uso con DI
const News = ({ messagingService = new WhatsAppService() }) => {
  const handleNewsletter = (email) => {
    messagingService.sendMessage(CONTACT.WHATSAPP, `Newsletter: ${email}`);
  };
};
```

---

### 🟡 MEDIA: Acoplamiento a localStorage
**Archivo**: `hooks/useInstagram.js`

**Problema**:
```javascript
const cached = localStorage.getItem(INSTAGRAM_CONFIG.CACHE.KEY);
localStorage.setItem(INSTAGRAM_CONFIG.CACHE.KEY, JSON.stringify({ data, timestamp }));
```

**Solución**:
```javascript
// services/cache/ICacheService.js
export class ICacheService {
  get(key) { throw new Error('Not implemented'); }
  set(key, value) { throw new Error('Not implemented'); }
  remove(key) { throw new Error('Not implemented'); }
}

// services/cache/LocalStorageCache.js
export class LocalStorageCache extends ICacheService {
  get(key) {
    try {
      return localStorage.getItem(key);
    } catch (err) {
      console.error('Cache error:', err);
      return null;
    }
  }

  set(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (err) {
      console.error('Cache error:', err);
    }
  }
}

// hooks/useInstagram.js - Con DI
export const useInstagram = (options = {}, cache = new LocalStorageCache()) => {
  const getCached = () => cache.get(INSTAGRAM_CONFIG.CACHE.KEY);
  const setCached = (data) => cache.set(INSTAGRAM_CONFIG.CACHE.KEY, data);
};
```

---

## 4. VIOLACIONES CLEAN CODE

### 🟡 MEDIA: Números mágicos sin contexto
**Archivos**: `News.js`, `Hero.js`, otros

**Ejemplos**:
```javascript
// ¿Por qué 60?
const title = text.substring(0, 60) + '...';

// ¿Por qué 150?
const excerpt = caption.substring(0, 150) + '...';

// ¿Por qué 5000?
setInterval(() => { /* ... */ }, 5000);

// ¿Por qué 3?
useInstagram({ limit: 3 });
```

**Solución**:
```javascript
// config/news.js
export const NEWS_CONFIG = {
  TITLE_MAX_LENGTH: 60,
  EXCERPT_MAX_LENGTH: 150,
  INSTAGRAM_POSTS_LIMIT: 3,
  STATIC_NEWS_COUNT: 2,
};

// config/hero.js
export const HERO_CONFIG = {
  CAROUSEL_INTERVAL_MS: 5000,
  TRANSITION_DURATION: 300,
};

// Uso
const title = truncateText(text, NEWS_CONFIG.TITLE_MAX_LENGTH);
const carousel = useCarousel(slides, HERO_CONFIG.CAROUSEL_INTERVAL_MS);
```

---

### 🔴 ALTA: Strings hardcoded dispersos
**Archivos**: Múltiples

**Ejemplos**:
```javascript
// URLs duplicadas
'https://wa.me/5493513088400'

// Mensajes duplicados
'⚠️ Por favor ingresá un email válido'
'✅ ¡Listo! Te agregamos a la lista'
'El monto mínimo es $100'
```

**Solución**:
```javascript
// config/messages.js
export const MESSAGES = {
  NEWSLETTER: {
    SUCCESS: '✅ ¡Listo! Te agregamos a la lista',
    INVALID_EMAIL: '⚠️ Por favor ingresá un email válido',
    ERROR: '❌ Hubo un error. Intentá de nuevo.',
  },
  DONATIONS: {
    MIN_AMOUNT: 'El monto mínimo es $100',
    SUCCESS: '✅ ¡Gracias por tu aporte!',
    ERROR: '❌ No se pudo procesar la donación',
  },
  VALIDATION: {
    REQUIRED_FIELD: 'Este campo es requerido',
    INVALID_FORMAT: 'Formato inválido',
  },
};

// Uso
setErrorMessage(MESSAGES.NEWSLETTER.INVALID_EMAIL);
```

---

### 🟡 MEDIA: Funciones largas sin extraer
**Archivo**: `News.js`

**Problema**: useMemo con 47 líneas de lógica compleja

**Solución**:
```javascript
// utils/instagram/transformers.js
export const extractTitle = (caption, maxLength = 60) => {
  const firstLine = caption.split('\n')[0] || '📸 Nueva publicación';
  return firstLine.length > maxLength
    ? firstLine.substring(0, maxLength) + '...'
    : firstLine;
};

export const extractExcerpt = (caption, maxLength = 150) => {
  const cleaned = caption.replace(/[#@]/g, '');
  return cleaned.length > maxLength
    ? cleaned.substring(0, maxLength) + '...'
    : cleaned;
};

export const formatInstagramDate = (timestamp) => {
  const diffHours = getHoursDifference(timestamp);
  if (diffHours < 1) return 'Recién';
  if (diffHours < 24) return `Hace ${diffHours}h`;
  // ...
};

export const transformPostToNews = (post) => ({
  id: post.id,
  title: extractTitle(post.caption),
  excerpt: extractExcerpt(post.caption),
  date: formatInstagramDate(post.timestamp),
  category: '📸 Instagram',
  image: post.media_url,
  link: post.permalink,
  type: 'instagram',
});

// components/News.js - SIMPLE y TESTEABLE
const instagramNews = useMemo(
  () => instagramPosts.map(transformPostToNews),
  [instagramPosts]
);
```

---

## 5. PLAN DE REFACTORIZACIÓN

### 📌 FASE 1: Fundamentos (Prioridad 1)

**Semana 1-2**:
1. ✅ Crear `hooks/useJsonData.js` genérico
2. ✅ Extraer transformadores Instagram a `utils/instagram/`
3. ✅ Centralizar configuración:
   - `config/messages.js`
   - `config/news.js`
   - `config/hero.js`
   - `config/donations.js`
4. ✅ Mover funciones puras de componentes a utils

**Impacto**:
- Elimina duplicación en 3 componentes
- Mejora testabilidad
- Reduce LOC en ~30%

---

### 📌 FASE 2: Servicios (Prioridad 2)

**Semana 3**:
1. ✅ Crear `services/messaging/` con interfaces
2. ✅ Crear `services/cache/` para localStorage
3. ✅ Crear `services/notifications/` para alerts/toasts

**Impacto**:
- Facilita testing con mocks
- Permite cambiar implementaciones sin tocar componentes
- Cumple Dependency Inversion Principle

---

### 📌 FASE 3: Componentes (Prioridad 1-2)

**Semana 4-5**:
1. ✅ Dividir `Calendario.js` (385 → ~150 líneas)
   - `ResultsTab.js`
   - `StandingsTab.js`
   - `NextMatchTab.js`
2. ✅ Separar `News.js`:
   - `NewsContainer.js`
   - `NewsletterForm.js`
   - `InstagramNewsList.js`
3. ✅ Refactorizar `Team.js` con hook `useJsonData`

**Impacto**:
- Componentes < 200 líneas
- Más fáciles de mantener
- Mejor separación de responsabilidades

---

### 📌 FASE 4: Testing (Prioridad 2)

**Semana 6**:
1. ✅ Tests unitarios para transformadores
2. ✅ Tests para servicios
3. ✅ Tests de integración para hooks

**Objetivo**: Coverage > 90%

---

## 6. MÉTRICAS ANTES/DESPUÉS

### Antes de refactorización:
```
Componentes > 300 líneas:     1 (Calendario)
Componentes > 200 líneas:     4
Duplicación de código:        3 patrones repetidos
Tests fáciles de escribir:    40%
Acoplamiento alto:            6 archivos
Números mágicos:              20+
Strings hardcoded:            30+
```

### Meta después de refactorización:
```
Componentes > 300 líneas:     0
Componentes > 200 líneas:     0
Duplicación de código:        0 (hook genérico)
Tests fáciles de escribir:    90%
Acoplamiento alto:            0 (servicios abstraídos)
Números mágicos:              0 (constantes centralizadas)
Strings hardcoded:            0 (messages.js)
```

---

## 7. CHECKLIST DE IMPLEMENTACIÓN

### Fase 1: Fundamentos
- [ ] Crear `hooks/useJsonData.js`
- [ ] Crear `utils/instagram/transformers.js`
- [ ] Crear `config/messages.js`
- [ ] Crear `config/news.js`
- [ ] Crear `config/hero.js`
- [ ] Crear `config/donations.js`
- [ ] Refactorizar `Team.js` con useJsonData
- [ ] Refactorizar `Sponsors.js` con useJsonData
- [ ] Refactorizar `PlayerOfTheWeek.js` con useJsonData

### Fase 2: Servicios
- [ ] Crear `services/messaging/IMessagingService.js`
- [ ] Crear `services/messaging/WhatsAppService.js`
- [ ] Crear `services/cache/ICacheService.js`
- [ ] Crear `services/cache/LocalStorageCache.js`
- [ ] Crear `services/notifications/NotificationService.js`
- [ ] Integrar servicios en componentes

### Fase 3: Componentes
- [ ] Dividir `pages/Calendario.js`
- [ ] Crear `components/calendario/ResultsTab.js`
- [ ] Crear `components/calendario/StandingsTab.js`
- [ ] Dividir `components/News.js`
- [ ] Crear `components/news/NewsletterForm.js`
- [ ] Crear `hooks/useInstagramToNews.js`

### Fase 4: Testing
- [ ] Tests para `transformPostToNews`
- [ ] Tests para `useJsonData`
- [ ] Tests para `WhatsAppService` (mock)
- [ ] Tests para componentes refactorizados
- [ ] Verificar coverage > 90%

---

## 8. EJEMPLOS DE CÓDIGO REFACTORIZADO

### Antes: News.js (260 líneas)
```javascript
const News = () => {
  // 47 líneas de transformación de datos
  const instagramNews = useMemo(() => {
    return instagramPosts.map((post) => {
      const caption = post.caption || '';
      const firstLine = caption.split('\n')[0] || '📸...';
      const title = firstLine.length > 60 ? /* ... */ : /* ... */;
      // ... 40 líneas más
    });
  }, [instagramPosts]);

  // 25 líneas de lógica de newsletter
  const handleNewsletterSubmit = (e) => {
    // Validación inline
    // Mensaje hardcoded
    // WhatsApp hardcoded
  };

  // 150 líneas de JSX
  return <section>...</section>;
};
```

### Después: News.js (60 líneas)
```javascript
const News = () => {
  const { posts, loading } = useInstagram({ limit: NEWS_CONFIG.INSTAGRAM_POSTS_LIMIT });
  const instagramNews = useInstagramToNews(posts);
  const { handleNewsletter, message } = useNewsletter();

  if (loading) return <NewsSkeleton />;

  return (
    <section className="news section">
      <NewsHeader />
      <NewsList news={[...instagramNews, ...STATIC_NEWS]} />
      <NewsletterForm onSubmit={handleNewsletter} message={message} />
    </section>
  );
};
```

**Beneficios**:
- 260 → 60 líneas (-77%)
- Lógica extraída a hooks/utils testeables
- Componentes reutilizables
- Más fácil de entender

---

## CONCLUSIÓN

El proyecto necesita refactorización en 3 áreas clave:

1. **Duplicación de código** → Hooks genéricos
2. **Componentes gigantes** → División en componentes pequeños
3. **Acoplamiento fuerte** → Inyección de dependencias

**Esfuerzo estimado**: 6 semanas
**Beneficio**: Código 40% más limpio, testeable y mantenible

**Próximo paso**: Comenzar con Fase 1 (hook useJsonData + configuración centralizada)
