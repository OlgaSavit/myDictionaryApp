import { checkWrittenAnswer } from './checkWrittenAnswer';

describe('checkWrittenAnswer', () => {
  it('returns true for exact match', () => {
    expect(checkWrittenAnswer('cat', 'cat')).toBe(true);
  });

  it('is case insensitive', () => {
    expect(checkWrittenAnswer('Cat', 'cat')).toBe(true);
    expect(checkWrittenAnswer('CAT', 'cat')).toBe(true);
  });

  it('ignores leading and trailing whitespace', () => {
    expect(checkWrittenAnswer('  cat  ', 'cat')).toBe(true);
    expect(checkWrittenAnswer('cat', '  cat  ')).toBe(true);
  });

  it('edge case: straight apostrophe matches curly apostrophe', () => {
    expect(checkWrittenAnswer("it's", 'it\u2019s')).toBe(true);
    expect(checkWrittenAnswer('it\u2019s', "it's")).toBe(true);
  });

  it('edge case: empty input returns false', () => {
    expect(checkWrittenAnswer('', 'cat')).toBe(false);
  });

  it('edge case: empty correct answer returns false', () => {
    expect(checkWrittenAnswer('cat', '')).toBe(false);
  });

  it('edge case: both empty returns false', () => {
    expect(checkWrittenAnswer('', '')).toBe(false);
  });

  it('returns false for wrong answer', () => {
    expect(checkWrittenAnswer('dog', 'cat')).toBe(false);
  });
});
