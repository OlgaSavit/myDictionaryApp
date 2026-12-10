import { CHANGEABLE_STATUSES } from '@/constants/status';

export type Stage = 'learn' | 'translate' | 'write';

export type WordStatus = (typeof CHANGEABLE_STATUSES)[number];

export type StatusFilter = 'all' | WordStatus;

export type StudySessionState = {
  stage: Stage;
  statusFilter: StatusFilter;
  favoritesOnly: boolean;
  currentIndex: number;
};

export type StudySessionAction =
  | { type: 'SET_STAGE'; stage: Stage }
  | { type: 'SET_STATUS_FILTER'; filter: StatusFilter }
  | { type: 'TOGGLE_FAVORITES' }
  | { type: 'GO_NEXT'; total: number }
  | { type: 'GO_PREV' }
  | { type: 'RESET_INDEX' };

export const isWordStatus = (value: string): value is WordStatus =>
  (CHANGEABLE_STATUSES as readonly string[]).includes(value);
