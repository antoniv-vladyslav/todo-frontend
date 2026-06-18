import { createSlice } from '@reduxjs/toolkit';
import type { User } from '@/entities/user/model/types';
import { authApi } from '../api/auth-api';

type AuthStatus = 'idle' | 'authenticated' | 'unauthenticated';

export interface AuthState {
  user: User | null;
  status: AuthStatus;
}

export interface WithAuthState {
  auth: AuthState;
}

const initialState: AuthState = {
  user: null,
  status: 'idle',
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    loggedOut(state) {
      state.user = null;
      state.status = 'unauthenticated';
    },
  },
  extraReducers: (builder) => {
    builder
      .addMatcher(
        authApi.endpoints.login.matchFulfilled,
        (state, { payload }) => {
          state.user = payload.user;
          state.status = 'authenticated';
        },
      )
      .addMatcher(
        authApi.endpoints.register.matchFulfilled,
        (state, { payload }) => {
          state.user = payload.user;
          state.status = 'authenticated';
        },
      )
      .addMatcher(
        authApi.endpoints.getMe.matchFulfilled,
        (state, { payload }) => {
          state.user = payload;
          state.status = 'authenticated';
        },
      )
      .addMatcher(
        authApi.endpoints.getMe.matchRejected,
        (state, { payload }) => {
          if (payload?.status === 401) {
            state.user = null;
            state.status = 'unauthenticated';
          }
        },
      );
  },
});

export const { loggedOut } = authSlice.actions;
export const authReducer = authSlice.reducer;

export const selectCurrentUser = (state: WithAuthState): User | null =>
  state.auth.user;

export const selectAuthStatus = (state: WithAuthState): AuthStatus =>
  state.auth.status;

export const selectIsAuthenticated = (state: WithAuthState): boolean =>
  state.auth.status === 'authenticated';
