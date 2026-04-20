import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { audioApi } from '@/services/audioApi';
import type { AudioAsset } from '@/types/audio.types';
import type { PaginatedResponse } from '@/types/api.types';

interface AudioState {
  audioAssets: AudioAsset[];
  deletedAudioAssets: AudioAsset[];
  activeAudioAsset: AudioAsset | null;
  selectedAudioAsset: AudioAsset | null;
}

const initialState: AudioState = {
  audioAssets: [],
  deletedAudioAssets: [],
  activeAudioAsset: null,
  selectedAudioAsset: null,
};

const audioSlice = createSlice({
  name: 'audio',
  initialState,
  reducers: {
    clearAudioAssets: (state) => {
      state.audioAssets = [];
      state.deletedAudioAssets = [];
      state.activeAudioAsset = null;
      state.selectedAudioAsset = null;
    },
    setSelectedAudioAsset: (state, action: PayloadAction<AudioAsset | null>) => {
      state.selectedAudioAsset = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      audioApi.endpoints.getAudioAssets.matchFulfilled,
      (state, { payload }: { payload: PaginatedResponse<AudioAsset> }) => {
        state.audioAssets = payload.items;
      }
    );

    builder.addMatcher(
      audioApi.endpoints.getDeletedAudioAssets.matchFulfilled,
      (state, { payload }: { payload: PaginatedResponse<AudioAsset> }) => {
        state.deletedAudioAssets = payload.items;
      }
    );

    builder.addMatcher(
      audioApi.endpoints.getActiveAudioAsset.matchFulfilled,
      (state, { payload }) => { state.activeAudioAsset = payload; }
    );

    builder.addMatcher(
      audioApi.endpoints.getAudioAssetById.matchFulfilled,
      (state, { payload }) => { state.selectedAudioAsset = payload; }
    );

    builder.addMatcher(
      audioApi.endpoints.softDeleteAudioAsset.matchFulfilled,
      (state, { meta }) => {
        const audioAssetId = meta.arg.originalArgs as string;
        state.audioAssets = state.audioAssets.filter((a) => a.id !== audioAssetId);
        if (state.selectedAudioAsset?.id === audioAssetId) state.selectedAudioAsset = null;
      }
    );

    builder.addMatcher(
      audioApi.endpoints.restoreAudioAsset.matchFulfilled,
      (state, { meta }) => {
        const { audioAssetId } = meta.arg.originalArgs as { narrationId: string; audioAssetId: string };
        state.deletedAudioAssets = state.deletedAudioAssets.filter((a) => a.id !== audioAssetId);
      }
    );
  },
});

export const { clearAudioAssets, setSelectedAudioAsset } = audioSlice.actions;
export default audioSlice.reducer;
