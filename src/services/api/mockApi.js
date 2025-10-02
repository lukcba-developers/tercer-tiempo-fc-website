import { teamMembers } from '../../data/team';
import { sponsors } from '../../data/sponsors';
import { news } from '../../data/news';

/**
 * Simulates network delay
 * @param {number} ms - Milliseconds to delay
 * @returns {Promise}
 */
const delay = (ms = 300) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Mock API for data fetching
 * Simulates a real API with delays and error handling
 */
class MockAPI {
  /**
   * Get all team members with optional filters
   * @param {Object} filters - Filter options
   * @returns {Promise<Object>}
   */
  async getTeamMembers(filters = {}) {
    await delay(300);

    try {
      let members = [...teamMembers];

      // Filter by position
      if (filters.position && filters.position !== 'all') {
        members = members.filter((m) => m.positionCode === filters.position);
      }

      // Filter by status
      if (filters.status) {
        members = members.filter((m) => m.status === filters.status);
      }

      // Sort
      if (filters.sortBy) {
        members.sort((a, b) => {
          if (filters.sortBy === 'age') {
            return filters.sortOrder === 'desc' ? b.age - a.age : a.age - b.age;
          }
          if (filters.sortBy === 'name') {
            return filters.sortOrder === 'desc'
              ? b.name.localeCompare(a.name)
              : a.name.localeCompare(b.name);
          }
          return 0;
        });
      }

      return {
        success: true,
        data: members,
        total: members.length,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        data: [],
      };
    }
  }

  /**
   * Get a single player by ID
   * @param {number} id - Player ID
   * @returns {Promise<Object>}
   */
  async getPlayerById(id) {
    await delay(200);

    const player = teamMembers.find((m) => m.id === id);

    if (!player) {
      return {
        success: false,
        error: `Player with id ${id} not found`,
        data: null,
      };
    }

    return {
      success: true,
      data: player,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Get news articles with optional filters
   * @param {Object} filters - Filter options
   * @returns {Promise<Object>}
   */
  async getNews(filters = {}) {
    await delay(300);

    try {
      let articles = [...news];

      // Filter by category
      if (filters.category) {
        articles = articles.filter((a) => a.category === filters.category);
      }

      // Filter featured only
      if (filters.featured) {
        articles = articles.filter((a) => a.featured);
      }

      // Limit results
      if (filters.limit) {
        articles = articles.slice(0, filters.limit);
      }

      return {
        success: true,
        data: articles,
        total: articles.length,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        data: [],
      };
    }
  }

  /**
   * Get a single news article by ID
   * @param {number} id - Article ID
   * @returns {Promise<Object>}
   */
  async getNewsById(id) {
    await delay(200);

    const article = news.find((n) => n.id === id);

    if (!article) {
      return {
        success: false,
        error: `Article with id ${id} not found`,
        data: null,
      };
    }

    return {
      success: true,
      data: article,
      timestamp: new Date().toISOString(),
    };
  }

  /**
   * Get sponsors with optional filters
   * @param {Object} filters - Filter options
   * @returns {Promise<Object>}
   */
  async getSponsors(filters = {}) {
    await delay(200);

    try {
      let filteredSponsors = [...sponsors];

      // Filter by type
      if (filters.type) {
        filteredSponsors = filteredSponsors.filter((s) => s.type === filters.type);
      }

      // Filter by category
      if (filters.category) {
        filteredSponsors = filteredSponsors.filter((s) => s.category === filters.category);
      }

      return {
        success: true,
        data: filteredSponsors,
        total: filteredSponsors.length,
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
        data: [],
      };
    }
  }

  /**
   * Submit a donation (simulated)
   * @param {Object} donationData - Donation information
   * @returns {Promise<Object>}
   */
  async submitDonation(donationData) {
    await delay(500);

    try {
      // Validate amount
      if (!donationData.amount || donationData.amount < 100) {
        return {
          success: false,
          error: 'Monto mínimo: $100',
        };
      }

      // Simulate successful donation
      return {
        success: true,
        transactionId: `TX-${Date.now()}`,
        message: '¡Gracias por tu donación! El equipo te agradece.',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Submit contact form (simulated)
   * @param {Object} contactData - Contact form data
   * @returns {Promise<Object>}
   */
  async submitContactForm(contactData) {
    await delay(500);

    try {
      // Validate required fields
      if (!contactData.name || !contactData.email || !contactData.message) {
        return {
          success: false,
          error: 'Todos los campos son requeridos',
        };
      }

      // Simulate successful submission
      return {
        success: true,
        message: '¡Gracias por tu mensaje! Te contactaremos pronto.',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }

  /**
   * Subscribe to newsletter (simulated)
   * @param {string} email - Email address
   * @returns {Promise<Object>}
   */
  async subscribeNewsletter(email) {
    await delay(400);

    try {
      // Validate email
      if (!email || !email.includes('@')) {
        return {
          success: false,
          error: 'Email inválido',
        };
      }

      return {
        success: true,
        message: '¡Te suscribiste! Recibirás las novedades del equipo.',
        timestamp: new Date().toISOString(),
      };
    } catch (error) {
      return {
        success: false,
        error: error.message,
      };
    }
  }
}

// Create and export singleton instance
export const mockApi = new MockAPI();
export default mockApi;
