import {createSlice} from '@reduxjs/toolkit';

export interface AppState {
  authToken: string;
  sessionStartTime: number;
  lastActivityTime: number;
  appSettings: any;
}

const initialState: AppState = {
  authToken: '',
  sessionStartTime: 0,
  lastActivityTime: 0,
  appSettings: {
    fontScale: 1
  },
};

export const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    setAuthToken: (state, action) => {
      state.authToken = action.payload;
    },
    setSessionStartTime: (state, action) => {
      state.sessionStartTime = action.payload;
      state.lastActivityTime = action.payload;
    },
    clearSession: (state, action) => {
      state.sessionStartTime = 0;
      state.lastActivityTime = 0;
    },
    updateSessionTime: (state, action) => {
      state.lastActivityTime = action.payload;
    },
    setAppSettings: (state, action) => {
      state.appSettings = {...state.appSettings, ...action.payload};
    },
  },
});

export const {
  setAuthToken,
  setSessionStartTime,
  clearSession,
  updateSessionTime,
  setAppSettings,
} = appSlice.actions;
export default appSlice.reducer;
