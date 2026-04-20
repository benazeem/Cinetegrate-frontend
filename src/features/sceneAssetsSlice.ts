import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { sceneAssetsApi } from '@/services/sceneAssetsApi';
import type { SceneAsset } from '@/types/sceneAsset.types';

interface SceneAssetsState {
  assets: SceneAsset[];
  deletedAssets: SceneAsset[];
  activeAsset: SceneAsset | null;
  selectedAsset: SceneAsset | null;
}

const initialState: SceneAssetsState = {
  assets: [],
  deletedAssets: [],
  activeAsset: null,
  selectedAsset: null,
};

const sceneAssetsSlice = createSlice({
  name: 'sceneAssets',
  initialState,
  reducers: {
    clearSceneAssets: (state) => {
      state.assets = [];
      state.deletedAssets = [];
      state.activeAsset = null;
      state.selectedAsset = null;
    },
    setSelectedAsset: (state, action: PayloadAction<SceneAsset | null>) => {
      state.selectedAsset = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      sceneAssetsApi.endpoints.getSceneAssets.matchFulfilled,
      (state, { payload }) => { state.assets = payload.items; }
    );

    builder.addMatcher(
      sceneAssetsApi.endpoints.getDeletedSceneAssets.matchFulfilled,
      (state, { payload }) => { state.deletedAssets = payload.items; }
    );

    builder.addMatcher(
      sceneAssetsApi.endpoints.getActiveSceneAsset.matchFulfilled,
      (state, { payload }) => { state.activeAsset = payload; }
    );

    builder.addMatcher(
      sceneAssetsApi.endpoints.getSceneAssetById.matchFulfilled,
      (state, { payload }) => { state.selectedAsset = payload; }
    );

    builder.addMatcher(
      sceneAssetsApi.endpoints.softDeleteAsset.matchFulfilled,
      (state, { meta }) => {
        const assetId = meta.arg.originalArgs as string;
        state.assets = state.assets.filter((a) => a.id !== assetId);
        if (state.selectedAsset?.id === assetId) state.selectedAsset = null;
      }
    );

    builder.addMatcher(
      sceneAssetsApi.endpoints.restoreAsset.matchFulfilled,
      (state, { meta }) => {
        const { assetId } = meta.arg.originalArgs as { sceneId: string; assetId: string };
        state.deletedAssets = state.deletedAssets.filter((a) => a.id !== assetId);
      }
    );
  },
});

export const { clearSceneAssets, setSelectedAsset } = sceneAssetsSlice.actions;
export default sceneAssetsSlice.reducer;
