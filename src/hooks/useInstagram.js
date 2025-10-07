import { useState, useEffect, useCallback } from 'react';
import { getInstagramService } from '../services/instagram/instagramAPI';
import { INSTAGRAM_CONFIG } from '../services/instagram/instagramConfig';
import logger from '../utils/logger';

/**
 * Custom hook para obtener posts de Instagram
 *
 * @param {Object} options - Opciones de configuración
 * @param {number} options.limit - Número de posts a obtener (default: 6)
 * @param {number} options.refreshInterval - Intervalo de refresh en ms (default: 30 min)
 * @param {boolean} options.enableCache - Habilitar cache en localStorage (default: true)
 * @param {boolean} options.autoRefresh - Habilitar refresh automático (default: true)
 *
 * @returns {Object} Estado del hook
 * @returns {Array} posts - Array de posts de Instagram
 * @returns {boolean} loading - Estado de carga
 * @returns {string|null} error - Mensaje de error si hay alguno
 * @returns {Function} refetch - Función para refrescar manualmente
 * @returns {boolean} isConfigured - Si Instagram está configurado
 */
export const useInstagram = (options = {}) => {
  const {
    limit = 6,
    refreshInterval = INSTAGRAM_CONFIG.REFRESH.INTERVAL,
    enableCache = INSTAGRAM_CONFIG.CACHE.ENABLED,
    autoRefresh = INSTAGRAM_CONFIG.REFRESH.ENABLED,
  } = options;

  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isConfigured, setIsConfigured] = useState(false);

  /**
   * Obtiene posts del cache si están disponibles y son válidos
   * @param {boolean} allowExpired - Si es true, retorna cache expirado (para fallback en errores)
   */
  const getCachedPosts = useCallback(
    (allowExpired = false) => {
      if (!enableCache) {
        return null;
      }

      try {
        const cached = localStorage.getItem(INSTAGRAM_CONFIG.CACHE.KEY);
        if (!cached) {
          return null;
        }

        const { data, timestamp } = JSON.parse(cached);
        const isExpired = Date.now() - timestamp > INSTAGRAM_CONFIG.CACHE.DURATION;

        if (isExpired && !allowExpired) {
          logger.log('[useInstagram] Cache expired, returning null');
          // NO eliminar cache expirado aquí, puede servir como fallback
          return null;
        }

        if (isExpired && allowExpired) {
          logger.log('[useInstagram] Using expired cache as fallback');
        } else {
          logger.log('[useInstagram] Using cached posts');
        }

        return data;
      } catch (err) {
        logger.error('[useInstagram] Error reading cache:', err);
        return null;
      }
    },
    [enableCache]
  );

  /**
   * Guarda posts en cache
   */
  const setCachedPosts = useCallback(
    (data) => {
      if (!enableCache) {
        return;
      }

      try {
        const cacheData = {
          data,
          timestamp: Date.now(),
        };
        localStorage.setItem(INSTAGRAM_CONFIG.CACHE.KEY, JSON.stringify(cacheData));
        logger.log('[useInstagram] Posts cached successfully');
      } catch (err) {
        logger.error('[useInstagram] Error saving to cache:', err);
      }
    },
    [enableCache]
  );

  /**
   * Fetch posts desde Instagram API
   */
  const fetchPosts = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      // Verificar que Instagram esté configurado
      const service = getInstagramService();

      if (!service) {
        setIsConfigured(false);
        logger.warn('[useInstagram] Instagram service not configured');
        setPosts([]);
        setLoading(false);
        return;
      }

      setIsConfigured(true);

      // Intentar obtener del cache primero (NO eliminar cache expirado aún)
      const cachedPosts = getCachedPosts();
      if (cachedPosts && cachedPosts.length > 0) {
        setPosts(cachedPosts);
        setLoading(false);
        return;
      }

      // Fetch desde API
      logger.log('[useInstagram] Fetching posts from API, limit:', limit);
      const instagramPosts = await service.getRecentPosts(limit);

      // Solo DESPUÉS de fetch exitoso, guardar en cache
      // (esto sobrescribirá cualquier cache expirado)
      setCachedPosts(instagramPosts);

      // Actualizar estado
      setPosts(instagramPosts);
      setError(null);

      logger.log('[useInstagram] Successfully loaded', instagramPosts.length, 'posts');
    } catch (err) {
      const errorMessage = err.message || 'Error desconocido al cargar posts de Instagram';
      setError(errorMessage);
      logger.error('[useInstagram] Error fetching posts:', errorMessage);

      // Si hay error, intentar usar cache aunque esté expirado (allowExpired = true)
      const fallbackPosts = getCachedPosts(true);
      if (fallbackPosts) {
        setPosts(fallbackPosts);
      }
    } finally {
      setLoading(false);
    }
  }, [limit, getCachedPosts, setCachedPosts]);

  /**
   * Función manual para refrescar posts
   */
  const refetch = useCallback(() => {
    logger.log('[useInstagram] Manual refetch triggered');
    // Limpiar cache para forzar fetch desde API
    if (enableCache) {
      localStorage.removeItem(INSTAGRAM_CONFIG.CACHE.KEY);
    }
    fetchPosts();
  }, [fetchPosts, enableCache]);

  /**
   * Effect para fetch inicial
   */
  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  /**
   * Effect para refresh automático
   */
  useEffect(() => {
    if (!autoRefresh) {
      return;
    }

    logger.log('[useInstagram] Auto-refresh enabled, interval:', refreshInterval / 1000, 'seconds');

    const interval = setInterval(() => {
      logger.log('[useInstagram] Auto-refresh triggered');
      fetchPosts();
    }, refreshInterval);

    return () => {
      clearInterval(interval);
      logger.log('[useInstagram] Auto-refresh interval cleared');
    };
  }, [autoRefresh, refreshInterval, fetchPosts]);

  return {
    posts,
    loading,
    error,
    refetch,
    isConfigured,
  };
};

export default useInstagram;
