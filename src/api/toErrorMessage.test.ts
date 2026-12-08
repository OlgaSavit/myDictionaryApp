import axios from 'axios';
import { toErrorMessage } from './toErrorMessage';

const makeServerError = (status: number, data: unknown) => {
  const err = new axios.AxiosError('Request failed');
  err.response = { status, data, headers: {}, config: {} as never, statusText: '' };
  return err;
};

const makeNetworkError = (msg: string) => new axios.AxiosError(msg);

describe('toErrorMessage', () => {
  it('returns message field from server response', () => {
    expect(toErrorMessage(makeServerError(422, { message: 'Email taken' }))).toBe('Email taken');
  });

  it('returns error field when message is absent', () => {
    expect(toErrorMessage(makeServerError(400, { error: 'Bad request' }))).toBe('Bad request');
  });

  it('returns message over error when both are present', () => {
    expect(
      toErrorMessage(makeServerError(422, { message: 'Invalid', error: 'Unprocessable' })),
    ).toBe('Invalid');
  });

  it('returns e.message for network errors (no response)', () => {
    expect(toErrorMessage(makeNetworkError('Network Error'))).toBe('Network Error');
  });

  it('returns fallback for non-axios errors', () => {
    expect(toErrorMessage(new Error('something'))).toBe('An unknown error occurred');
  });

  it('returns fallback for thrown primitives', () => {
    expect(toErrorMessage('oops')).toBe('An unknown error occurred');
  });
});
