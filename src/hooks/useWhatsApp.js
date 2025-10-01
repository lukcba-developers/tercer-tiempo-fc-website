import { useCallback } from 'react';
import {
  openWhatsApp,
  createDonationMessage,
  createTeamInquiryMessage,
  createGeneralContactMessage,
  createJoinTeamMessage,
} from '../utils/whatsapp';

/**
 * Custom hook for WhatsApp interactions
 * @returns {Object} WhatsApp utilities
 */
export const useWhatsApp = () => {
  /**
   * Send a generic WhatsApp message
   */
  const sendMessage = useCallback((message) => {
    openWhatsApp(message);
  }, []);

  /**
   * Send a donation message
   */
  const sendDonationMessage = useCallback((amount, tierName = '') => {
    const message = createDonationMessage(amount, tierName);
    openWhatsApp(message);
  }, []);

  /**
   * Send a team inquiry message
   */
  const sendTeamInquiry = useCallback((playerName = '') => {
    const message = createTeamInquiryMessage(playerName);
    openWhatsApp(message);
  }, []);

  /**
   * Send a general contact message
   */
  const sendGeneralContact = useCallback(() => {
    const message = createGeneralContactMessage();
    openWhatsApp(message);
  }, []);

  /**
   * Send a join team message
   */
  const sendJoinTeamMessage = useCallback((position = '') => {
    const message = createJoinTeamMessage(position);
    openWhatsApp(message);
  }, []);

  return {
    sendMessage,
    sendDonationMessage,
    sendTeamInquiry,
    sendGeneralContact,
    sendJoinTeamMessage,
  };
};
