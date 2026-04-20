// store/slices/authSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import { authApi } from '@/services/authApi';
import type { AuthUser } from '@/types/auth.types';

interface AuthState {
  isAuthenticated: boolean;
  user: AuthUser | null;
}

const initialState: AuthState = {
  isAuthenticated: false,
  user: null,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    clearAuth: (state) => {
      state.isAuthenticated = false;
      state.user = null;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      authApi.endpoints.getMe.matchFulfilled,
      (state, { payload }) => {
        state.isAuthenticated = true;
        state.user = payload;
      }
    );

    builder.addMatcher(authApi.endpoints.getMe.matchRejected, (state) => {
      state.isAuthenticated = false;
      state.user = null;
    });

    builder.addMatcher(authApi.endpoints.logout.matchFulfilled, (state) => {
      state.isAuthenticated = false;
      state.user = null;
    });
  },
});

export const { clearAuth } = authSlice.actions;
export default authSlice.reducer;
