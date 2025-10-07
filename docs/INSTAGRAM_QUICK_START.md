# 🚀 Instagram Integration - Quick Start Guide

## 📝 Resumen Ejecutivo

**Objetivo:** Mostrar las últimas publicaciones de Instagram en la sección "Las Últimas de la Banda"

**Tiempo estimado:** 2-3 semanas
**Dificultad:** Media
**Costo:** $0 (usando APIs gratuitas de Instagram)

---

## 🎯 Plan de Acción Inmediato (Primera Semana)

### Día 1-2: Setup Inicial

#### ✅ Paso 1: Verificar Cuenta de Instagram

1. Ir a Instagram de Tercer Tiempo FC: [@teamtercertiempo](https://www.instagram.com/teamtercertiempo/)
2. Verificar si es cuenta **Personal** o **Business**
3. Si es Personal → Convertir a Business (gratis)

**Cómo convertir a Business:**
```
Instagram App → Perfil → ☰ Menú → Configuración →
Cuenta → Cambiar tipo de cuenta → Cambiar a cuenta profesional →
Seleccionar "Creador" o "Empresa"
```

#### ✅ Paso 2: Crear Meta Developer App

1. Ir a: https://developers.facebook.com/apps/create/
2. Click en **"Create App"**
3. Tipo: **"Consumer"**
4. Nombre: **"Tercer Tiempo FC Website"**
5. Email de contacto: (tu email)

#### ✅ Paso 3: Configurar Instagram Basic Display

1. En tu app de Meta → **Add Product** → **Instagram Basic Display**
2. Click **"Create New App"**
3. Configurar:
   - **Valid OAuth Redirect URIs:** `https://localhost:3000/auth/instagram/callback`
   - **Deauthorize Callback URL:** `https://tercertiempofc.com/auth/instagram/deauthorize`
   - **Data Deletion Request URL:** `https://tercertiempofc.com/auth/instagram/delete`

4. Guardar:
   - **Instagram App ID:** (copiar)
   - **Instagram App Secret:** (copiar)
   - **Client OAuth Token:** (generar)

---

### Día 3-4: Código Backend

#### ✅ Paso 4: Crear Servicio de Instagram

**Crear archivo:** `src/services/instagram/instagramAPI.js`

```javascript
// src/services/instagram/instagramAPI.js

/**
 * Instagram API Service
 * Obtiene posts de Instagram usando Basic Display API
 */

const INSTAGRAM_API_BASE = 'https://graph.instagram.com';

export class InstagramService {
  constructor(accessToken) {
    this.accessToken = accessToken;
  }

  /**
   * Obtiene los últimos posts
   * @param {number} limit - Número de posts (default: 12)
   * @returns {Promise<Array>}
   */
  async getRecentPosts(limit = 12) {
    try {
      const fields = 'id,caption,media_type,media_url,permalink,timestamp,thumbnail_url';
      const url = `${INSTAGRAM_API_BASE}/me/media?fields=${fields}&access_token=${this.accessToken}&limit=${limit}`;

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Instagram API error: ${response.status}`);
      }

      const data = await response.json();
      return data.data || [];
    } catch (error) {
      console.error('Error fetching Instagram posts:', error);
      throw error;
    }
  }

  /**
   * Obtiene un post específico
   * @param {string} mediaId - ID del media
   * @returns {Promise<Object>}
   */
  async getPost(mediaId) {
    try {
      const fields = 'id,caption,media_type,media_url,permalink,timestamp';
      const url = `${INSTAGRAM_API_BASE}/${mediaId}?fields=${fields}&access_token=${this.accessToken}`;

      const response = await fetch(url);
      const data = await response.json();

      return data;
    } catch (error) {
      console.error(`Error fetching Instagram post ${mediaId}:`, error);
      throw error;
    }
  }

  /**
   * Valida el access token
   * @returns {Promise<boolean>}
   */
  async validateToken() {
    try {
      const url = `${INSTAGRAM_API_BASE}/me?fields=id,username&access_token=${this.accessToken}`;
      const response = await fetch(url);

      return response.ok;
    } catch (error) {
      return false;
    }
  }
}

// Singleton instance
let instagramService = null;

export function getInstagramService() {
  if (!instagramService) {
    const accessToken = process.env.REACT_APP_INSTAGRAM_ACCESS_TOKEN;

    if (!accessToken) {
      console.warn('Instagram access token not configured');
      return null;
    }

    instagramService = new InstagramService(accessToken);
  }

  return instagramService;
}

