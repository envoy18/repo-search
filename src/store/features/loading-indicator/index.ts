import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { LoadingIndicatorState } from "./model";

const initialState: LoadingIndicatorState = {
    isVisible: false
}

const loadingIndicatorSlice = createSlice({
    name: "loadingIndicator",
    initialState: initialState,
    reducers: {
        setLoadingIndicatorVisibilty: (state, action: PayloadAction<boolean>) => {
            state.isVisible = action.payload;
        }
    },
});

export const { setLoadingIndicatorVisibilty } = loadingIndicatorSlice.actions;
export const loadingIndicatorReducer  = loadingIndicatorSlice.reducer;
