# 🔗 Roadmap: Integración de Instagram con News Section

## 📋 Objetivo

Automatizar la actualización de la sección **"Las Últimas de la Banda"** del sitio web con las publicaciones de Instagram de Tercer Tiempo FC.

**Beneficios:**
- ✅ Contenido siempre actualizado sin intervención manual
- ✅ Mayor engagement entre redes sociales y sitio web
- ✅ Ahorro de tiempo en gestión de contenidos
- ✅ Consistencia entre plataformas

---

## 🎯 Scope del Proyecto

### ¿Qué vamos a hacer?
- Conectar cuenta de Instagram de Tercer Tiempo FC con el sitio web
- Obtener automáticamente las últimas publicaciones de Instagram
- Mostrarlas en la sección "News" del sitio web
- Actualización automática cada X minutos/horas
- Cache para optimizar rendimiento

### ¿Qué NO vamos a hacer (por ahora)?
- ❌ Comentarios en tiempo real
- ❌ Stories de Instagram
- ❌ Instagram Reels (puede agregarse después)
- ❌ Publicación automática desde el sitio a Instagram

---

## 🛠️ Opciones Técnicas

### Opción 1: Instagram Basic Display API ⭐ (Recomendada para empezar)

**Pros:**
- ✅ Más simple de implementar
- ✅ No requiere revisión de Facebook
- ✅ Suficiente para mostrar posts públicos
- ✅ Ideal para cuentas personales/pequeñas

**Contras:**
- ⚠️ Solo muestra posts del feed (no Stories, Reels)
- ⚠️ Tokens expiran cada 60 días (renovable)
- ⚠️ Limitado a cuentas personales

**Endpoints clave:**
```
GET https://graph.instagram.com/me/media
GET https://graph.instagram.com/{media-id}
```

### Opción 2: Instagram Graph API (Profesional)

**Pros:**
- ✅ Más features (Reels, Stories, Analytics)
- ✅ Tokens de larga duración (60 días renovables)
- ✅ Para Instagram Business/Creator accounts

**Contras:**
- ⚠️ Requiere Instagram Business Account
- ⚠️ Requiere Facebook Page conectada
- ⚠️ Proceso de revisión de Facebook
- ⚠️ Más complejo de configurar

### Opción 3: Servicio Third-Party (Alternativa)

**Ejemplos:** Juicer.io, SnapWidget, EmbedSocial

**Pros:**
- ✅ Implementación rápida (embed código)
- ✅ Sin manejo de APIs

**Contras:**
- ⚠️ Costo mensual ($5-20 USD/mes)
- ⚠️ Menos control sobre diseño
- ⚠️ Dependencia de servicio externo

---

## 📅 Roadmap de Implementación

### 🟢 FASE 1: Investigación y Setup (1-2 días)

**Tareas:**
- [ ] Verificar tipo de cuenta de Instagram (Personal/Business)
- [ ] Si es personal, decidir si convertir a Business
- [ ] Crear Meta Developer App (https://developers.facebook.com)
- [ ] Leer documentación oficial de Instagram API
- [ ] Decidir entre Basic Display API vs Graph API
- [ ] Documentar credenciales necesarias

**Entregables:**
- ✅ Documento de decisión técnica
- ✅ Meta App creada
- ✅ Credenciales registradas en archivo `.env.example`

**Tiempo estimado:** 4-6 horas

---

### 🟡 FASE 2: Backend - Configuración de API (2-3 días)

**Opción A: Instagram Basic Display API**

#### Tarea 2.1: Setup de autenticación
- [ ] Crear App en Meta Developers
- [ ] Configurar OAuth Redirect URLs
- [ ] Obtener App ID y App Secret
- [ ] Implementar flujo de autorización OAuth
- [ ] Guardar Access Token de forma segura

**Archivos a crear:**
```
src/services/instagram/
  ├── instagramAuth.js        # OAuth flow
  ├── instagramAPI.js         # API calls
  ├── instagramCache.js       # Cache layer
  └── instagramTypes.js       # TypeScript/PropTypes
```

#### Tarea 2.2: Implementar endpoints
```javascript
// src/services/instagram/instagramAPI.js

/**
 * Obtiene las últimas N publicaciones de Instagram
 * @param {number} limit - Número de posts (default: 6)
 * @returns {Promise<Array>} Posts de Instagram
 */
export async function getLatestPosts(limit = 6) {
  const accessToken = process.env.REACT_APP_INSTAGRAM_ACCESS_TOKEN;
  const fields = 'id,caption,media_type,media_url,permalink,timestamp,thumbnail_url';

  const url = `https://graph.instagram.com/me/media?fields=${fields}&access_token=${accessToken}&limit=${limit}`;

  const response = await fetch(url);
  const data = await response.json();

  return data.data;
}
```

#### Tarea 2.3: Implementar sistema de cache
```javascript
// src/services/instagram/instagramCache.js

