export type AuthStore = {
  token: string | null;
  setToken: (token: string) => void;
  clearToken: () => void;
};
