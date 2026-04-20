import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { narrationApi } from '@/services/narrationApi';
import type { Narration } from '@/types/narration.types';
import type { PaginatedResponse } from '@/types/api.types';

interface NarrationState {
  narrations: Narration[];
  deletedNarrations: Narration[];
  activeNarration: Narration | null;
  selectedNarration: Narration | null;
}

const initialState: NarrationState = {
  narrations: [],
  deletedNarrations: [],
  activeNarration: null,
  selectedNarration: null,
};

const narrationSlice = createSlice({
  name: 'narration',
  initialState,
  reducers: {
    clearNarrations: (state) => {
      state.narrations = [];
      state.deletedNarrations = [];
      state.activeNarration = null;
      state.selectedNarration = null;
    },
    setSelectedNarration: (state, action: PayloadAction<Narration | null>) => {
      state.selectedNarration = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(
      narrationApi.endpoints.getAllNarrationsForStory.matchFulfilled,
      (state, { payload }: { payload: PaginatedResponse<Narration> }) => {
        state.narrations = payload.items;
      }
    );

    builder.addMatcher(
      narrationApi.endpoints.getAllDeletedNarrations.matchFulfilled,
      (state, { payload }: { payload: PaginatedResponse<Narration> }) => {
        state.deletedNarrations = payload.items;
      }
    );

    builder.addMatcher(
      narrationApi.endpoints.getActiveNarration.matchFulfilled,
      (state, { payload }) => { state.activeNarration = payload; }
    );

    builder.addMatcher(
      narrationApi.endpoints.getNarrationById.matchFulfilled,
      (state, { payload }) => { state.selectedNarration = payload; }
    );

    builder.addMatcher(
      narrationApi.endpoints.deleteNarration.matchFulfilled,
      (state, { meta }) => {
        const narrationId = meta.arg.originalArgs as string;
        state.narrations = state.narrations.filter((n) => n.id !== narrationId);
        if (state.selectedNarration?.id === narrationId) state.selectedNarration = null;
      }
    );

    builder.addMatcher(
      narrationApi.endpoints.restoreNarration.matchFulfilled,
      (state, { meta }) => {
        const narrationId = meta.arg.originalArgs as string;
        state.deletedNarrations = state.deletedNarrations.filter((n) => n.id !== narrationId);
      }
    );
  },
});

export const { clearNarrations, setSelectedNarration } = narrationSlice.actions;
export default narrationSlice.reducer;
