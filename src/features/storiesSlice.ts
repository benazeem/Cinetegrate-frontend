import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import { storyApi } from '@/services/storyApi';
import type { Story } from '@/types/story.types';
import type { PaginatedResponse } from '@/types/api.types';

type PaginatedStoriesResponse = PaginatedResponse<Story>;

interface StoriesState {
  stories: Story[];
  deletedStories: Story[];
  archivedStories: Story[];
  selectedStory: Story | null;
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  } | null;
}

const initialState: StoriesState = {
  stories: [],
  deletedStories: [],
  archivedStories: [],
  selectedStory: null,
  pagination: null,
};

const storiesSlice = createSlice({
  name: 'stories',
  initialState,
  reducers: {
    clearStories: (state) => {
      state.stories = [];
      state.deletedStories = [];
      state.archivedStories = [];
      state.selectedStory = null;
      state.pagination = null;
    },
    setSelectedStory: (state, action: PayloadAction<Story | null>) => {
      state.selectedStory = action.payload;
    },
  },
  extraReducers: (builder) => {
    /* ---------- User stories ---------- */

    builder.addMatcher(
      storyApi.endpoints.getUserStories.matchFulfilled,
      (state, { payload }: { payload: PaginatedStoriesResponse }) => {
        state.stories = payload.items;
        state.pagination = payload.pagination;
      }
    );

    builder.addMatcher(
      storyApi.endpoints.getUserDeletedStories.matchFulfilled,
      (state, { payload }: { payload: PaginatedStoriesResponse }) => {
        state.deletedStories = payload.items;
      }
    );

    builder.addMatcher(
      storyApi.endpoints.getUserArchivedStories.matchFulfilled,
      (state, { payload }: { payload: PaginatedStoriesResponse }) => {
        state.archivedStories = payload.items;
      }
    );

    /* ---------- Project stories ---------- */

    builder.addMatcher(
      storyApi.endpoints.getProjectStories.matchFulfilled,
      (state, { payload }: { payload: PaginatedStoriesResponse }) => {
        state.stories = payload.items;
        state.pagination = payload.pagination;
      }
    );

    builder.addMatcher(
      storyApi.endpoints.getProjectDeletedStories.matchFulfilled,
      (state, { payload }: { payload: PaginatedStoriesResponse }) => {
        state.deletedStories = payload.items;
      }
    );

    builder.addMatcher(
      storyApi.endpoints.getProjectArchivedStories.matchFulfilled,
      (state, { payload }: { payload: PaginatedStoriesResponse }) => {
        state.archivedStories = payload.items;
      }
    );

    /* ---------- Single story ---------- */

    builder.addMatcher(
      storyApi.endpoints.getStoryById.matchFulfilled,
      (state, { payload }) => {
        state.selectedStory = payload;
      }
    );

    // createStory now returns Story directly (after transformResponse)
    builder.addMatcher(
      storyApi.endpoints.createStory.matchFulfilled,
      (state, { payload }) => {
        state.stories.unshift(payload);
      }
    );

    // updateStory now returns Story directly (after transformResponse)
    builder.addMatcher(
      storyApi.endpoints.updateStory.matchFulfilled,
      (state, { payload }) => {
        const index = state.stories.findIndex((s) => s.id === payload.id);
        if (index !== -1) state.stories[index] = payload;
        if (state.selectedStory?.id === payload.id) state.selectedStory = payload;
      }
    );

    builder.addMatcher(
      storyApi.endpoints.softDeleteStory.matchFulfilled,
      (state, { meta }) => {
        const storyId = meta.arg.originalArgs.storyId as string;
        state.stories = state.stories.filter((s) => s.id !== storyId);
        if (state.selectedStory?.id === storyId) state.selectedStory = null;
      }
    );

    builder.addMatcher(
      storyApi.endpoints.restoreStory.matchFulfilled,
      (state, { meta }) => {
        const storyId = meta.arg.originalArgs.storyId as string;
        state.deletedStories = state.deletedStories.filter((s) => s.id !== storyId);
      }
    );

    builder.addMatcher(
      storyApi.endpoints.archiveStory.matchFulfilled,
      (state, { meta }) => {
        const storyId = meta.arg.originalArgs.storyId as string;
        state.stories = state.stories.filter((s) => s.id !== storyId);
      }
    );

    builder.addMatcher(
      storyApi.endpoints.unarchiveStory.matchFulfilled,
      (state, { meta }) => {
        const storyId = meta.arg.originalArgs.storyId as string;
        state.archivedStories = state.archivedStories.filter((s) => s.id !== storyId);
      }
    );
  },
});

export const { clearStories, setSelectedStory } = storiesSlice.actions;
export default storiesSlice.reducer;
