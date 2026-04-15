import { createSlice } from '@reduxjs/toolkit';

const authBootstrapSlice = createSlice({
  name: 'authBootstrap',
  initialState: {
    checked: false,
  },
  reducers: {
    authChecked: (state) => {
      state.checked = true;
    },
  },
});

export const { authChecked } = authBootstrapSlice.actions;
export default authBootstrapSlice.reducer;
