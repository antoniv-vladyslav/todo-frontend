import {
  createListenerMiddleware,
  isAnyOf,
  type UnknownAction,
} from '@reduxjs/toolkit';
import { authApi, type AuthResponse } from '@/features/auth/api/auth-api';
import { loggedOut } from '@/features/auth/model/auth-slice';
import { authStorage } from '@/shared/lib/auth-storage';

export const authListener = createListenerMiddleware();

authListener.startListening({
  matcher: isAnyOf(
    authApi.endpoints.login.matchFulfilled,
    authApi.endpoints.register.matchFulfilled,
  ),
  effect: (action: UnknownAction) => {
    const { accessToken, refreshToken } = action.payload as AuthResponse;
    authStorage.setTokens({ accessToken, refreshToken });
  },
});

authListener.startListening({
  actionCreator: loggedOut,
  effect: () => {
    authStorage.clear();
  },
});
