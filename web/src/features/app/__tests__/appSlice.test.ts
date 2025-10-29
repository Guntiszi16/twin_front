import React from "react";
import { configureStore, createSlice } from "@reduxjs/toolkit";
import {
  appSlice,
  clearSession,
  setAppSettings,
  setAuthToken,
  setSessionStartTime,
  updateSessionTime,
} from "../appSlice";

describe("appSlice", () => {
  afterEach(() => {
    jest.restoreAllMocks();
  });
  it("should update auth token", async () => {
    const store = configureStore({ reducer: appSlice.reducer });
    await store.dispatch(setAuthToken("123"));
    expect(store.getState().authToken).toEqual("123");
  });

  it("should update session start time", async () => {
    const store = configureStore({ reducer: appSlice.reducer });
    const time = Date.now();
    await store.dispatch(setSessionStartTime(time));
    expect(store.getState().sessionStartTime).toEqual(time);
    expect(store.getState().lastActivityTime).toEqual(time);
  });

  it("should clear the session", async () => {
    const store = configureStore({ reducer: appSlice.reducer });
    await store.dispatch(clearSession());
    expect(store.getState().sessionStartTime).toEqual(0);
    expect(store.getState().lastActivityTime).toEqual(0);
  });

  it("should clear the session", async () => {
    const store = configureStore({ reducer: appSlice.reducer });
    const time = Date.now();
    await store.dispatch(updateSessionTime(time));
    expect(store.getState().sessionStartTime).not.toEqual(time);
    expect(store.getState().lastActivityTime).toEqual(time);
  });

  it("should update AppSetting", async () => {
    const store = configureStore({ reducer: appSlice.reducer });
    const appSetting = { test: "123",  "fontScale": 1 };
    await store.dispatch(setAppSettings(appSetting));
    expect(store.getState().appSettings).toEqual(appSetting);
  });
});
