import {
  createWhatsAppLink,
  openWhatsApp,
  createDonationMessage,
  createTeamInquiryMessage,
  createGeneralContactMessage,
  createJoinTeamMessage,
} from './whatsapp';
import logger from './logger';

// Mock window.open
global.open = jest.fn();

// Mock logger
jest.mock('./logger', () => ({
  __esModule: true,
  default: {
    warn: jest.fn(),
    log: jest.fn(),
    error: jest.fn(),
  },
}));

describe('WhatsApp Utils', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe('createWhatsAppLink', () => {
    it('crea un link de WhatsApp válido', () => {
      const link = createWhatsAppLink('Hola mundo');
      expect(link).toContain('https://wa.me/');
      expect(link).toContain('text=Hola%20mundo');
    });

    it('maneja mensajes vacíos', () => {
      const link = createWhatsAppLink('');
      expect(link).toContain('https://wa.me/');
      expect(link).toContain('text=');
    });

    it('codifica caracteres especiales', () => {
      const link = createWhatsAppLink('¡Hola! ¿Cómo estás?');
      expect(link).toContain('https://wa.me/');
      expect(link).toContain('%C2%A1Hola!%20%C2%BFC%C3%B3mo');
    });

    it('maneja valores no-string con warning', () => {
      const link = createWhatsAppLink(null);
      expect(link).toContain('https://wa.me/');
      expect(logger.warn).toHaveBeenCalled();
    });
  });

  describe('openWhatsApp', () => {
    it('abre ventana con link de WhatsApp', () => {
      openWhatsApp('Test message');
      expect(global.open).toHaveBeenCalledTimes(1);
      expect(global.open).toHaveBeenCalledWith(
        expect.stringContaining('https://wa.me/'),
        '_blank',
        'noopener,noreferrer'
      );
    });
  });

  describe('createDonationMessage', () => {
    it('crea mensaje de donación con monto', () => {
      const message = createDonationMessage(1000);
      expect(message).toContain('1000');
      expect(message).toContain('bancar');
    });

    it('incluye nombre de tier cuando se proporciona', () => {
      const message = createDonationMessage(2500, 'El Maestro Asador');
      expect(message).toContain('2500');
      expect(message).toContain('El Maestro Asador');
    });

    it('funciona sin nombre de tier', () => {
      const message = createDonationMessage(5000);
      expect(message).toContain('5000');
      expect(message).not.toContain('undefined');
    });
  });

  describe('createTeamInquiryMessage', () => {
    it('crea mensaje de consulta sobre el equipo', () => {
      const message = createTeamInquiryMessage();
      expect(message).toContain('equipo');
      expect(message.length).toBeGreaterThan(0);
    });

    it('incluye nombre de jugador cuando se proporciona', () => {
      const message = createTeamInquiryMessage('Fede La Muralla');
      expect(message).toContain('Fede La Muralla');
    });
  });

  describe('createGeneralContactMessage', () => {
    it('crea mensaje de contacto general', () => {
      const message = createGeneralContactMessage();
      expect(message).toContain('Hola');
      expect(message.length).toBeGreaterThan(0);
    });
  });

  describe('createJoinTeamMessage', () => {
    it('crea mensaje para unirse al equipo', () => {
      const message = createJoinTeamMessage();
      expect(message).toContain('sumarme');
      expect(message.length).toBeGreaterThan(0);
    });

    it('incluye posición cuando se proporciona', () => {
      const message = createJoinTeamMessage('Arquero');
      expect(message).toContain('Arquero');
    });
  });
});
