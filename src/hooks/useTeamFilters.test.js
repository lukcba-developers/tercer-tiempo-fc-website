import { renderHook } from '@testing-library/react';
import { useTeamFilters } from './useTeamFilters';

describe('useTeamFilters', () => {
  const mockTeamMembers = [
    { id: 1, name: 'Player 1', positionCode: 'GK' },
    { id: 2, name: 'Player 2', positionCode: 'DEF' },
    { id: 3, name: 'Player 3', positionCode: 'MID' },
    { id: 4, name: 'Player 4', positionCode: 'FWD' },
    { id: 5, name: 'Player 5', positionCode: 'GK' },
  ];

  it('should return all members when position is "all"', () => {
    const { result } = renderHook(() => useTeamFilters(mockTeamMembers, 'all'));
    expect(result.current).toEqual(mockTeamMembers);
  });

  it('should filter members by position code', () => {
    const { result } = renderHook(() => useTeamFilters(mockTeamMembers, 'GK'));
    expect(result.current).toHaveLength(2);
    expect(result.current[0].positionCode).toBe('GK');
    expect(result.current[1].positionCode).toBe('GK');
  });

  it('should return empty array for non-existent position', () => {
    const { result } = renderHook(() => useTeamFilters(mockTeamMembers, 'NONEXISTENT'));
    expect(result.current).toHaveLength(0);
  });

  it('should return empty array for invalid input', () => {
    const { result } = renderHook(() => useTeamFilters(null, 'all'));
    expect(result.current).toEqual([]);
  });

  it('should return empty array for non-array input', () => {
    const { result } = renderHook(() => useTeamFilters('not an array', 'all'));
    expect(result.current).toEqual([]);
  });

  it('should memoize results', () => {
    const { result, rerender } = renderHook(
      ({ members, position }) => useTeamFilters(members, position),
      {
        initialProps: { members: mockTeamMembers, position: 'GK' },
      }
    );

    const firstResult = result.current;

    // Rerender with same props
    rerender({ members: mockTeamMembers, position: 'GK' });

    // Should return the same reference (memoized)
    expect(result.current).toBe(firstResult);
  });

  it('should recalculate when position changes', () => {
    const { result, rerender } = renderHook(
      ({ members, position }) => useTeamFilters(members, position),
      {
        initialProps: { members: mockTeamMembers, position: 'GK' },
      }
    );

    expect(result.current).toHaveLength(2);

    rerender({ members: mockTeamMembers, position: 'DEF' });

    expect(result.current).toHaveLength(1);
    expect(result.current[0].positionCode).toBe('DEF');
  });
});
