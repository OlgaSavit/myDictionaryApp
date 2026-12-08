import { PROGRESS_STATUS } from '@/constants/status';
import { defaultColors } from '@/theme';

export const PROGRESS_COLORS = {
  [PROGRESS_STATUS.NEW]: defaultColors.red,
  [PROGRESS_STATUS.TRANSLATE]: defaultColors.yellow,
  [PROGRESS_STATUS.WRITE]: defaultColors.blue,
  [PROGRESS_STATUS.DONE]: defaultColors.green,
  [PROGRESS_STATUS.TOTAL]: defaultColors.lightBlue,
  [PROGRESS_STATUS.TESTED]: defaultColors.gray,
} as const;
