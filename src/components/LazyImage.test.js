import React from 'react';
import { render, screen, within } from '@testing-library/react';
import LazyImage from './LazyImage';

/* eslint-disable testing-library/no-node-access */

describe('LazyImage Component', () => {
  describe('Basic rendering', () => {
    it('renders picture element with WebP source', () => {
      render(<LazyImage src="/test.jpg" alt="Test image" />);

      const picture = document.querySelector('picture');
      expect(picture).toBeInTheDocument();

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toBeInTheDocument();
      expect(source).toHaveAttribute('srcSet', '/test.webp');
    });

    it('renders img element with original source', () => {
      render(<LazyImage src="/test.png" alt="Test image" />);

      const img = screen.getByAltText('Test image');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('src', '/test.png');
    });

    it('has loading="lazy" by default', () => {
      render(<LazyImage src="/test.jpg" alt="Test" />);

      const img = screen.getByAltText('Test');
      expect(img).toHaveAttribute('loading', 'lazy');
    });

    it('has decoding="async" attribute', () => {
      render(<LazyImage src="/test.jpg" alt="Test" />);

      const img = screen.getByAltText('Test');
      expect(img).toHaveAttribute('decoding', 'async');
    });
  });

  describe('WebP conversion', () => {
    it('converts .jpg to .webp', () => {
      render(<LazyImage src="/photo.jpg" alt="JPG image" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/photo.webp');
    });

    it('converts .jpeg to .webp', () => {
      render(<LazyImage src="/photo.jpeg" alt="JPEG image" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/photo.webp');
    });

    it('converts .png to .webp', () => {
      render(<LazyImage src="/image.png" alt="PNG image" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/image.webp');
    });

    it('handles uppercase extensions', () => {
      render(<LazyImage src="/image.PNG" alt="PNG" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/image.webp');
    });

    it('handles mixed case extensions', () => {
      render(<LazyImage src="/photo.JpG" alt="JPG" />);

      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/photo.webp');
    });
  });

  describe('Priority loading', () => {
    it('uses loading="lazy" when priority is false', () => {
      render(<LazyImage src="/test.jpg" alt="Test" priority={false} />);

      const img = screen.getByAltText('Test');
      expect(img).toHaveAttribute('loading', 'lazy');
    });

    it('uses loading="eager" when priority is true', () => {
      render(<LazyImage src="/test.jpg" alt="Test" priority={true} />);

      const img = screen.getByAltText('Test');
      expect(img).toHaveAttribute('loading', 'eager');
    });
  });

  describe('Props passing', () => {
    it('applies className prop', () => {
      render(<LazyImage src="/test.jpg" alt="Test" className="custom-class" />);

      const img = screen.getByAltText('Test');
      expect(img).toHaveClass('custom-class');
    });

    it('applies width prop', () => {
      render(<LazyImage src="/test.jpg" alt="Test" width={300} />);

      const img = screen.getByAltText('Test');
      expect(img).toHaveAttribute('width', '300');
    });

    it('applies height prop', () => {
      render(<LazyImage src="/test.jpg" alt="Test" height={200} />);

      const img = screen.getByAltText('Test');
      expect(img).toHaveAttribute('height', '200');
    });

    it('applies width and height as strings', () => {
      render(<LazyImage src="/test.jpg" alt="Test" width="100%" height="auto" />);

      const img = screen.getByAltText('Test');
      expect(img).toHaveAttribute('width', '100%');
      expect(img).toHaveAttribute('height', 'auto');
    });

    it('passes additional props to img element', () => {
      render(<LazyImage src="/test.jpg" alt="Test" data-testid="custom-id" title="Custom title" />);

      const img = screen.getByTestId('custom-id');
      expect(img).toHaveAttribute('title', 'Custom title');
    });
  });

  describe('Accessibility', () => {
    it('requires and renders alt attribute', () => {
      render(<LazyImage src="/test.jpg" alt="Descriptive text" />);

      const img = screen.getByAltText('Descriptive text');
      expect(img).toBeInTheDocument();
    });

    it('supports empty alt for decorative images', () => {
      render(<LazyImage src="/decorative.jpg" alt="" />);

      const img = document.querySelector('img[alt=""]');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('alt', '');
    });
  });

  describe('Edge cases', () => {
    it('handles src without image extension', () => {
      render(<LazyImage src="/file.pdf" alt="PDF" />);

      const img = screen.getByAltText('PDF');
      expect(img).toHaveAttribute('src', '/file.pdf');

      // Should not convert non-image to webp
      const source = document.querySelector('source[type="image/webp"]');
      expect(source).toHaveAttribute('srcSet', '/file.pdf');
    });

    it('renders with minimal props', () => {
      render(<LazyImage src="/minimal.jpg" alt="Minimal" />);

      const img = screen.getByAltText('Minimal');
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute('src', '/minimal.jpg');
      expect(img).toHaveAttribute('loading', 'lazy');
      expect(img).toHaveAttribute('decoding', 'async');
    });
  });

  describe('PropTypes', () => {
    it('renders with all required props', () => {
      render(<LazyImage src="/required.jpg" alt="Required" />);

      const img = screen.getByAltText('Required');
      expect(img).toBeInTheDocument();
    });

    it('renders with all optional props', () => {
      render(
        <LazyImage
          src="/full.jpg"
          alt="Full"
          className="full-class"
          width={400}
          height={300}
          priority={true}
        />
      );

      const img = screen.getByAltText('Full');
      expect(img).toBeInTheDocument();
      expect(img).toHaveClass('full-class');
      expect(img).toHaveAttribute('width', '400');
      expect(img).toHaveAttribute('height', '300');
      expect(img).toHaveAttribute('loading', 'eager');
    });
  });

  describe('WebP fallback', () => {
    it('provides fallback to original format when WebP not supported', () => {
      render(<LazyImage src="/image.jpg" alt="Fallback" />);

      const picture = document.querySelector('picture');
      const source = picture.querySelector('source[type="image/webp"]');
      const img = picture.querySelector('img');

      // Picture element provides automatic fallback mechanism
      expect(source).toHaveAttribute('srcSet', '/image.webp');
      expect(img).toHaveAttribute('src', '/image.jpg');
    });
  });
});