const CACHE_DURATION = 30 * 60 * 1000; // 30 minutos

class InstagramCache {
  constructor() {
    this.cache = null;
    this.lastFetch = null;
  }

  shouldRefresh() {
    if (!this.cache || !this.lastFetch) return true;
    return Date.now() - this.lastFetch > CACHE_DURATION;
  }

  async getPosts(limit = 6) {
    if (this.shouldRefresh()) {
      this.cache = await getLatestPosts(limit);
      this.lastFetch = Date.now();
    }
    return this.cache;
  }
}

export const instagramCache = new InstagramCache();
```

**Entregables:**
- ✅ Servicio de Instagram API funcional
- ✅ Sistema de cache implementado
- ✅ Manejo de errores robusto
- ✅ Tests unitarios para el servicio

**Tiempo estimado:** 8-12 horas

---

### 🟢 FASE 3: Frontend - Componente de Instagram Feed (2-3 días)

#### Tarea 3.1: Crear componente InstagramFeed
```javascript
// src/components/InstagramFeed/InstagramFeed.js

import React, { useState, useEffect } from 'react';
import { instagramCache } from '../../services/instagram/instagramCache';
import InstagramPost from './InstagramPost';
import './InstagramFeed.css';

const InstagramFeed = ({ limit = 6 }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const instaPosts = await instagramCache.getPosts(limit);
        setPosts(instaPosts);
      } catch (err) {
        setError('No pudimos cargar las publicaciones de Instagram');
        console.error('Instagram API error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();

    // Refresh cada 30 minutos
    const interval = setInterval(fetchPosts, 30 * 60 * 1000);
    return () => clearInterval(interval);
  }, [limit]);

  if (loading) return <InstagramSkeleton />;
  if (error) return <InstagramError message={error} />;

  return (
    <div className="instagram-feed">
      <div className="instagram-feed-header">
        <h3>📸 Últimas de Instagram</h3>
        <a
          href="https://www.instagram.com/teamtercertiempo/"
          target="_blank"
          rel="noopener noreferrer"
          className="instagram-follow-btn"
        >
          Seguinos en Instagram →
        </a>
      </div>

      <div className="instagram-grid">
        {posts.map((post) => (
          <InstagramPost key={post.id} post={post} />
        ))}
      </div>
    </div>
  );
};

export default InstagramFeed;
```

#### Tarea 3.2: Crear componente InstagramPost
```javascript
// src/components/InstagramFeed/InstagramPost.js

import React from 'react';
import PropTypes from 'prop-types';
import { formatDistanceToNow } from 'date-fns';
import { es } from 'date-fns/locale';

const InstagramPost = ({ post }) => {
  const {
    id,
    media_type,
    media_url,
    thumbnail_url,
    caption,
    permalink,
    timestamp,
  } = post;

  const imageUrl = media_type === 'VIDEO' ? thumbnail_url : media_url;
  const truncatedCaption = caption?.substring(0, 100) || '';
  const timeAgo = formatDistanceToNow(new Date(timestamp), {
    locale: es,
    addSuffix: true
  });

  return (
    <a
      href={permalink}
      target="_blank"
      rel="noopener noreferrer"
      className="instagram-post"
    >
      <div className="instagram-post-image-wrapper">
        <img
          src={imageUrl}
          alt={truncatedCaption}
          className="instagram-post-image"
          loading="lazy"
        />
        {media_type === 'VIDEO' && (
          <div className="instagram-video-badge">
            <span>▶️</span>
          </div>
        )}
        <div className="instagram-post-overlay">
          <p className="instagram-post-caption">{truncatedCaption}...</p>
          <span className="instagram-post-time">{timeAgo}</span>
        </div>
      </div>
    </a>
  );
};

