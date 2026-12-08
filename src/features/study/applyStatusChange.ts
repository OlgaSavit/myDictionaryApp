import { Stage, WordStatus } from './types';

export const applyStatusChange = (
  stage: Stage,
  correct: boolean,
  currentStatus: WordStatus,
): WordStatus => {
  if (stage === 'learn') return currentStatus;

  if (stage === 'translate') {
    if (!correct) return 'new';
    if (currentStatus === 'new') return 'translate';
    return currentStatus;
  }

  if (stage === 'write') {
    if (!correct) return 'new';
    return 'write';
  }

  return currentStatus;
};
