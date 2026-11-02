import axios from 'axios';

export type AxiosErrorPayload = {
  status: number | undefined;
  errors: Record<string, unknown>;
  message: unknown;
  error: unknown;
};

export const parseAxiosError = (e: unknown): AxiosErrorPayload => {
  if (!axios.isAxiosError(e)) {
    return { status: undefined, errors: {}, message: undefined, error: undefined };
  }

  const raw = e.response?.data;
  const data =
    typeof raw === 'object' && raw !== null ? (raw as Record<string, unknown>) : {};

  const errorsRaw = data.errors;
  const errors =
    typeof errorsRaw === 'object' && errorsRaw !== null
      ? (errorsRaw as Record<string, unknown>)
      : {};

  return {
    status: e.response?.status,
    errors,
    message: data.message,
    error: data.error,
  };
};