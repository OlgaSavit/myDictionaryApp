import type { InternalAxiosRequestConfig, AxiosResponse } from 'axios';
import type { ReactotronReactNative } from 'reactotron-react-native';

type HttpErrorLike = {
  response?: { status?: number; data?: unknown };
  config?: { url?: string };
};

// Dynamic require keeps reactotron-react-native out of production bundles.
// Metro replaces __DEV__ at build time and removes the false branch entirely,
// so the package is never bundled in production.
// eslint-disable-next-line @typescript-eslint/no-require-imports
const reactotron: ReactotronReactNative | null = __DEV__
  ? require('reactotron-react-native').default
  : null;
if (reactotron !== null) {
  reactotron.configure({ name: 'MyDictionaryApp' }).useReactNative().connect();
}

export function logHttpRequest(config: InternalAxiosRequestConfig): void {
  if (!__DEV__ || !reactotron) return;
  reactotron.display({
    name: 'HTTP Request',
    preview: `${config.method?.toUpperCase()} ${config.url}`,
    value: { url: config.url, method: config.method, data: config.data, params: config.params },
  });
}

export function logHttpResponse(response: AxiosResponse): void {
  if (!__DEV__ || !reactotron) return;
  reactotron.display({
    name: 'HTTP Response',
    preview: `${response.status} ${response.config.url}`,
    value: response.data,
  });
}

export function logHttpError(error: HttpErrorLike): void {
  if (!__DEV__ || !reactotron) return;
  reactotron.display({
    name: 'HTTP Error',
    preview: `${error.response?.status} ${error.config?.url}`,
    value: error.response?.data,
    important: true,
  });
}

export function logStoreChange(
  storeName: string,
  prev: unknown,
  next: unknown,
  changedKeys: string,
): void {
  if (!__DEV__ || !reactotron) return;
  reactotron.display({
    name: `STORE / ${storeName}`,
    preview: changedKeys,
    value: { prev, next },
  });
}
