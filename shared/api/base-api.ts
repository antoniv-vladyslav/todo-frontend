import {
  createApi,
  fetchBaseQuery,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from '../config/api';
import { authStorage, type AuthTokens } from '../lib/auth-storage';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: API_BASE_URL,
  prepareHeaders: (headers) => {
    if (!headers.has('authorization')) {
      const token = authStorage.getAccessToken();
      if (token) {
        headers.set('authorization', `Bearer ${token}`);
      }
    }
    return headers;
  },
});

type RawBaseQueryResult = Awaited<ReturnType<typeof rawBaseQuery>>;

let refreshRequest: Promise<RawBaseQueryResult> | null = null;

const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status !== 401) {
    return result;
  }

  const refreshToken = authStorage.getRefreshToken();
  if (!refreshToken) {
    api.dispatch({ type: 'auth/loggedOut' });
    return result;
  }

  let request = refreshRequest;
  if (!request) {
    request = Promise.resolve(
      rawBaseQuery(
        {
          url: '/auth/refresh',
          method: 'POST',
          headers: { authorization: `Bearer ${refreshToken}` },
        },
        api,
        extraOptions,
      ),
    ).then((refreshResult) => {
      refreshRequest = null;
      return refreshResult;
    });
    refreshRequest = request;
  }

  const refreshResult = await request;

  if (refreshResult.data) {
    authStorage.setTokens(refreshResult.data as AuthTokens);
    result = await rawBaseQuery(args, api, extraOptions);
  } else {
    authStorage.clear();
    api.dispatch({ type: 'auth/loggedOut' });
  }

  return result;
};

export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: ['Lists', 'List', 'Tasks', 'Members'],
  endpoints: () => ({}),
});
