import {
  isValidEmail,
  isValidPhone,
  isNotEmpty,
  hasMinLength,
  hasMaxLength,
  isNumber,
  isInRange,
  validateContactForm,
  validateDonationAmount,
  sanitizeInput,
} from './validation';

describe('validation utils', () => {
  describe('isValidEmail', () => {
    it('should validate correct email formats', () => {
      expect(isValidEmail('test@example.com')).toBe(true);
      expect(isValidEmail('user.name@domain.com')).toBe(true);
      expect(isValidEmail('user+tag@example.co.uk')).toBe(true);
    });

    it('should reject invalid email formats', () => {
      expect(isValidEmail('invalid email')).toBe(false);
      expect(isValidEmail('@example.com')).toBe(false);
      expect(isValidEmail('user@')).toBe(false);
      expect(isValidEmail('user@.com')).toBe(false);
      expect(isValidEmail(null)).toBe(false);
      expect(isValidEmail(undefined)).toBe(false);
    });
  });

  describe('isValidPhone', () => {
    it('should validate Argentine phone numbers', () => {
      expect(isValidPhone('351 234 5678')).toBe(true);
      expect(isValidPhone('3512345678')).toBe(true);
      expect(isValidPhone('+54 9 351 234 5678')).toBe(true);
      expect(isValidPhone('351 234-5678')).toBe(true);
    });

    it('should reject invalid phone formats', () => {
      expect(isValidPhone('12345')).toBe(false);
      expect(isValidPhone('abc def')).toBe(false);
      expect(isValidPhone(null)).toBe(false);
    });
  });

  describe('isNotEmpty', () => {
    it('should return true for non-empty strings', () => {
      expect(isNotEmpty('hello')).toBe(true);
      expect(isNotEmpty('  hello  ')).toBe(true);
    });

    it('should return false for empty strings', () => {
      expect(isNotEmpty('')).toBe(false);
      expect(isNotEmpty('   ')).toBe(false);
      expect(isNotEmpty(null)).toBe(false);
    });
  });

  describe('hasMinLength', () => {
    it('should validate minimum length', () => {
      expect(hasMinLength('hello', 3)).toBe(true);
      expect(hasMinLength('hello', 5)).toBe(true);
      expect(hasMinLength('hello', 6)).toBe(false);
    });
  });

  describe('hasMaxLength', () => {
    it('should validate maximum length', () => {
      expect(hasMaxLength('hello', 10)).toBe(true);
      expect(hasMaxLength('hello', 5)).toBe(true);
      expect(hasMaxLength('hello', 3)).toBe(false);
    });
  });

  describe('isNumber', () => {
    it('should validate numbers', () => {
      expect(isNumber(123)).toBe(true);
      expect(isNumber('456')).toBe(true);
      expect(isNumber(0)).toBe(true);
      expect(isNumber(-123)).toBe(true);
      expect(isNumber(123.45)).toBe(true);
    });

    it('should reject non-numbers', () => {
      expect(isNumber('abc')).toBe(false);
      expect(isNumber(null)).toBe(false);
      expect(isNumber(undefined)).toBe(false);
      expect(isNumber(NaN)).toBe(false);
    });
  });

  describe('isInRange', () => {
    it('should validate numbers in range', () => {
      expect(isInRange(5, 1, 10)).toBe(true);
      expect(isInRange(1, 1, 10)).toBe(true);
      expect(isInRange(10, 1, 10)).toBe(true);
    });

    it('should reject numbers out of range', () => {
      expect(isInRange(0, 1, 10)).toBe(false);
      expect(isInRange(11, 1, 10)).toBe(false);
      expect(isInRange(-5, 1, 10)).toBe(false);
    });
  });

  describe('validateContactForm', () => {
    it('should validate correct form data', () => {
      const formData = {
        name: 'Juan Pérez',
        email: 'juan@example.com',
        message: 'Hola, me gustaría saber más',
      };
      const result = validateContactForm(formData);
      expect(result.isValid).toBe(true);
      expect(result.errors).toEqual({});
    });

    it('should reject invalid form data', () => {
      const formData = {
        name: 'J',
        email: 'invalid',
        message: 'short',
      };
      const result = validateContactForm(formData);
      expect(result.isValid).toBe(false);
      expect(result.errors.name).toBeDefined();
      expect(result.errors.email).toBeDefined();
      expect(result.errors.message).toBeDefined();
    });

    it('should require all fields', () => {
      const formData = {
        name: '',
        email: '',
        message: '',
      };
      const result = validateContactForm(formData);
      expect(result.isValid).toBe(false);
      expect(Object.keys(result.errors).length).toBe(3);
    });
  });

  describe('validateDonationAmount', () => {
    it('should validate correct donation amounts', () => {
      expect(validateDonationAmount(100).isValid).toBe(true);
      expect(validateDonationAmount(5000).isValid).toBe(true);
      expect(validateDonationAmount(1000000).isValid).toBe(true);
    });

    it('should reject amounts below minimum', () => {
      const result = validateDonationAmount(50);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('mínimo');
    });

    it('should reject amounts above maximum', () => {
      const result = validateDonationAmount(2000000);
      expect(result.isValid).toBe(false);
      expect(result.error).toContain('máximo');
    });

    it('should reject non-numeric values', () => {
      const result = validateDonationAmount('abc');
      expect(result.isValid).toBe(false);
    });
  });

  describe('sanitizeInput', () => {
    it('should remove dangerous characters', () => {
      expect(sanitizeInput('<script>alert("xss")</script>')).toBe('scriptalert("xss")/script');
      expect(sanitizeInput('Hello <world>')).toBe('Hello world');
    });

    it('should trim whitespace', () => {
      expect(sanitizeInput('  hello  ')).toBe('hello');
    });

    it('should handle non-string inputs', () => {
      expect(sanitizeInput(null)).toBe('');
      expect(sanitizeInput(undefined)).toBe('');
      expect(sanitizeInput(123)).toBe('');
    });
  });
});
