import { InstagramService, getInstagramService, resetInstagramService } from './instagramAPI';
import { getInstagramCredentials } from './instagramConfig';

// Mock del módulo de configuración
jest.mock('./instagramConfig');

// Mock de fetch global
global.fetch = jest.fn();

describe('InstagramService', () => {
  let service;

  beforeEach(() => {
    jest.clearAllMocks();
    service = new InstagramService('mock_access_token');
  });

  afterEach(() => {
    resetInstagramService();
  });

  describe('getRecentPosts', () => {
    it('should fetch recent posts successfully', async () => {
      const mockResponse = {
        data: [
          {
            id: '1',
            caption: 'Test post',
            media_type: 'IMAGE',
            media_url: 'https://example.com/image.jpg',
            permalink: 'https://instagram.com/p/1',
            timestamp: '2025-10-07T12:00:00Z',
          },
        ],
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const posts = await service.getRecentPosts(5);

      expect(posts).toEqual(mockResponse.data);
      expect(global.fetch).toHaveBeenCalledTimes(1);
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('https://graph.instagram.com/me/media')
      );
      expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('limit=5'));
    });

    it('should use default limit of 12 if not provided', async () => {
      const mockResponse = { data: [] };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      await service.getRecentPosts();

      expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('limit=12'));
    });

    it('should throw error on failed API call', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 401,
        json: async () => ({
          error: { message: 'Invalid access token' },
        }),
      });

      await expect(service.getRecentPosts()).rejects.toThrow(
        'Instagram API error: 401 - Invalid access token'
      );
    });

    it('should throw error on network failure', async () => {
      global.fetch.mockRejectedValueOnce(new Error('Network error'));

      await expect(service.getRecentPosts()).rejects.toThrow('Network error');
    });

    it('should handle missing error message gracefully', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => ({}),
      });

      await expect(service.getRecentPosts()).rejects.toThrow(
        'Instagram API error: 500 - Unknown error'
      );
    });

    it('should return empty array if data is missing', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => ({}),
      });

      const posts = await service.getRecentPosts();

      expect(posts).toEqual([]);
    });
  });

  describe('getPost', () => {
    it('should fetch specific post successfully', async () => {
      const mockPost = {
        id: '123',
        caption: 'Specific post',
        media_type: 'VIDEO',
        media_url: 'https://example.com/video.mp4',
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockPost,
      });

      const post = await service.getPost('123');

      expect(post).toEqual(mockPost);
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('https://graph.instagram.com/123')
      );
    });

    it('should throw error on failed fetch', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 404,
        json: async () => ({
          error: { message: 'Post not found' },
        }),
      });

      await expect(service.getPost('999')).rejects.toThrow('Instagram API error: 404');
    });
  });

  describe('validateToken', () => {
    it('should return true for valid token', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: true,
      });

      const isValid = await service.validateToken();

      expect(isValid).toBe(true);
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('https://graph.instagram.com/me')
      );
      expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('fields=id,username'));
    });

    it('should return false for invalid token', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
      });

      const isValid = await service.validateToken();

      expect(isValid).toBe(false);
    });

    it('should return false on network error', async () => {
      global.fetch.mockRejectedValueOnce(new Error('Network error'));

      const isValid = await service.validateToken();

      expect(isValid).toBe(false);
    });
  });

  describe('refreshAccessToken', () => {
    it('should refresh token successfully', async () => {
      const mockResponse = {
        access_token: 'new_token_123',
        expires_in: 5183944,
      };

      global.fetch.mockResolvedValueOnce({
        ok: true,
        json: async () => mockResponse,
      });

      const result = await service.refreshAccessToken();

      expect(result).toEqual({
        accessToken: 'new_token_123',
        expiresIn: 5183944,
      });
      expect(global.fetch).toHaveBeenCalledWith(expect.stringContaining('/refresh_access_token'));
      expect(global.fetch).toHaveBeenCalledWith(
        expect.stringContaining('grant_type=ig_refresh_token')
      );
    });

    it('should throw error on failed refresh', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 400,
      });

      await expect(service.refreshAccessToken()).rejects.toThrow('Failed to refresh token: 400');
    });
  });

  describe('getInstagramService (Singleton)', () => {
    it('should return service instance when configured', () => {
      getInstagramCredentials.mockReturnValue({
        accessToken: 'test_token',
        isConfigured: true,
      });

      const instance = getInstagramService();

      expect(instance).toBeInstanceOf(InstagramService);
      expect(instance.accessToken).toBe('test_token');
    });

    it('should return same instance on multiple calls', () => {
      getInstagramCredentials.mockReturnValue({
        accessToken: 'test_token',
        isConfigured: true,
      });

      const instance1 = getInstagramService();
      const instance2 = getInstagramService();

      expect(instance1).toBe(instance2);
    });

    it('should return null when not configured', () => {
      getInstagramCredentials.mockReturnValue({
        accessToken: null,
        isConfigured: false,
      });

      const instance = getInstagramService();

      expect(instance).toBeNull();
    });

    it('should reset singleton instance', () => {
      getInstagramCredentials.mockReturnValue({
        accessToken: 'test_token',
        isConfigured: true,
      });

      const instance1 = getInstagramService();
      resetInstagramService();
      const instance2 = getInstagramService();

      expect(instance1).not.toBe(instance2);
    });
  });

  describe('Error messages', () => {
    it('should include detailed error message from API', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 403,
        json: async () => ({
          error: {
            message: 'Access token has expired',
            type: 'OAuthException',
          },
        }),
      });

      await expect(service.getRecentPosts()).rejects.toThrow('Access token has expired');
    });

    it('should handle JSON parse errors in error responses', async () => {
      global.fetch.mockResolvedValueOnce({
        ok: false,
        status: 500,
        json: async () => {
          throw new Error('Invalid JSON');
        },
      });

      await expect(service.getRecentPosts()).rejects.toThrow(
        'Instagram API error: 500 - Unknown error'
      );
    });
  });
});
