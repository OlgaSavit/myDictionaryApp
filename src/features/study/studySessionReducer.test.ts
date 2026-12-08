import { studySessionReducer, initialStudySessionState } from './studySessionReducer';
import { StudySessionState } from './types';

const state = (overrides: Partial<StudySessionState> = {}): StudySessionState => ({
  ...initialStudySessionState,
  ...overrides,
});

describe('studySessionReducer', () => {
  describe('SET_STAGE', () => {
    it('changes stage', () => {
      const result = studySessionReducer(state(), { type: 'SET_STAGE', stage: 'translate' });
      expect(result.stage).toBe('translate');
    });

    it('resets currentIndex to 0', () => {
      const result = studySessionReducer(state({ currentIndex: 5 }), {
        type: 'SET_STAGE',
        stage: 'write',
      });
      expect(result.currentIndex).toBe(0);
    });
  });

  describe('SET_STATUS_FILTER', () => {
    it('changes statusFilter', () => {
      const result = studySessionReducer(state(), { type: 'SET_STATUS_FILTER', filter: 'new' });
      expect(result.statusFilter).toBe('new');
    });

    it('resets currentIndex to 0', () => {
      const result = studySessionReducer(state({ currentIndex: 3 }), {
        type: 'SET_STATUS_FILTER',
        filter: 'done',
      });
      expect(result.currentIndex).toBe(0);
    });
  });

  describe('TOGGLE_FAVORITES', () => {
    it('flips favoritesOnly from false to true', () => {
      const result = studySessionReducer(state({ favoritesOnly: false }), {
        type: 'TOGGLE_FAVORITES',
      });
      expect(result.favoritesOnly).toBe(true);
    });

    it('flips favoritesOnly from true to false', () => {
      const result = studySessionReducer(state({ favoritesOnly: true }), {
        type: 'TOGGLE_FAVORITES',
      });
      expect(result.favoritesOnly).toBe(false);
    });

    it('resets currentIndex to 0', () => {
      const result = studySessionReducer(state({ currentIndex: 4 }), { type: 'TOGGLE_FAVORITES' });
      expect(result.currentIndex).toBe(0);
    });
  });

  describe('GO_NEXT', () => {
    it('increments currentIndex', () => {
      const result = studySessionReducer(state({ currentIndex: 2 }), { type: 'GO_NEXT', total: 5 });
      expect(result.currentIndex).toBe(3);
    });

    it('clamps at total - 1', () => {
      const result = studySessionReducer(state({ currentIndex: 4 }), { type: 'GO_NEXT', total: 5 });
      expect(result.currentIndex).toBe(4);
    });

    it('keeps index at 0 when total is 0', () => {
      const result = studySessionReducer(state({ currentIndex: 0 }), { type: 'GO_NEXT', total: 0 });
      expect(result.currentIndex).toBe(0);
    });
  });

  describe('GO_PREV', () => {
    it('decrements currentIndex', () => {
      const result = studySessionReducer(state({ currentIndex: 3 }), { type: 'GO_PREV' });
      expect(result.currentIndex).toBe(2);
    });

    it('clamps at 0', () => {
      const result = studySessionReducer(state({ currentIndex: 0 }), { type: 'GO_PREV' });
      expect(result.currentIndex).toBe(0);
    });
  });

  describe('RESET_INDEX', () => {
    it('sets currentIndex to 0', () => {
      const result = studySessionReducer(state({ currentIndex: 7 }), { type: 'RESET_INDEX' });
      expect(result.currentIndex).toBe(0);
    });
  });
});
