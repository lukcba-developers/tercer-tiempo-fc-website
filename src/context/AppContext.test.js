import React from 'react';
import { renderHook, act } from '@testing-library/react';
import { AppProvider, useApp } from './AppContext';

describe('AppContext', () => {
  const wrapper = ({ children }) => <AppProvider>{children}</AppProvider>;

  it('should throw error when useApp is used outside provider', () => {
    // Suppress console.error for this test
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => {
      renderHook(() => useApp());
    }).toThrow('useApp must be used within an AppProvider');

    consoleSpy.mockRestore();
  });

  it('should provide initial values', () => {
    const { result } = renderHook(() => useApp(), { wrapper });

    expect(result.current.isMenuOpen).toBe(false);
    expect(result.current.scrolled).toBe(false);
    expect(result.current.theme).toBe('light');
  });

  describe('Menu state', () => {
    it('should toggle menu', () => {
      const { result } = renderHook(() => useApp(), { wrapper });

      act(() => {
        result.current.toggleMenu();
      });

      expect(result.current.isMenuOpen).toBe(true);

      act(() => {
        result.current.toggleMenu();
      });

      expect(result.current.isMenuOpen).toBe(false);
    });

    it('should open menu', () => {
      const { result } = renderHook(() => useApp(), { wrapper });

      act(() => {
        result.current.openMenu();
      });

      expect(result.current.isMenuOpen).toBe(true);
    });

    it('should close menu', () => {
      const { result } = renderHook(() => useApp(), { wrapper });

      act(() => {
        result.current.openMenu();
      });

      expect(result.current.isMenuOpen).toBe(true);

      act(() => {
        result.current.closeMenu();
      });

      expect(result.current.isMenuOpen).toBe(false);
    });

    it('should set menu open state', () => {
      const { result } = renderHook(() => useApp(), { wrapper });

      act(() => {
        result.current.setIsMenuOpen(true);
      });

      expect(result.current.isMenuOpen).toBe(true);

      act(() => {
        result.current.setIsMenuOpen(false);
      });

      expect(result.current.isMenuOpen).toBe(false);
    });
  });

  describe('Theme state', () => {
    it('should toggle theme', () => {
      const { result } = renderHook(() => useApp(), { wrapper });

      expect(result.current.theme).toBe('light');

      act(() => {
        result.current.toggleTheme();
      });

      expect(result.current.theme).toBe('dark');

      act(() => {
        result.current.toggleTheme();
      });

      expect(result.current.theme).toBe('light');
    });

    it('should set theme', () => {
      const { result } = renderHook(() => useApp(), { wrapper });

      act(() => {
        result.current.setTheme('dark');
      });

      expect(result.current.theme).toBe('dark');
    });
  });

  describe('Body overflow', () => {
    beforeEach(() => {
      document.body.style.overflow = '';
    });

    it('should set body overflow hidden when menu opens', () => {
      const { result } = renderHook(() => useApp(), { wrapper });

      act(() => {
        result.current.openMenu();
      });

      expect(document.body.style.overflow).toBe('hidden');
    });

    it('should restore body overflow when menu closes', () => {
      const { result } = renderHook(() => useApp(), { wrapper });

      act(() => {
        result.current.openMenu();
      });

      expect(document.body.style.overflow).toBe('hidden');

      act(() => {
        result.current.closeMenu();
      });

      expect(document.body.style.overflow).toBe('');
    });
  });
});
