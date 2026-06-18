import { createListenerMiddleware, isAnyOf } from '@reduxjs/toolkit';
import { authApi } from '@/features/auth/api/auth-api';
import { loggedOut } from '@/features/auth/model/auth-slice';
import { authStorage } from '@/shared/lib/auth-storage';

export const authListener = createListenerMiddleware();

authListener.startListening({
  matcher: isAnyOf(
    authApi.endpoints.login.matchFulfilled,
    authApi.endpoints.register.matchFulfilled,
  ),
  effect: (action) => {
    authStorage.setTokens({
      accessToken: action.payload.accessToken,
      refreshToken: action.payload.refreshToken,
    });
  },
});

authListener.startListening({
  actionCreator: loggedOut,
  effect: () => {
    authStorage.clear();
  },
});
