// store/slices/userSlice.ts
import { createSlice } from '@reduxjs/toolkit';
import { userApi } from '@/services/userApi';
import type { UserProfile, UserSettings, UserSession } from '@/types/user.types';

interface UserState {
  profile: UserProfile | null;
  settings: UserSettings | null;
  sessions: UserSession[];
}

const initialState: UserState = {
  profile: null,
  settings: null,
  sessions: [],
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    clearUser: (state) => {
      state.profile = null;
      state.settings = null;
      state.sessions = [];
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      userApi.endpoints.getProfile.matchFulfilled,
      (state, { payload }) => { state.profile = payload; }
    );

    builder.addMatcher(
      userApi.endpoints.getSettings.matchFulfilled,
      (state, { payload }) => { state.settings = payload; }
    );

    builder.addMatcher(
      userApi.endpoints.getSessions.matchFulfilled,
      (state, { payload }) => { state.sessions = payload; }
    );

    builder.addMatcher(
      userApi.endpoints.deleteSession.matchFulfilled,
      (state, { meta }) => {
        const sessionId = meta.arg.originalArgs as string;
        // UserSession uses sessionId field, not _id
        state.sessions = state.sessions.filter((s) => s.sessionId !== sessionId);
      }
    );

    builder.addMatcher(
      userApi.endpoints.deleteAllSessions.matchFulfilled,
      (state) => { state.sessions = []; }
    );
  },
});

export const { clearUser } = userSlice.actions;
export default userSlice.reducer;