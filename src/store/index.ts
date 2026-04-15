import { configureStore } from '@reduxjs/toolkit';
import { baseApi } from '@/services/baseApi';

import authReducer from '@/features/authSlice';
import authBootstrapReducer from '@/features/authBootstrapSlice';
import projectsReducer from '@/features/projectsSlice';
import storiesReducer from '@/features/storiesSlice';
import scenesReducer from '@/features/scenesSlice';
import sceneAssetsReducer from '@/features/sceneAssetsSlice';
import narrationReducer from '@/features/narrationSlice';
import audioReducer from '@/features/audioSlice';
import userReducer from '@/features/userSlice';

export const store = configureStore({
  reducer: {
    [baseApi.reducerPath]: baseApi.reducer,

    auth: authReducer,
    authBootstrap: authBootstrapReducer,

    user: userReducer,

    projects: projectsReducer,
    stories: storiesReducer,
    scenes: scenesReducer,
    sceneAssets: sceneAssetsReducer,
    narration: narrationReducer,
    audio: audioReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(baseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
