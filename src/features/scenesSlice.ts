import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { scenesApi } from '@/services/scenesApi';
import type { Scene } from '@/types/scene.types';

interface ScenesState {
  scenes: Scene[];
  inactiveScenes: Scene[];
  deletedScenes: Scene[];
  selectedScene: Scene | null;
}

const initialState: ScenesState = {
  scenes: [],
  inactiveScenes: [],
  deletedScenes: [],
  selectedScene: null,
};

const scenesSlice = createSlice({
  name: 'scenes',
  initialState,
  reducers: {
    clearScenes: (state) => {
      state.scenes = [];
      state.inactiveScenes = [];
      state.deletedScenes = [];
      state.selectedScene = null;
    },
    setSelectedScene: (state, action: PayloadAction<Scene | null>) => {
      state.selectedScene = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      scenesApi.endpoints.getStoryScenes.matchFulfilled,
      (state, { payload }) => { state.scenes = payload; }
    );

    builder.addMatcher(
      scenesApi.endpoints.getInactiveStoryScenes.matchFulfilled,
      (state, { payload }) => { state.inactiveScenes = payload; }
    );

    builder.addMatcher(
      scenesApi.endpoints.getDeletedStoryScenes.matchFulfilled,
      (state, { payload }) => { state.deletedScenes = payload; }
    );

    builder.addMatcher(
      scenesApi.endpoints.getSceneById.matchFulfilled,
      (state, { payload }) => { state.selectedScene = payload; }
    );

    builder.addMatcher(
      scenesApi.endpoints.createScene.matchFulfilled,
      (state, { payload }) => { state.scenes.push(payload); }
    );

    builder.addMatcher(
      scenesApi.endpoints.updateScene.matchFulfilled,
      (state, { payload }) => {
        const idx = state.scenes.findIndex((s) => s.id === payload.id);
        if (idx !== -1) state.scenes[idx] = payload;
        if (state.selectedScene?.id === payload.id) state.selectedScene = payload;
      }
    );

    builder.addMatcher(
      scenesApi.endpoints.softDeleteScene.matchFulfilled,
      (state, { meta }) => {
        const { sceneId } = meta.arg.originalArgs as { storyId: string; sceneId: string };
        state.scenes = state.scenes.filter((s) => s.id !== sceneId);
        if (state.selectedScene?.id === sceneId) state.selectedScene = null;
      }
    );

    builder.addMatcher(
      scenesApi.endpoints.restoreScene.matchFulfilled,
      (state, { meta }) => {
        const { sceneId } = meta.arg.originalArgs as { storyId: string; sceneId: string };
        state.deletedScenes = state.deletedScenes.filter((s) => s.id !== sceneId);
      }
    );
  },
});

export const { clearScenes, setSelectedScene } = scenesSlice.actions;
export default scenesSlice.reducer;