InstagramPost.propTypes = {
  post: PropTypes.shape({
    id: PropTypes.string.isRequired,
    media_type: PropTypes.string.isRequired,
    media_url: PropTypes.string.isRequired,
    thumbnail_url: PropTypes.string,
    caption: PropTypes.string,
    permalink: PropTypes.string.isRequired,
    timestamp: PropTypes.string.isRequired,
  }).isRequired,
};

export default InstagramPost;
```

#### Tarea 3.3: Diseñar estilos responsive
```css
/* src/components/InstagramFeed/InstagramFeed.css */

.instagram-feed {
  padding: var(--spacing-xl) 0;
}

.instagram-feed-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-lg);
}

.instagram-follow-btn {
  display: inline-flex;
  align-items: center;
  gap: var(--spacing-xs);
  padding: var(--spacing-sm) var(--spacing-md);
  background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
  color: white;
  border-radius: 8px;
  font-weight: 600;
  transition: transform 0.2s;
}

.instagram-follow-btn:hover {
  transform: translateY(-2px);
}

.instagram-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: var(--spacing-md);
}

.instagram-post {
  position: relative;
  aspect-ratio: 1;
  overflow: hidden;
  border-radius: 12px;
  cursor: pointer;
  transition: transform 0.3s;
}

.instagram-post:hover {
  transform: scale(1.03);
}

.instagram-post-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.instagram-post-overlay {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: var(--spacing-md);
  background: linear-gradient(to top, rgba(0,0,0,0.8), transparent);
  color: white;
  opacity: 0;
  transition: opacity 0.3s;
}

.instagram-post:hover .instagram-post-overlay {
  opacity: 1;
}

.instagram-video-badge {
  position: absolute;
  top: 10px;
  right: 10px;
  background: rgba(0,0,0,0.6);
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 20px;
}

@media (max-width: 768px) {
  .instagram-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--spacing-sm);
  }
}
```

**Entregables:**
- ✅ Componente InstagramFeed funcional
- ✅ Componente InstagramPost con PropTypes
- ✅ Estilos responsive
- ✅ Loading states y error handling
- ✅ Tests de componentes

**Tiempo estimado:** 10-14 horas

---

### 🟡 FASE 4: Integración con News Section (1 día)

#### Tarea 4.1: Modificar componente News.js

**Estrategia:** Mezclar posts de Instagram con news estáticas

```javascript
// src/components/News.js (modificado)

import React, { useState, useEffect } from 'react';
import { instagramCache } from '../services/instagram/instagramCache';
import InstagramFeed from './InstagramFeed/InstagramFeed';
import './News.css';

