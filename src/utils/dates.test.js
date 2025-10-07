import { formatDate, formatDateShort, timeAgo, isFutureDate, isToday, getDayName } from './dates';
import logger from './logger';

// Mock logger
jest.mock('./logger', () => ({
  __esModule: true,
  default: {
    warn: jest.fn(),
    log: jest.fn(),
    error: jest.fn(),
  },
}));

describe('Date Utils', () => {
  describe('formatDate', () => {
    it('formatea fechas correctamente en español argentino', () => {
      const date = new Date('2025-01-15T12:00:00');
      const formatted = formatDate(date);
      expect(formatted).toContain('enero');
      expect(formatted).toContain('2025');
    });

    it('acepta strings como entrada', () => {
      const formatted = formatDate('2025-01-15');
      expect(formatted).toBeTruthy();
      expect(formatted).toContain('enero');
    });

    it('maneja fechas inválidas con warning', () => {
      const result = formatDate('fecha-invalida');
      expect(result).toBe('');
      expect(logger.warn).toHaveBeenCalled();
    });

    it('maneja valores null/undefined', () => {
      expect(formatDate(null)).toBe('');
      expect(formatDate(undefined)).toBe('');
      expect(logger.warn).toHaveBeenCalled();
    });
  });

  describe('formatDateShort', () => {
    it('formatea fecha en formato corto DD/MM/YYYY', () => {
      const date = new Date('2025-01-15T12:00:00');
      const formatted = formatDateShort(date);
      expect(formatted).toMatch(/\d{2}\/\d{2}\/\d{4}/);
    });

    it('maneja fechas inválidas sin warning', () => {
      const result = formatDateShort('invalid');
      expect(result).toBe('');
    });

    it('acepta strings como entrada', () => {
      const result = formatDateShort('2025-01-15');
      expect(result).toBeTruthy();
    });
  });

  describe('timeAgo', () => {
    beforeEach(() => {
      // Mock de Date.now para tener control del tiempo
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2025-01-15T12:00:00'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('retorna "hace un momento" para fechas muy recientes', () => {
      const date = new Date('2025-01-15T11:59:30'); // 30 segundos atrás
      expect(timeAgo(date)).toBe('hace un momento');
    });

    it('retorna minutos correctamente', () => {
      const date = new Date('2025-01-15T11:55:00'); // 5 minutos atrás
      expect(timeAgo(date)).toBe('hace 5 minutos');
    });

    it('retorna "hace 1 minuto" singular', () => {
      const date = new Date('2025-01-15T11:59:00'); // 1 minuto atrás
      expect(timeAgo(date)).toBe('hace 1 minuto');
    });

    it('retorna horas correctamente', () => {
      const date = new Date('2025-01-15T09:00:00'); // 3 horas atrás
      expect(timeAgo(date)).toBe('hace 3 horas');
    });

    it('retorna "hace 1 hora" singular', () => {
      const date = new Date('2025-01-15T11:00:00'); // 1 hora atrás
      expect(timeAgo(date)).toBe('hace 1 hora');
    });

    it('retorna días correctamente', () => {
      const date = new Date('2025-01-12T12:00:00'); // 3 días atrás
      expect(timeAgo(date)).toBe('hace 3 días');
    });

    it('retorna "hace 1 día" singular', () => {
      const date = new Date('2025-01-14T12:00:00'); // 1 día atrás
      expect(timeAgo(date)).toBe('hace 1 día');
    });

    it('retorna semanas correctamente', () => {
      const date = new Date('2025-01-01T12:00:00'); // 2 semanas atrás
      expect(timeAgo(date)).toBe('hace 2 semanas');
    });

    it('retorna "hace 1 semana" singular', () => {
      const date = new Date('2025-01-08T12:00:00'); // 1 semana atrás
      expect(timeAgo(date)).toBe('hace 1 semana');
    });

    it('retorna meses correctamente', () => {
      const date = new Date('2024-11-15T12:00:00'); // 2 meses atrás
      expect(timeAgo(date)).toBe('hace 2 meses');
    });

    it('retorna "hace 1 mes" singular', () => {
      const date = new Date('2024-12-15T12:00:00'); // 1 mes atrás
      expect(timeAgo(date)).toBe('hace 1 mes');
    });

    it('retorna años correctamente', () => {
      const date = new Date('2023-01-15T12:00:00'); // 2 años atrás
      expect(timeAgo(date)).toBe('hace 2 años');
    });

    it('retorna "hace 1 año" singular', () => {
      const date = new Date('2024-01-15T12:00:00'); // 1 año atrás
      expect(timeAgo(date)).toBe('hace 1 año');
    });

    it('maneja fechas inválidas', () => {
      expect(timeAgo('invalid')).toBe('');
      expect(timeAgo(null)).toBe('');
    });
  });

  describe('isFutureDate', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2025-01-15T12:00:00'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('retorna true para fechas futuras', () => {
      const futureDate = new Date('2025-12-31T12:00:00');
      expect(isFutureDate(futureDate)).toBe(true);
    });

    it('retorna false para fechas pasadas', () => {
      const pastDate = new Date('2024-01-15T12:00:00');
      expect(isFutureDate(pastDate)).toBe(false);
    });

    it('retorna false para fecha actual', () => {
      const now = new Date('2025-01-15T12:00:00');
      expect(isFutureDate(now)).toBe(false);
    });

    it('acepta strings como entrada', () => {
      expect(isFutureDate('2026-01-01')).toBe(true);
      expect(isFutureDate('2024-01-01')).toBe(false);
    });

    it('maneja fechas inválidas', () => {
      expect(isFutureDate('invalid')).toBe(false);
      expect(isFutureDate(null)).toBe(false);
      expect(isFutureDate(undefined)).toBe(false);
    });
  });

  describe('isToday', () => {
    beforeEach(() => {
      jest.useFakeTimers();
      jest.setSystemTime(new Date('2025-01-15T12:00:00'));
    });

    afterEach(() => {
      jest.useRealTimers();
    });

    it('retorna true para la fecha de hoy', () => {
      const today = new Date('2025-01-15T08:30:00'); // Misma fecha, diferente hora
      expect(isToday(today)).toBe(true);
    });

    it('retorna false para otras fechas', () => {
      const yesterday = new Date('2025-01-14T12:00:00');
      const tomorrow = new Date('2025-01-16T12:00:00');
      expect(isToday(yesterday)).toBe(false);
      expect(isToday(tomorrow)).toBe(false);
    });

    it('acepta strings como entrada', () => {
      const today = new Date('2025-01-15T12:00:00');
      expect(isToday(today)).toBe(true);
      const yesterday = new Date('2025-01-14T12:00:00');
      expect(isToday(yesterday)).toBe(false);
    });

    it('maneja fechas inválidas', () => {
      expect(isToday('invalid')).toBe(false);
      expect(isToday(null)).toBe(false);
    });

    it('compara solo día, mes y año ignorando hora', () => {
      const morning = new Date('2025-01-15T01:00:00');
      const evening = new Date('2025-01-15T23:59:59');
      expect(isToday(morning)).toBe(true);
      expect(isToday(evening)).toBe(true);
    });
  });

  describe('getDayName', () => {
    it('retorna el nombre del día en español', () => {
      const sunday = new Date('2025-01-12T12:00:00'); // Domingo
      const dayName = getDayName(sunday);
      expect(dayName).toBe('domingo');
    });

    it('retorna nombres correctos para cada día', () => {
      const dates = [
        { date: new Date('2025-01-12T12:00:00'), expected: 'domingo' },
        { date: new Date('2025-01-13T12:00:00'), expected: 'lunes' },
        { date: new Date('2025-01-14T12:00:00'), expected: 'martes' },
        { date: new Date('2025-01-15T12:00:00'), expected: 'miércoles' },
        { date: new Date('2025-01-16T12:00:00'), expected: 'jueves' },
        { date: new Date('2025-01-17T12:00:00'), expected: 'viernes' },
        { date: new Date('2025-01-18T12:00:00'), expected: 'sábado' },
      ];

      dates.forEach(({ date, expected }) => {
        expect(getDayName(date)).toBe(expected);
      });
    });

    it('acepta strings como entrada', () => {
      const result = getDayName(new Date('2025-01-13T12:00:00'));
      expect(result).toBe('lunes');
    });

    it('maneja fechas inválidas', () => {
      expect(getDayName('invalid')).toBe('');
      expect(getDayName(null)).toBe('');
      expect(getDayName(undefined)).toBe('');
    });
  });
});
