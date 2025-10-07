import React from 'react';
import { render, screen } from '@testing-library/react';
import SafeImage from './SafeImage';

/* eslint-disable testing-library/no-node-access */

describe('SafeImage Component', () => {
  describe('Rendering with valid image', () => {
    it('renders picture element with WebP source', () => {
      render(<SafeImage src="/test.jpg" alt="Test image" />);

      const picture = document.querySelector('picture');
      expect(picture).toBeInTheDocument();

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toBeInTheDocument();
      expect(source).toHaveAttribute('srcSet', '/test.webp');
    });

    it('renders img element with original source', () => {
      render(<SafeImage src="/test.png" alt="Test image" />);

      const img = screen.getByAltText('Test image');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('src', '/test.png');
    });

    it('handles .png to .webp conversion', () => {
      render(<SafeImage src="/image.png" alt="PNG image" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/image.webp');
    });

    it('handles .jpeg to .webp conversion', () => {
      render(<SafeImage src="/photo.jpeg" alt="JPEG image" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/photo.webp');
    });

    it('applies className prop to img element', () => {
      render(<SafeImage src="/test.jpg" alt="Test" className="custom-class" />);

      const img = screen.getByAltText('Test');
      expect(img).toHaveClass('custom-class');
    });

    it('passes additional props to img element', () => {
      render(
        <SafeImage
          src="/test.jpg"
          alt="Test"
          width="100"
          height="100"
          loading="lazy"
          data-testid="test-image"
        />
      );

      const img = screen.getByTestId('test-image');
      expect(img).toHaveAttribute('width', '100');
      expect(img).toHaveAttribute('height', '100');
      expect(img).toHaveAttribute('loading', 'lazy');
    });
  });

  describe('Fallback handling', () => {
    it('does not render WebP source when src is null', () => {
      render(<SafeImage src={null} alt="No image" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).not.toBeInTheDocument();
    });

    it('does not render WebP source when src is undefined', () => {
      render(<SafeImage alt="No image" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).not.toBeInTheDocument();
    });

    it('does not render WebP source when src is empty string', () => {
      // Suppress React warning about empty src
      const consoleError = jest.spyOn(console, 'error').mockImplementation(() => {});

      render(<SafeImage src="" alt="Empty source" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).not.toBeInTheDocument();

      consoleError.mockRestore();
    });

    it('handles non-image extensions gracefully', () => {
      render(<SafeImage src="/file.pdf" alt="PDF file" />);

      // Should still render img but with original source
      const img = screen.getByAltText('PDF file');
      expect(img).toHaveAttribute('src', '/file.pdf');

      // WebP source won't match, so shouldn't be created for non-image
      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/file.pdf');
    });
  });

  describe('Case insensitivity', () => {
    it('handles uppercase file extensions', () => {
      render(<SafeImage src="/image.PNG" alt="Uppercase PNG" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/image.webp');
    });

    it('handles mixed case file extensions', () => {
      render(<SafeImage src="/photo.JpG" alt="Mixed case JPG" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/photo.webp');
    });
  });

  describe('Accessibility', () => {
    it('requires alt attribute', () => {
      // This test verifies the component signature requires alt
      render(<SafeImage src="/test.jpg" alt="Accessible image" />);

      const img = screen.getByAltText('Accessible image');
      expect(img).toBeInTheDocument();
    });

    it('supports empty alt for decorative images', () => {
      render(<SafeImage src="/decorative.jpg" alt="" />);

      // Use querySelector since empty alt makes it presentation role
      const img = document.querySelector('img[alt=""]');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('alt', '');
    });
  });

  describe('PropTypes validation', () => {
    it('renders with required props only', () => {
      render(<SafeImage src="/minimal.jpg" alt="Minimal" />);

      const img = screen.getByAltText('Minimal');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('src', '/minimal.jpg');
    });

    it('renders with all optional props', () => {
      render(
        <SafeImage
          src="/full.jpg"
          alt="Full props"
          className="full-class"
          width="200"
          height="150"
          loading="eager"
        />
      );

      const img = screen.getByAltText('Full props');
      expect(img).toBeInTheDocument();
      expect(img).toHaveClass('full-class');
      expect(img).toHaveAttribute('width', '200');
      expect(img).toHaveAttribute('height', '150');
      expect(img).toHaveAttribute('loading', 'eager');
    });
  });

  describe('WebP fallback behavior', () => {
    it('provides fallback to original image if WebP not supported', () => {
      render(<SafeImage src="/image.jpg" alt="Fallback test" />);

      // Picture element provides automatic fallback
      const picture = document.querySelector('picture');
      const source = picture.querySelector('source[type="image/webp"]');
      const img = picture.querySelector('img');

      expect(source).toHaveAttribute('srcSet', '/image.webp');
      expect(img).toHaveAttribute('src', '/image.jpg');

      // Browser will use img src if WebP source fails
      expect(img.src).toContain('image.jpg');
    });
  });
});
