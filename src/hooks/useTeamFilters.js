import { useMemo } from 'react';
import logger from '../utils/logger';

/**
 * Custom hook for filtering team members
 * @param {Array} teamMembers - Array of team member objects
 * @param {string} selectedPosition - Selected position code ('all', 'GK', 'DEF', 'MID', 'FWD')
 * @returns {Array} Filtered team members
 */
export const useTeamFilters = (teamMembers, selectedPosition) => {
  return useMemo(() => {
    if (!Array.isArray(teamMembers)) {
      logger.warn('useTeamFilters: teamMembers must be an array');
      return [];
    }

    if (selectedPosition === 'all') {
      return teamMembers;
    }

    return teamMembers.filter((member) => member.positionCode === selectedPosition);
  }, [teamMembers, selectedPosition]);
};