export default InstagramService;
```

#### ✅ Paso 5: Agregar Variables de Entorno

**Crear archivo:** `.env.local`

```bash
# Instagram API Configuration
REACT_APP_INSTAGRAM_ACCESS_TOKEN=your_token_here
REACT_APP_INSTAGRAM_USER_ID=your_user_id_here
```

**Actualizar:** `.env.example`

```bash
# Instagram Integration
REACT_APP_INSTAGRAM_ACCESS_TOKEN=
REACT_APP_INSTAGRAM_USER_ID=
```

⚠️ **IMPORTANTE:** Agregar `.env.local` a `.gitignore`

```bash
# .gitignore
.env.local
.env*.local
```

---

### Día 5-6: Código Frontend

#### ✅ Paso 6: Crear Hook de Instagram

**Crear archivo:** `src/hooks/useInstagram.js`

```javascript
import { useState, useEffect } from 'react';
import { getInstagramService } from '../services/instagram/instagramAPI';

/**
 * Hook para obtener posts de Instagram
 * @param {number} limit - Número de posts
 * @param {number} refreshInterval - Intervalo de refresh en ms
 */
export const useInstagram = (limit = 6, refreshInterval = 30 * 60 * 1000) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const service = getInstagramService();

        if (!service) {
          throw new Error('Instagram service not configured');
        }

        const instagramPosts = await service.getRecentPosts(limit);
        setPosts(instagramPosts);
        setError(null);
      } catch (err) {
        setError(err.message);
        console.error('Instagram fetch error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();

    // Refresh periódico
    const interval = setInterval(fetchPosts, refreshInterval);

    return () => clearInterval(interval);
  }, [limit, refreshInterval]);

  return { posts, loading, error };
};
```

#### ✅ Paso 7: Actualizar News Component

**Modificar:** `src/components/News.js`

```javascript
import React from 'react';
import { useInstagram } from '../hooks/useInstagram';
import './News.css';

const News = () => {
  const { posts: instagramPosts, loading, error } = useInstagram(3);

  // News estáticas como fallback
  const staticNews = [
    {
      id: 'static-1',
      title: "¡Ganamos 5-3 y se armó el asado épico!",
      excerpt: 'Le dimos una paliza a Los del Cerro...',
      date: 'Ayer',
      category: 'Los Picados',
      image: 'match',
      featured: false,
    },
  ];

  // Convertir posts de Instagram a formato de news
  const instagramNews = instagramPosts.map((post) => ({
    id: post.id,
    title: post.caption?.split('\n')[0]?.substring(0, 60) || '📸 Nueva publicación',
    excerpt: post.caption?.substring(0, 150) || '',
    date: new Date(post.timestamp).toLocaleDateString('es-AR', {
      day: 'numeric',
      month: 'short',
    }),
    category: '📸 Instagram',
    image: post.media_url,
    link: post.permalink,
    type: 'instagram',
    featured: false,
  }));

  // Combinar Instagram + News estáticas
  const allNews = [...instagramNews, ...staticNews].slice(0, 6);

  return (
    <section id="news" className="news section">
      <div className="container">
        <h2 className="section-title">Las Últimas de la Banda</h2>
        <p className="section-subtitle">
          Todo lo que pinta en el barrio, la cancha y en Instagram
        </p>

        {loading && <p>Cargando últimas noticias...</p>}
        {error && <p className="error">⚠️ No pudimos cargar Instagram: {error}</p>}

        <div className="news-grid">
          {allNews.map((article) => (
            <article
              key={article.id}
              className={`news-card ${article.featured ? 'featured' : ''}`}
            >
              {/* Si es post de Instagram, usar imagen real */}
              {article.type === 'instagram' ? (
                <a
                  href={article.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="news-image instagram-image"
                >
                  <img src={article.image} alt={article.title} loading="lazy" />
                  <div className="instagram-badge">
                    <span>📸</span>
                  </div>
                </a>
              ) : (
                <div className="news-image">
                  <div className="image-placeholder">{getImagePlaceholder(article.image)}</div>
                  <div className="news-category">{article.category}</div>
                </div>
              )}

              <div className="news-content">
                <h3 className="news-title">{article.title}</h3>
                <p className="news-excerpt">{article.excerpt}</p>
                <div className="news-meta">
                  <span className="news-date">{article.date}</span>
                  {article.type === 'instagram' ? (
                    <a
                      href={article.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="news-link"
                    >
                      Ver en Instagram →
                    </a>
                  ) : (
                    <button className="news-link">Leer más →</button>
                  )}
                </div>
              </div>

              {article.featured && <div className="featured-badge">¡Lo más polenta!</div>}
            </article>
          ))}
        </div>

        {/* Newsletter signup */}
        <NewsletterSignup />
      </div>
    </section>
  );
};

const getImagePlaceholder = (type) => {
  const placeholders = {
    transfer: '🤝',
    match: '⚽',
    facility: '🎨',
    youth: '🍻',
  };
  return placeholders[type] || '📰';
};

// ... resto del componente (NewsletterSignup, etc.)
```

---

### Día 7: Testing

#### ✅ Paso 8: Verificar Funcionamiento

**Checklist de testing:**

```bash
# 1. Verificar variables de entorno
npm start
# Abrir consola del navegador, NO debe haber errores de "token not configured"

# 2. Verificar que carga posts
# Ir a http://localhost:3000
# Scroll a sección "Las Últimas de la Banda"
# Deben aparecer 3 posts de Instagram + 1-2 news estáticas

# 3. Verificar links
# Click en "Ver en Instagram →" debe abrir Instagram

# 4. Verificar responsive
# DevTools → Toggle device toolbar
# Probar en iPhone, iPad, Desktop

# 5. Verificar performance
# DevTools → Lighthouse
# Score debe ser >85
```

#### ✅ Paso 9: Agregar Estilos para Instagram

**Agregar a:** `src/components/News.css`

```css
/* Instagram-specific styles */
.instagram-image {
  position: relative;
  overflow: hidden;
  border-radius: 8px;
}

.instagram-image img {
  width: 100%;
  height: 200px;
  object-fit: cover;
  transition: transform 0.3s;
}

.instagram-image:hover img {
  transform: scale(1.05);
}

.instagram-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background: linear-gradient(
    45deg,
    #f09433 0%,
    #e6683c 25%,
    #dc2743 50%,
    #cc2366 75%,
    #bc1888 100%
  );
  color: white;
  padding: 4px 8px;
  border-radius: 4px;
  font-size: 16px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.2);
}

