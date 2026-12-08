import axios from 'axios';
import { getErrorMessage } from './getErrorMessage';
import { parseAxiosError } from './parseAxiosError';

export const toErrorMessage = (e: unknown): string => {
  const { message, error } = parseAxiosError(e);
  return (
    getErrorMessage(message) ??
    getErrorMessage(error) ??
    (axios.isAxiosError(e) && !e.response && typeof e.message === 'string'
      ? e.message
      : undefined) ??
    'An unknown error occurred'
  );
};
