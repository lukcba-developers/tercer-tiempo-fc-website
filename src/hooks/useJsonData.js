import { useState, useEffect, useCallback } from 'react';
import { loadAndValidateJSON } from '../utils/jsonValidation';

/**
 * Hook genérico para cargar, validar y transformar datos JSON
 *
 * Elimina duplicación de código en múltiples componentes que cargan JSON.
 * Sigue principios SOLID:
 * - Single Responsibility: Solo maneja carga de datos
 * - Open/Closed: Extensible vía mapper function
 * - Dependency Inversion: Acepta validator y mapper como parámetros
 *
 * @param {string} url - URL del archivo JSON (ej: '/plantel.json')
 * @param {Function} validator - Función de validación del esquema JSON
 * @param {Function} [mapper] - Función opcional para transformar los datos
 * @param {Object} [options] - Opciones adicionales
 * @param {boolean} [options.enableCache=false] - Habilitar caché en localStorage
 * @param {number} [options.cacheDuration=300000] - Duración del caché en ms (5 min por defecto)
 *
 * @returns {Object} Estado de la carga de datos
 * @returns {any} data - Datos cargados y transformados (null si no están listos)
 * @returns {boolean} loading - true si está cargando
 * @returns {string|null} error - Mensaje de error si falló
 * @returns {Function} refetch - Función para recargar los datos
 *
 * @example
 * // Uso básico
 * const { data, loading, error } = useJsonData(
 *   '/plantel.json',
 *   validatePlantelJSON
 * );
 *
 * @example
 * // Con transformación
 * const { data: teamMembers, loading } = useJsonData(
 *   '/plantel.json',
 *   validatePlantelJSON,
 *   mapTeamData
 * );
 *
 * @example
 * // Con caché
 * const { data, loading, refetch } = useJsonData(
 *   '/sponsors.json',
 *   validateSponsorsJSON,
 *   mapSponsorsData,
 *   { enableCache: true, cacheDuration: 600000 }
 * );
 */
export const useJsonData = (url, validator, mapper = null, options = {}) => {
  const {
    enableCache = false,
    cacheDuration = 300000, // 5 minutos por defecto
  } = options;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  /**
   * Genera key de caché basada en URL
   */
  const getCacheKey = useCallback(() => {
    return `json_data_${url}`;
  }, [url]);

  /**
   * Obtiene datos del caché si están disponibles y no expiraron
   */
  const getFromCache = useCallback(() => {
    if (!enableCache) {
      return null;
    }

    try {
      const cacheKey = getCacheKey();
      const cached = localStorage.getItem(cacheKey);

      if (!cached) {
        return null;
      }

      const { data: cachedData, timestamp } = JSON.parse(cached);
      const isExpired = Date.now() - timestamp > cacheDuration;

      if (isExpired) {
        localStorage.removeItem(cacheKey);
        return null;
      }

      return cachedData;
    } catch (err) {
      console.error('[useJsonData] Error reading cache:', err);
      return null;
    }
  }, [enableCache, getCacheKey, cacheDuration]);

  /**
   * Guarda datos en caché
   */
  const saveToCache = useCallback(
    (dataToCache) => {
      if (!enableCache) {
        return;
      }

      try {
        const cacheKey = getCacheKey();
        const cacheData = {
          data: dataToCache,
          timestamp: Date.now(),
        };
        localStorage.setItem(cacheKey, JSON.stringify(cacheData));
      } catch (err) {
        console.error('[useJsonData] Error saving to cache:', err);
      }
    },
    [enableCache, getCacheKey]
  );

  /**
   * Carga datos del servidor
   */
  const loadData = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      // Intentar obtener del caché primero
      const cachedData = getFromCache();
      if (cachedData) {
        setData(cachedData);
        setLoading(false);
        return;
      }

      // Cargar y validar JSON
      const result = await loadAndValidateJSON(url, validator);

      if (!result.success) {
        const errorMsg = Array.isArray(result.errors)
          ? result.errors.join(', ')
          : 'Error desconocido al cargar datos';
        throw new Error(errorMsg);
      }

      if (!result.data) {
        throw new Error('No se recibieron datos del servidor');
      }

      // Transformar datos si se proveyó mapper
      const transformedData = mapper ? mapper(result.data) : result.data;

      // Guardar en caché
      saveToCache(transformedData);

      // Actualizar estado
      setData(transformedData);
    } catch (err) {
      const errorMessage = err.message || 'Error al cargar datos';
      console.error(`[useJsonData] Error loading ${url}:`, err);
      setError(errorMessage);
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [url, validator, mapper, getFromCache, saveToCache]);

  /**
   * Función para forzar recarga de datos (ignora caché)
   */
  const refetch = useCallback(() => {
    // Limpiar caché antes de recargar
    if (enableCache) {
      try {
        localStorage.removeItem(getCacheKey());
      } catch (err) {
        console.error('[useJsonData] Error clearing cache:', err);
      }
    }
    loadData();
  }, [loadData, enableCache, getCacheKey]);

  // Cargar datos al montar o cuando cambien las dependencias
  useEffect(() => {
    loadData();
  }, [loadData]);

  return {
    data,
    loading,
    error,
    refetch,
  };
};

export default useJsonData;
