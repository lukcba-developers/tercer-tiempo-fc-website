import { renderHook, waitFor } from '@testing-library/react';
import { useInstagram } from './useInstagram';
import { getInstagramService } from '../services/instagram/instagramAPI';

// Mock del servicio de Instagram
jest.mock('../services/instagram/instagramAPI');

// Mock de localStorage
const localStorageMock = (() => {
  let store = {};
  return {
    getItem: (key) => store[key] || null,
    setItem: (key, value) => {
      store[key] = value.toString();
    },
    removeItem: (key) => {
      delete store[key];
    },
    clear: () => {
      store = {};
    },
  };
})();

Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
});

// Mock posts data
const mockPosts = [
  {
    id: '1',
    caption: 'Test post 1',
    media_type: 'IMAGE',
    media_url: 'https://example.com/image1.jpg',
    permalink: 'https://instagram.com/p/1',
    timestamp: '2025-10-07T12:00:00Z',
  },
  {
    id: '2',
    caption: 'Test post 2',
    media_type: 'VIDEO',
    media_url: 'https://example.com/video1.mp4',
    thumbnail_url: 'https://example.com/thumb1.jpg',
    permalink: 'https://instagram.com/p/2',
    timestamp: '2025-10-06T12:00:00Z',
  },
];

describe('useInstagram Hook', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  afterEach(() => {
    jest.clearAllTimers();
  });

  describe('Basic functionality', () => {
    it('should fetch and return posts on mount', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      const { result } = renderHook(() => useInstagram({ limit: 2, autoRefresh: false }));

      // Initially loading
      expect(result.current.loading).toBe(true);
      expect(result.current.posts).toEqual([]);

      // Wait for posts to load
      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.posts).toEqual(mockPosts);
      expect(result.current.error).toBe(null);
      expect(result.current.isConfigured).toBe(true);
      expect(mockService.getRecentPosts).toHaveBeenCalledWith(2);
    });

    it('should handle when Instagram is not configured', async () => {
      getInstagramService.mockReturnValue(null);

      const { result } = renderHook(() => useInstagram({ autoRefresh: false }));

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.posts).toEqual([]);
      expect(result.current.isConfigured).toBe(false);
      expect(result.current.error).toBe(null);
    });

    it('should handle API errors gracefully', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockRejectedValue(new Error('API Error')),
      };
      getInstagramService.mockReturnValue(mockService);

      const { result } = renderHook(() => useInstagram({ autoRefresh: false }));

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.error).toBe('API Error');
      expect(result.current.posts).toEqual([]);
    });
  });

  describe('Cache functionality', () => {
    it('should cache posts in localStorage', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      renderHook(() => useInstagram({ limit: 2, autoRefresh: false }));

      await waitFor(() => {
        const cached = localStorage.getItem('instagram_posts_cache');
        expect(cached).not.toBeNull();
      });

      const cachedData = JSON.parse(localStorage.getItem('instagram_posts_cache'));
      expect(cachedData.data).toEqual(mockPosts);
      expect(cachedData.timestamp).toBeDefined();
    });

    it('should use cached posts if available and not expired', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      // Set cached data
      const cachedData = {
        data: mockPosts,
        timestamp: Date.now() - 10000, // 10 seconds ago (not expired)
      };
      localStorage.setItem('instagram_posts_cache', JSON.stringify(cachedData));

      const { result } = renderHook(() => useInstagram({ limit: 2, autoRefresh: false }));

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(result.current.posts).toEqual(mockPosts);
      // Should NOT call API if cache is valid
      expect(mockService.getRecentPosts).not.toHaveBeenCalled();
    });

    it('should fetch new posts if cache is expired', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      // Set expired cached data
      const cachedData = {
        data: [{ id: 'old' }],
        timestamp: Date.now() - 40 * 60 * 1000, // 40 minutes ago (expired)
      };
      localStorage.setItem('instagram_posts_cache', JSON.stringify(cachedData));

      renderHook(() => useInstagram({ limit: 2, autoRefresh: false }));

      await waitFor(() => {
        expect(mockService.getRecentPosts).toHaveBeenCalled();
      });
    });

    it('should work with cache disabled', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      renderHook(() => useInstagram({ limit: 2, enableCache: false, autoRefresh: false }));

      await waitFor(() => {
        expect(mockService.getRecentPosts).toHaveBeenCalled();
      });

      // Should not save to cache
      expect(localStorage.getItem('instagram_posts_cache')).toBeNull();
    });
  });

  describe('Auto-refresh functionality', () => {
    beforeEach(() => {
      jest.useFakeTimers();
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('should NOT auto-refresh when disabled', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      renderHook(() => useInstagram({ limit: 2, autoRefresh: false }));

      await waitFor(() => {
        expect(mockService.getRecentPosts).toHaveBeenCalledTimes(1);
      });

      // Fast-forward 35 minutes
      jest.advanceTimersByTime(35 * 60 * 1000);

      // Should still be called only once (no auto-refresh)
      expect(mockService.getRecentPosts).toHaveBeenCalledTimes(1);
    });

    it('should auto-refresh when enabled', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      renderHook(() =>
        useInstagram({ limit: 2, autoRefresh: true, refreshInterval: 1000, enableCache: false })
      );

      await waitFor(() => {
        expect(mockService.getRecentPosts).toHaveBeenCalledTimes(1);
      });

      // Fast-forward 1 second
      jest.advanceTimersByTime(1000);

      await waitFor(() => {
        expect(mockService.getRecentPosts).toHaveBeenCalledTimes(2);
      });
    });
  });

  describe('Manual refetch', () => {
    it('should provide refetch function', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      const { result } = renderHook(() => useInstagram({ limit: 2, autoRefresh: false }));

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      expect(mockService.getRecentPosts).toHaveBeenCalledTimes(1);

      // Manual refetch
      result.current.refetch();

      await waitFor(() => {
        expect(mockService.getRecentPosts).toHaveBeenCalledTimes(2);
      });
    });

    it('should clear cache on manual refetch', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      // Set cached data
      const cachedData = {
        data: [{ id: 'old' }],
        timestamp: Date.now(),
      };
      localStorage.setItem('instagram_posts_cache', JSON.stringify(cachedData));

      const { result } = renderHook(() => useInstagram({ limit: 2, autoRefresh: false }));

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      // Refetch should clear cache and fetch new data
      result.current.refetch();

      await waitFor(() => {
        expect(mockService.getRecentPosts).toHaveBeenCalled();
      });
    });
  });

  describe('Error handling', () => {
    it('should use expired cache as fallback on error', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockRejectedValue(new Error('Network error')),
      };
      getInstagramService.mockReturnValue(mockService);

      // Set expired cached data as fallback
      const cachedData = {
        data: mockPosts,
        timestamp: Date.now() - 60 * 60 * 1000, // 1 hour ago (expired)
      };
      localStorage.setItem('instagram_posts_cache', JSON.stringify(cachedData));

      const { result } = renderHook(() => useInstagram({ limit: 2, autoRefresh: false }));

      await waitFor(() => {
        expect(result.current.loading).toBe(false);
      });

      // Should have error but still show cached posts
      expect(result.current.error).toBe('Network error');
      expect(result.current.posts).toEqual(mockPosts);
    });
  });

  describe('Configuration options', () => {
    it('should respect custom limit', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      renderHook(() => useInstagram({ limit: 10, autoRefresh: false }));

      await waitFor(() => {
        expect(mockService.getRecentPosts).toHaveBeenCalledWith(10);
      });
    });

    it('should use default limit if not provided', async () => {
      const mockService = {
        getRecentPosts: jest.fn().mockResolvedValue(mockPosts),
      };
      getInstagramService.mockReturnValue(mockService);

      renderHook(() => useInstagram({ autoRefresh: false }));

      await waitFor(() => {
        expect(mockService.getRecentPosts).toHaveBeenCalledWith(6);
      });
    });
  });
});
