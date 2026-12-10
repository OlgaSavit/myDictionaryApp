import { getErrorMessage } from './getErrorMessage';

describe('getErrorMessage', () => {
  it('returns the string when value is a string', () => {
    expect(getErrorMessage('something went wrong')).toBe('something went wrong');
  });

  it('returns an empty string when value is an empty string', () => {
    expect(getErrorMessage('')).toBe('');
  });

  it('returns the first element when value is a string array', () => {
    expect(getErrorMessage(['first error', 'second error'])).toBe('first error');
  });

  it('returns the first element when value is a single-element string array', () => {
    expect(getErrorMessage(['only error'])).toBe('only error');
  });

  it('returns undefined when value is undefined', () => {
    expect(getErrorMessage(undefined)).toBeUndefined();
  });

  it('returns undefined when value is null', () => {
    expect(getErrorMessage(null)).toBeUndefined();
  });

  it('returns undefined when value is a number', () => {
    expect(getErrorMessage(42)).toBeUndefined();
  });

  it('returns undefined when value is an object', () => {
    expect(getErrorMessage({ message: 'error' })).toBeUndefined();
  });

  it('returns undefined when value is an empty array', () => {
    expect(getErrorMessage([])).toBeUndefined();
  });

  it('returns undefined when value is an array whose first element is not a string', () => {
    expect(getErrorMessage([42, 'second'])).toBeUndefined();
  });
});
