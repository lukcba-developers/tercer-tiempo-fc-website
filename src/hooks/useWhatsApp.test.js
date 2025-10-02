import { renderHook, act } from '@testing-library/react';
import { useWhatsApp } from './useWhatsApp';
import * as whatsappUtils from '../utils/whatsapp';

// Mock de las utilidades de WhatsApp
jest.mock('../utils/whatsapp');

describe('useWhatsApp', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Setup mocks con implementaciones
    whatsappUtils.createDonationMessage.mockImplementation(
      (amount, tierName) => `Donación: $${amount} - ${tierName}`
    );
    whatsappUtils.createTeamInquiryMessage.mockImplementation(
      (playerName) => `Consulta sobre: ${playerName}`
    );
    whatsappUtils.createGeneralContactMessage.mockImplementation(() => 'Consulta general');
    whatsappUtils.createJoinTeamMessage.mockImplementation(
      (position) => `Unirse como: ${position}`
    );
  });

  it('debe retornar todas las funciones de WhatsApp', () => {
    const { result } = renderHook(() => useWhatsApp());

    expect(result.current).toHaveProperty('sendMessage');
    expect(result.current).toHaveProperty('sendDonationMessage');
    expect(result.current).toHaveProperty('sendTeamInquiry');
    expect(result.current).toHaveProperty('sendGeneralContact');
    expect(result.current).toHaveProperty('sendJoinTeamMessage');
  });

  describe('sendMessage', () => {
    it('debe enviar mensaje genérico', () => {
      const { result } = renderHook(() => useWhatsApp());

      act(() => {
        result.current.sendMessage('Hola mundo');
      });

      expect(whatsappUtils.openWhatsApp).toHaveBeenCalledWith('Hola mundo');
      expect(whatsappUtils.openWhatsApp).toHaveBeenCalledTimes(1);
    });

    it('debe ser una función estable (memoizada)', () => {
      const { result, rerender } = renderHook(() => useWhatsApp());
      const firstSendMessage = result.current.sendMessage;

      rerender();

      expect(result.current.sendMessage).toBe(firstSendMessage);
    });
  });

  describe('sendDonationMessage', () => {
    it('debe enviar mensaje de donación con monto y tier', () => {
      const { result } = renderHook(() => useWhatsApp());

      act(() => {
        result.current.sendDonationMessage(2500, 'El Maestro Asador');
      });

      expect(whatsappUtils.createDonationMessage).toHaveBeenCalledWith(2500, 'El Maestro Asador');
      expect(whatsappUtils.openWhatsApp).toHaveBeenCalledWith(
        'Donación: $2500 - El Maestro Asador'
      );
    });

    it('debe enviar mensaje de donación solo con monto', () => {
      const { result } = renderHook(() => useWhatsApp());

      act(() => {
        result.current.sendDonationMessage(1000);
      });

      expect(whatsappUtils.createDonationMessage).toHaveBeenCalledWith(1000, '');
      expect(whatsappUtils.openWhatsApp).toHaveBeenCalled();
    });

    it('debe ser una función estable (memoizada)', () => {
      const { result, rerender } = renderHook(() => useWhatsApp());
      const firstFunction = result.current.sendDonationMessage;

      rerender();

      expect(result.current.sendDonationMessage).toBe(firstFunction);
    });
  });

  describe('sendTeamInquiry', () => {
    it('debe enviar consulta sobre jugador específico', () => {
      const { result } = renderHook(() => useWhatsApp());

      act(() => {
        result.current.sendTeamInquiry('Fede La Muralla');
      });

      expect(whatsappUtils.createTeamInquiryMessage).toHaveBeenCalledWith('Fede La Muralla');
      expect(whatsappUtils.openWhatsApp).toHaveBeenCalledWith('Consulta sobre: Fede La Muralla');
    });

    it('debe enviar consulta general del equipo sin nombre de jugador', () => {
      const { result } = renderHook(() => useWhatsApp());

      act(() => {
        result.current.sendTeamInquiry();
      });

      expect(whatsappUtils.createTeamInquiryMessage).toHaveBeenCalledWith('');
      expect(whatsappUtils.openWhatsApp).toHaveBeenCalled();
    });

    it('debe ser una función estable (memoizada)', () => {
      const { result, rerender } = renderHook(() => useWhatsApp());
      const firstFunction = result.current.sendTeamInquiry;

      rerender();

      expect(result.current.sendTeamInquiry).toBe(firstFunction);
    });
  });

  describe('sendGeneralContact', () => {
    it('debe enviar mensaje de contacto general', () => {
      const { result } = renderHook(() => useWhatsApp());

      act(() => {
        result.current.sendGeneralContact();
      });

      expect(whatsappUtils.createGeneralContactMessage).toHaveBeenCalled();
      expect(whatsappUtils.openWhatsApp).toHaveBeenCalledWith('Consulta general');
    });

    it('debe ser una función estable (memoizada)', () => {
      const { result, rerender } = renderHook(() => useWhatsApp());
      const firstFunction = result.current.sendGeneralContact;

      rerender();

      expect(result.current.sendGeneralContact).toBe(firstFunction);
    });
  });

  describe('sendJoinTeamMessage', () => {
    it('debe enviar mensaje para unirse con posición específica', () => {
      const { result } = renderHook(() => useWhatsApp());

      act(() => {
        result.current.sendJoinTeamMessage('Arquero');
      });

      expect(whatsappUtils.createJoinTeamMessage).toHaveBeenCalledWith('Arquero');
      expect(whatsappUtils.openWhatsApp).toHaveBeenCalledWith('Unirse como: Arquero');
    });

    it('debe enviar mensaje para unirse sin posición', () => {
      const { result } = renderHook(() => useWhatsApp());

      act(() => {
        result.current.sendJoinTeamMessage();
      });

      expect(whatsappUtils.createJoinTeamMessage).toHaveBeenCalledWith('');
      expect(whatsappUtils.openWhatsApp).toHaveBeenCalled();
    });

    it('debe ser una función estable (memoizada)', () => {
      const { result, rerender } = renderHook(() => useWhatsApp());
      const firstFunction = result.current.sendJoinTeamMessage;

      rerender();

      expect(result.current.sendJoinTeamMessage).toBe(firstFunction);
    });
  });

  describe('integración - múltiples llamadas', () => {
    it('debe permitir múltiples llamadas en secuencia', () => {
      const { result } = renderHook(() => useWhatsApp());

      act(() => {
        result.current.sendMessage('Test 1');
        result.current.sendDonationMessage(1000);
        result.current.sendGeneralContact();
      });

      expect(whatsappUtils.openWhatsApp).toHaveBeenCalledTimes(3);
    });

    it('no debe crear nuevas funciones en re-renders', () => {
      const { result, rerender } = renderHook(() => useWhatsApp());

      const functions = {
        sendMessage: result.current.sendMessage,
        sendDonationMessage: result.current.sendDonationMessage,
        sendTeamInquiry: result.current.sendTeamInquiry,
        sendGeneralContact: result.current.sendGeneralContact,
        sendJoinTeamMessage: result.current.sendJoinTeamMessage,
      };

      // Re-render múltiples veces
      rerender();
      rerender();
      rerender();

      // Todas las funciones deben mantener la misma referencia
      expect(result.current.sendMessage).toBe(functions.sendMessage);
      expect(result.current.sendDonationMessage).toBe(functions.sendDonationMessage);
      expect(result.current.sendTeamInquiry).toBe(functions.sendTeamInquiry);
      expect(result.current.sendGeneralContact).toBe(functions.sendGeneralContact);
      expect(result.current.sendJoinTeamMessage).toBe(functions.sendJoinTeamMessage);
    });
  });
});
