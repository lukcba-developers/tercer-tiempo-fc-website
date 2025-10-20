/**
 * Instagram API Service
 * Servicio para interactuar con la Instagram Basic Display API
 */

import { INSTAGRAM_CONFIG, getInstagramCredentials, getEndpointUrl } from './instagramConfig';
import logger from '../../utils/logger';

export class InstagramService {
  constructor(accessToken) {
    this.accessToken = accessToken;
  }

  /**
   * Obtiene los últimos posts de Instagram
   * @param {number} limit - Número de posts a obtener (default: 12)
   * @returns {Promise<Array>} Array de posts
   */
  async getRecentPosts(limit = 12) {
    try {
      const url = getEndpointUrl(INSTAGRAM_CONFIG.ENDPOINTS.USER_MEDIA, {
        fields: INSTAGRAM_CONFIG.MEDIA_FIELDS,
        limit: limit,
      });

      logger.log('[Instagram] Fetching recent posts, limit:', limit);

      const response = await fetch(url);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          `Instagram API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`
        );
      }

      const data = await response.json();

      logger.log('[Instagram] Successfully fetched', data.data?.length || 0, 'posts');

      return data.data || [];
    } catch (error) {
      logger.error('[Instagram] Error fetching posts:', error.message);
      throw error;
    }
  }

  /**
   * Obtiene un post específico por ID
   * @param {string} mediaId - ID del media
   * @returns {Promise<Object>} Datos del post
   */
  async getPost(mediaId) {
    try {
      const endpoint = INSTAGRAM_CONFIG.ENDPOINTS.MEDIA_DETAILS.replace('{media-id}', mediaId);
      const url = getEndpointUrl(endpoint, {
        fields: INSTAGRAM_CONFIG.MEDIA_FIELDS,
      });

      logger.log('[Instagram] Fetching post:', mediaId);

      const response = await fetch(url);

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(
          `Instagram API error: ${response.status} - ${errorData.error?.message || 'Unknown error'}`
        );
      }

      const data = await response.json();

      logger.log('[Instagram] Successfully fetched post:', mediaId);

      return data;
    } catch (error) {
      logger.error(`[Instagram] Error fetching post ${mediaId}:`, error.message);
      throw error;
    }
  }

  /**
   * Valida que el access token sea válido
   * @returns {Promise<boolean>} true si el token es válido
   */
  async validateToken() {
    try {
      const url = getEndpointUrl('/me', {
        fields: 'id,username',
      });

      logger.log('[Instagram] Validating access token');

      const response = await fetch(url);
      const isValid = response.ok;

      logger.log('[Instagram] Token validation result:', isValid);

      return isValid;
    } catch (error) {
      logger.error('[Instagram] Error validating token:', error.message);
      return false;
    }
  }

  /**
   * Refresca el access token (long-lived tokens de 60 días)
   * @returns {Promise<Object>} Nuevo token y fecha de expiración
   */
  async refreshAccessToken() {
    try {
      const url = getEndpointUrl(INSTAGRAM_CONFIG.ENDPOINTS.REFRESH_TOKEN, {
        grant_type: 'ig_refresh_token',
      });

      logger.log('[Instagram] Refreshing access token');

      const response = await fetch(url);

      if (!response.ok) {
        throw new Error(`Failed to refresh token: ${response.status}`);
      }

      const data = await response.json();

      logger.log('[Instagram] Token refreshed successfully, expires in:', data.expires_in);

      return {
        accessToken: data.access_token,
        expiresIn: data.expires_in,
      };
    } catch (error) {
      logger.error('[Instagram] Error refreshing token:', error.message);
      throw error;
    }
  }
}

// Singleton instance
let instagramServiceInstance = null;

/**
 * Obtiene la instancia singleton del servicio de Instagram
 * @returns {InstagramService|null}
 */
export function getInstagramService() {
  if (!instagramServiceInstance) {
    const { accessToken, isConfigured } = getInstagramCredentials();

    if (!isConfigured) {
      logger.warn(
        '[Instagram] Service not configured. Please set REACT_APP_INSTAGRAM_ACCESS_TOKEN in .env.local'
      );
      return null;
    }

    instagramServiceInstance = new InstagramService(accessToken);
    logger.log('[Instagram] Service initialized');
  }

  return instagramServiceInstance;
}

/**
 * Resetea la instancia singleton (útil para testing)
 */
export function resetInstagramService() {
  instagramServiceInstance = null;
  logger.log('[Instagram] Service instance reset');
}

export default InstagramService;
