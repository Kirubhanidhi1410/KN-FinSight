import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  isDarkMode: true, 
  userRole: 'Viewer', 
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.isDarkMode = !state.isDarkMode;
    },
    setRole: (state, action) => {
      state.userRole = action.payload;
    },
  },
});

export const { toggleTheme, setRole } = uiSlice.actions;
export default uiSlice.reducer;
