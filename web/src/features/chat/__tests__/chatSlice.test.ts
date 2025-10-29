import React from 'react'
import { configureStore, createSlice } from "@reduxjs/toolkit";
import { chatSlice, clearTextChat, setTextChat } from '../chatSlice';

describe('chatSlice', () => {
    afterEach(() => {
        jest.restoreAllMocks();
    });
    it('should update chat text', async () => {
        const store = configureStore({ reducer: chatSlice.reducer });
        await store.dispatch(setTextChat('123'));
        expect(store.getState().textChat).toEqual('123');
    });

    it('should clear chat text', async () => {
        const store = configureStore({ reducer: chatSlice.reducer });
        await store.dispatch(clearTextChat());
        expect(store.getState().textChat).toEqual('');
    });
});