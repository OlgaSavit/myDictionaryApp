const CURLY_APOSTROPHE = '\u2019';
const STRAIGHT_APOSTROPHE = '\u0027';

const normalize = (value: string): string =>
  value.trim().toLowerCase().replaceAll(CURLY_APOSTROPHE, STRAIGHT_APOSTROPHE);

export const checkWrittenAnswer = (input: string, correct: string): boolean => {
  if (!input || !correct) return false;
  return normalize(input) === normalize(correct);
};
