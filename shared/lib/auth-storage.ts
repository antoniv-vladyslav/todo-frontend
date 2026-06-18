const ACCESS_TOKEN_KEY = 'todo.accessToken';
const REFRESH_TOKEN_KEY = 'todo.refreshToken';

const isBrowser = typeof window !== 'undefined';

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export const authStorage = {
  getAccessToken(): string | null {
    return isBrowser ? window.localStorage.getItem(ACCESS_TOKEN_KEY) : null;
  },

  getRefreshToken(): string | null {
    return isBrowser ? window.localStorage.getItem(REFRESH_TOKEN_KEY) : null;
  },

  setTokens(tokens: AuthTokens): void {
    if (!isBrowser) return;
    window.localStorage.setItem(ACCESS_TOKEN_KEY, tokens.accessToken);
    window.localStorage.setItem(REFRESH_TOKEN_KEY, tokens.refreshToken);
  },

  clear(): void {
    if (!isBrowser) return;
    window.localStorage.removeItem(ACCESS_TOKEN_KEY);
    window.localStorage.removeItem(REFRESH_TOKEN_KEY);
  },
};
