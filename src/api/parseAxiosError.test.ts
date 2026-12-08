import axios from 'axios';
import { parseAxiosError } from './parseAxiosError';

const makeAxiosError = (status: number, data: unknown) => {
  const err = new axios.AxiosError('Request failed');
  err.response = { status, data, headers: {}, config: {} as never, statusText: '' };
  return err;
};

describe('parseAxiosError', () => {
  it('returns status and flat error fields from an axios error', () => {
    const result = parseAxiosError(
      makeAxiosError(422, { message: 'Invalid input', error: 'Unprocessable' }),
    );
    expect(result.status).toBe(422);
    expect(result.message).toBe('Invalid input');
    expect(result.error).toBe('Unprocessable');
    expect(result.errors).toEqual({});
  });

  it('returns nested errors object', () => {
    const result = parseAxiosError(
      makeAxiosError(422, { errors: { email: 'Already taken', password: ['Too short'] } }),
    );
    expect(result.errors).toEqual({ email: 'Already taken', password: ['Too short'] });
  });

  it('returns empty errors when errors field is not an object', () => {
    const result = parseAxiosError(makeAxiosError(500, { errors: 'bad' }));
    expect(result.errors).toEqual({});
  });

  it('returns empty payload when response data is not an object', () => {
    const result = parseAxiosError(makeAxiosError(500, 'Internal Server Error'));
    expect(result.status).toBe(500);
    expect(result.errors).toEqual({});
    expect(result.message).toBeUndefined();
    expect(result.error).toBeUndefined();
  });

  it('returns undefined status when response is absent', () => {
    const err = new axios.AxiosError('Network Error');
    const result = parseAxiosError(err);
    expect(result.status).toBeUndefined();
    expect(result.errors).toEqual({});
  });

  it('returns all-empty payload for non-axios errors', () => {
    expect(parseAxiosError(new Error('something'))).toEqual({
      status: undefined,
      errors: {},
      message: undefined,
      error: undefined,
    });
  });

  it('returns all-empty payload for thrown strings', () => {
    expect(parseAxiosError('oops')).toEqual({
      status: undefined,
      errors: {},
      message: undefined,
      error: undefined,
    });
  });
});