const News = () => {
  const [instagramPosts, setInstagramPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  // News estáticas (fallback o noticias importantes)
  const staticNews = [
    {
      id: 'static-1',
      title: "¡Ganamos 5-3 y se armó el asado épico!",
      excerpt: 'Le dimos una paliza a Los del Cerro...',
      date: 'Ayer',
      category: 'Los Picados',
      type: 'static',
    },
  ];

  useEffect(() => {
    const fetchInstagram = async () => {
      try {
        const posts = await instagramCache.getPosts(3);

        // Convertir posts de Instagram a formato de news
        const instagramNews = posts.map((post) => ({
          id: post.id,
          title: post.caption?.split('\n')[0] || 'Nueva publicación',
          excerpt: post.caption || '',
          date: new Date(post.timestamp).toLocaleDateString('es-AR'),
          category: 'Instagram',
          image: post.media_url,
          link: post.permalink,
          type: 'instagram',
        }));

        setInstagramPosts(instagramNews);
      } catch (error) {
        console.error('Error fetching Instagram:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchInstagram();
  }, []);

  // Combinar news estáticas con Instagram
  const allNews = [...instagramPosts, ...staticNews].slice(0, 6);

  return (
    <section id="news" className="news section">
      <div className="container">
        <h2 className="section-title">Las Últimas de la Banda</h2>
        <p className="section-subtitle">
          Todo lo que pinta en el barrio, en la cancha y en Instagram
        </p>

        {loading ? (
          <NewsSkeleton />
        ) : (
          <div className="news-grid">
            {allNews.map((article) => (
              <NewsCard key={article.id} article={article} />
            ))}
          </div>
        )}

        {/* Feed completo de Instagram más abajo */}
        <div className="instagram-section">
          <InstagramFeed limit={9} />
        </div>

        {/* Newsletter signup */}
        <NewsletterSignup />
      </div>
    </section>
  );
};
```

**Entregables:**
- ✅ News section integrada con Instagram
- ✅ Mix de contenido estático e Instagram
- ✅ UX mejorada con badges "Instagram"
- ✅ Fallback si Instagram falla

**Tiempo estimado:** 4-6 horas

---

### 🟢 FASE 5: Refresh Automático y Optimizaciones (1-2 días)

#### Tarea 5.1: Implementar refresh inteligente

**Opciones:**

**A. Client-side polling (Simple):**
```javascript
// useInstagramPosts.js - Custom Hook

export const useInstagramPosts = (limit = 6, refreshInterval = 30 * 60 * 1000) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const data = await instagramCache.getPosts(limit);
        setPosts(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
    const interval = setInterval(fetchPosts, refreshInterval);

    return () => clearInterval(interval);
  }, [limit, refreshInterval]);

  return { posts, loading, error, refetch: () => fetchPosts() };
};
```

**B. Server-side cron job (Recomendado para producción):**

Si migran a Next.js o Netlify/Vercel:

```javascript
// api/refresh-instagram.js (Serverless Function)

export default async function handler(req, res) {
  // Ejecutar cada 30 minutos vía cron
  const posts = await getLatestPosts(12);

  // Guardar en base de datos o archivo JSON
  await saveToDatabase(posts);

  res.status(200).json({ success: true, count: posts.length });
}
```

**Netlify cron config:**
```toml
# netlify.toml
[functions]
  directory = "functions"

[[plugins]]
  package = "@netlify/plugin-functions-install-core"

# Scheduled function
[[plugins]]
  package = "netlify-plugin-cron"

  [plugins.inputs.jobs.0]
    expression = "*/30 * * * *"  # Cada 30 minutos
    command = "npm run refresh-instagram"
```

#### Tarea 5.2: Optimizar imágenes de Instagram
```javascript
// src/utils/imageOptimization.js

export const getOptimizedInstagramImage = (url, width = 640) => {
  // Instagram CDN soporta resize vía query params
  return `${url}?width=${width}&quality=85`;
};

export const preloadInstagramImages = (posts) => {
  posts.forEach((post) => {
    const img = new Image();
    img.src = getOptimizedInstagramImage(post.media_url, 400);
  });
};
```

#### Tarea 5.3: Agregar Analytics
```javascript
// Track clicks en posts de Instagram
export const trackInstagramClick = (postId, permalink) => {
  if (window.gtag) {
    window.gtag('event', 'instagram_post_click', {
      event_category: 'engagement',
      event_label: postId,
      value: permalink,
    });
  }
};
```

**Entregables:**
- ✅ Sistema de refresh automático
- ✅ Optimización de imágenes
- ✅ Analytics integrado
- ✅ Documentación de configuración

**Tiempo estimado:** 6-10 horas

---

### 🔴 FASE 6: Token Refresh y Mantenimiento (1 día)

#### Problema: Access Tokens expiran cada 60 días

**Solución 1: Refresh manual (Simple)**

Crear endpoint para renovar token:

```javascript
// scripts/refresh-instagram-token.js

const axios = require('axios');
require('dotenv').config();

async function refreshToken() {
  const currentToken = process.env.REACT_APP_INSTAGRAM_ACCESS_TOKEN;

  const response = await axios.get(
    `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${currentToken}`
  );

  console.log('New token:', response.data.access_token);
  console.log('Expires in:', response.data.expires_in, 'seconds');

  // Actualizar .env manualmente
  return response.data.access_token;
}

refreshToken();
```

**Ejecutar cada 50 días:**
```bash
npm run refresh-instagram-token
```

**Solución 2: Refresh automático (Avanzado)**

Guardar token en base de datos con fecha de expiración:

```javascript
// services/instagram/tokenManager.js

class InstagramTokenManager {
  async getValidToken() {
    const tokenData = await db.getInstagramToken();

    // Si falta menos de 7 días para expirar, renovar
    if (this.shouldRefresh(tokenData.expiresAt)) {
      return await this.refreshToken(tokenData.token);
    }

    return tokenData.token;
  }

  shouldRefresh(expiresAt) {
    const daysUntilExpiry = (expiresAt - Date.now()) / (1000 * 60 * 60 * 24);
    return daysUntilExpiry < 7;
  }

  async refreshToken(currentToken) {
    const response = await fetch(
      `https://graph.instagram.com/refresh_access_token?grant_type=ig_refresh_token&access_token=${currentToken}`
    );

    const data = await response.json();

    // Guardar nuevo token en DB
    await db.updateInstagramToken({
      token: data.access_token,
      expiresAt: Date.now() + (data.expires_in * 1000),
    });

    return data.access_token;
  }
}
```

**Entregables:**
- ✅ Script de refresh de token
- ✅ Documentación de proceso
- ✅ Alertas para expiración de tokens
- ✅ Sistema de backup si token expira

**Tiempo estimado:** 4-6 horas

---

### 🟡 FASE 7: Testing y QA (1-2 días)

#### Tests a realizar:

**Tests Unitarios:**
- [ ] `instagramAPI.js` - Mocking de fetch
- [ ] `instagramCache.js` - Cache invalidation
- [ ] `InstagramFeed.js` - Rendering
- [ ] `InstagramPost.js` - PropTypes y rendering

**Tests de Integración:**
- [ ] Flujo completo: API → Cache → Component
- [ ] Manejo de errores (API down, token inválido)
- [ ] Refresh automático funciona

**Tests Manuales:**
- [ ] Responsive en móviles
- [ ] Performance (Lighthouse)
- [ ] Accesibilidad (alt texts, ARIA labels)
- [ ] Cross-browser (Chrome, Firefox, Safari)

**Ejemplo de test:**
```javascript
// InstagramFeed.test.js

import { render, screen, waitFor } from '@testing-library/react';
import InstagramFeed from './InstagramFeed';
import { instagramCache } from '../../services/instagram/instagramCache';

jest.mock('../../services/instagram/instagramCache');

describe('InstagramFeed', () => {
  it('renders posts from Instagram API', async () => {
    const mockPosts = [
      {
        id: '1',
        caption: 'Test post',
        media_url: 'https://example.com/image.jpg',
        permalink: 'https://instagram.com/p/123',
        timestamp: '2025-01-01T00:00:00Z',
        media_type: 'IMAGE',
      },
    ];

    instagramCache.getPosts.mockResolvedValue(mockPosts);

    render(<InstagramFeed limit={6} />);

    await waitFor(() => {
      expect(screen.getByText('Test post')).toBeInTheDocument();
    });
  });

  it('shows error message when API fails', async () => {
    instagramCache.getPosts.mockRejectedValue(new Error('API Error'));

    render(<InstagramFeed limit={6} />);

    await waitFor(() => {
      expect(screen.getByText(/No pudimos cargar/i)).toBeInTheDocument();
    });
  });
});
```

**Entregables:**
- ✅ Suite de tests completa (>80% coverage)
- ✅ Reporte de QA
- ✅ Bugs encontrados y resueltos
- ✅ Performance optimizado (Lighthouse >90)

**Tiempo estimado:** 8-12 horas

---

### 🟢 FASE 8: Deploy y Monitoreo (1 día)

#### Tarea 8.1: Configurar variables de entorno en producción

**Netlify:**
```bash
# Site Settings > Build & Deploy > Environment
REACT_APP_INSTAGRAM_ACCESS_TOKEN=IGQVJ...
REACT_APP_INSTAGRAM_USER_ID=123456789
```

**Vercel:**
```bash
vercel env add REACT_APP_INSTAGRAM_ACCESS_TOKEN
```

#### Tarea 8.2: Configurar monitoreo

**Sentry para errores:**
```javascript
// src/services/instagram/instagramAPI.js

import * as Sentry from '@sentry/react';

export async function getLatestPosts(limit = 6) {
  try {
    // ... código de API
  } catch (error) {
    Sentry.captureException(error, {
      tags: {
        service: 'instagram',
        endpoint: 'getLatestPosts',
      },
    });
    throw error;
  }
}
```

**Uptime monitoring:**
- Configurar UptimeRobot o Pingdom
- Alertas si la API de Instagram falla
- Webhook a Slack/Email

#### Tarea 8.3: Documentar proceso de deploy

```markdown
# Deploy Checklist

- [ ] Variables de entorno configuradas en Netlify/Vercel
- [ ] Access token de Instagram válido y testeado
- [ ] Build exitoso en CI/CD
- [ ] Tests pasando
- [ ] Lighthouse score >90
- [ ] Instagram feed cargando en preview
- [ ] Error handling testeado (desconectar WiFi)
- [ ] Monitoring configurado (Sentry)
```

**Entregables:**
- ✅ Deploy a producción exitoso
- ✅ Monitoring configurado
- ✅ Documentación de troubleshooting
- ✅ Runbook para equipo

**Tiempo estimado:** 4-6 horas

---

## 📊 Resumen de Tiempos

| Fase | Tareas | Tiempo Estimado |
|------|--------|-----------------|
| 1. Investigación y Setup | 4 tareas | 4-6 horas |
| 2. Backend - API | 3 tareas | 8-12 horas |
| 3. Frontend - Componentes | 3 tareas | 10-14 horas |
| 4. Integración News | 1 tarea | 4-6 horas |
| 5. Refresh y Optimizaciones | 3 tareas | 6-10 horas |
| 6. Token Refresh | 1 tarea | 4-6 horas |
| 7. Testing y QA | Tests completos | 8-12 horas |
| 8. Deploy y Monitoreo | 3 tareas | 4-6 horas |
| **TOTAL** | **21 tareas** | **48-72 horas** |

**Tiempo calendario:** 2-3 semanas (trabajando 3-4 horas/día)

---

## 🔐 Seguridad y Mejores Prácticas

### Variables de Entorno

```bash
# .env.example (NO commitear .env con valores reales)

# Instagram API
REACT_APP_INSTAGRAM_ACCESS_TOKEN=your_token_here
REACT_APP_INSTAGRAM_USER_ID=your_user_id
REACT_APP_INSTAGRAM_CACHE_DURATION=1800000  # 30 min en ms

# Meta App
REACT_APP_META_APP_ID=your_app_id
REACT_APP_META_APP_SECRET=your_app_secret  # SOLO en backend
```

### Rate Limiting

Instagram API tiene límites:
- **200 requests por hora** por usuario
- **4800 requests por hora** por app

**Solución:** Cache agresivo + exponential backoff

```javascript
const MAX_RETRIES = 3;
const BACKOFF_MS = 1000;

async function fetchWithRetry(url, retries = 0) {
  try {
    const response = await fetch(url);

    if (response.status === 429) {
      // Rate limited
      if (retries < MAX_RETRIES) {
        const delay = BACKOFF_MS * Math.pow(2, retries);
        await new Promise((resolve) => setTimeout(resolve, delay));
        return fetchWithRetry(url, retries + 1);
      }
      throw new Error('Rate limit exceeded');
    }

    return response;
  } catch (error) {
    throw error;
  }
}
```

### CORS y Seguridad

⚠️ **IMPORTANTE:** NO exponer tokens en frontend

**Solución:** Crear proxy backend

```javascript
// netlify/functions/instagram.js (Serverless Function)

exports.handler = async (event) => {
  const accessToken = process.env.INSTAGRAM_ACCESS_TOKEN;  // Seguro en backend

  const response = await fetch(
    `https://graph.instagram.com/me/media?fields=id,caption&access_token=${accessToken}`
  );

  const data = await response.json();

  return {
    statusCode: 200,
    body: JSON.stringify(data),
  };
};
```

Frontend llama a `/api/instagram` en lugar de Instagram directamente.

---

## 📚 Recursos y Documentación

### Documentación Oficial
- [Instagram Basic Display API](https://developers.facebook.com/docs/instagram-basic-display-api)
- [Instagram Graph API](https://developers.facebook.com/docs/instagram-api)
- [Meta for Developers](https://developers.facebook.com)

### Tutoriales Recomendados
- [How to Get Instagram Access Token](https://www.youtube.com/results?search_query=instagram+access+token+2024)
- [Instagram API React Integration](https://dev.to/search?q=instagram%20api%20react)

### Herramientas Útiles
- [Instagram Token Generator](https://developers.facebook.com/apps)
- [Postman para testear APIs](https://www.postman.com/)
- [Instagram Embed Code Generator](https://www.instagram.com/developer/embedding/)

---

## 🐛 Troubleshooting Común

### Problema 1: "Invalid access token"

**Causas:**
- Token expirado (60 días)
- Token revocado manualmente
- Cambio de contraseña de Instagram

**Solución:**
```bash
npm run refresh-instagram-token
# O regenerar token desde Meta Developers
```

### Problema 2: CORS errors

**Causa:** Instagram API no permite CORS desde navegador

**Solución:** Usar serverless function como proxy

### Problema 3: "User does not exist"

**Causa:** Instagram Business Account no configurado correctamente

**Solución:**
1. Verificar que la cuenta es Business/Creator
2. Verificar conexión con Facebook Page
3. Verificar permisos de la app en Meta

### Problema 4: Rate limit exceeded

**Solución:**
- Aumentar cache duration
- Reducir frecuencia de polling
- Implementar exponential backoff

---

## ✅ Checklist Final

Antes de considerar el proyecto completo:

- [ ] Instagram posts se muestran en News section
- [ ] Refresh automático funciona
- [ ] Cache optimizado (sin llamadas innecesarias)
- [ ] Error handling robusto (API down = fallback a news estáticas)
- [ ] Loading states y skeletons
- [ ] Responsive en mobile
- [ ] Performance Lighthouse >90
- [ ] Tests >80% coverage
- [ ] Token refresh documentado
- [ ] Monitoring configurado
- [ ] Documentación para mantenimiento
- [ ] Deploy a producción exitoso

---

## 🚀 Próximos Pasos (Post-MVP)

Una vez completada la integración básica, considerar:

### Features Avanzadas
- [ ] Instagram Stories (requiere Graph API)
- [ ] Instagram Reels
- [ ] Filtrar posts por hashtags (#TercerTiempoFC)
- [ ] Mostrar likes y comentarios
- [ ] Galería con lightbox
- [ ] Infinite scroll

### Optimizaciones
- [ ] Server-Side Rendering (Next.js)
- [ ] CDN para imágenes
- [ ] WebP conversion automático
- [ ] Lazy loading mejorado

### Analytics
- [ ] Track engagement con posts de Instagram
- [ ] A/B testing de layout
- [ ] Heatmaps de clicks

---

## 💡 Decisión Final: ¿Por dónde empezar?

### Recomendación para Tercer Tiempo FC:

**Fase 1-2-3: Primeras 2 semanas**
- Implementar Instagram Basic Display API
- Crear componentes básicos
- Integrar en News section con 3 posts
- Testing básico

**Ventaja:** Resultados visibles rápido, bajo riesgo

**Siguiente:** Si funciona bien, migrar a Graph API para features avanzadas

---

**Última actualización:** 7 de octubre 2025
**Autor:** Claude (AI Assistant)
**Proyecto:** Tercer Tiempo FC Website