.news-card .news-link[href*='instagram'] {
  color: #e4405f;
  font-weight: 600;
}

.news-card .news-link[href*='instagram']:hover {
  color: #bc1888;
}

/* Error state */
.error {
  color: var(--color-error, #dc2743);
  padding: var(--spacing-md);
  background: rgba(220, 39, 67, 0.1);
  border-radius: 8px;
  margin-bottom: var(--spacing-lg);
}
```

---

## 🎯 Resultado Esperado

Al final de la semana 1, deberías tener:

✅ Instagram API configurado
✅ 3 posts de Instagram mostrándose en "Las Últimas de la Banda"
✅ Links funcionando correctamente
✅ Diseño responsive
✅ Fallback a news estáticas si Instagram falla

---

## 📝 Próximos Pasos (Semana 2-3)

Una vez funcionando lo básico:

### Semana 2: Optimizaciones
- [ ] Agregar cache (localStorage o IndexedDB)
- [ ] Skeleton loading states
- [ ] Error boundaries
- [ ] Tests unitarios

### Semana 3: Features Avanzadas
- [ ] Mostrar más de 3 posts (sección dedicada)
- [ ] Filtrar por hashtags
- [ ] Lightbox para ver imágenes grandes
- [ ] Lazy loading de imágenes

---

## 🆘 Troubleshooting Rápido

### Error: "Instagram service not configured"

**Solución:**
```bash
# Verificar que .env.local existe
ls -la .env.local

# Verificar contenido
cat .env.local

# Debe tener:
REACT_APP_INSTAGRAM_ACCESS_TOKEN=IGQ...
```

### Error: "Invalid access token"

**Solución:**
1. Ir a Meta Developer Console
2. Ir a tu app → Instagram Basic Display
3. En "User Token Generator" → **Generate Token**
4. Copiar nuevo token a `.env.local`
5. Reiniciar `npm start`

### Posts no cargan

**Debuggear:**
```javascript
// Agregar en News.js
console.log('Instagram posts:', instagramPosts);
console.log('Loading:', loading);
console.log('Error:', error);
```

**Verificar en Network tab:**
- Debe haber request a `graph.instagram.com`
- Status debe ser 200
- Response debe tener array de posts

---

## 📚 Recursos Útiles

### Documentación
- [Instagram Basic Display API](https://developers.facebook.com/docs/instagram-basic-display-api/getting-started)
- [Meta for Developers](https://developers.facebook.com/)

### Herramientas
- [Access Token Debugger](https://developers.facebook.com/tools/debug/accesstoken/)
- [Graph API Explorer](https://developers.facebook.com/tools/explorer/)

### Soporte
- [Meta Developer Community](https://developers.facebook.com/community/)
- [Stack Overflow - instagram-api](https://stackoverflow.com/questions/tagged/instagram-api)

---

## ✅ Checklist Final

Antes de dar por terminada la integración básica:

- [ ] Token de Instagram generado y guardado en `.env.local`
- [ ] Servicio de Instagram (`instagramAPI.js`) creado
- [ ] Hook `useInstagram` implementado
- [ ] News component actualizado
- [ ] Estilos CSS agregados
- [ ] Testing manual completado
- [ ] Posts de Instagram visibles en el sitio
- [ ] Links a Instagram funcionando
- [ ] Responsive verificado
- [ ] Documentado en README cómo renovar token

---

**¡Éxito con la integración!** 🚀

Si tenés problemas, revisá el roadmap completo en `INSTAGRAM_INTEGRATION_ROADMAP.md`
