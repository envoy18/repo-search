import { createSlice } from "@reduxjs/toolkit";
import type { GithubSearchState } from "./model";
import { searchGithubRepo, type searchGithubApiOkData } from "./api";

const initialState: GithubSearchState = {
    totalCount: 0,
    incompleteResults: true,
    items: []
    
}

const githubSearchSlice = createSlice({
    name: "githubSearch",
    initialState: initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(searchGithubRepo.fulfilled, (state, action) => {
            const okData = action.payload as searchGithubApiOkData
            Object.assign(state, okData);
        });
    },
});

export const githubSearchReducer  = githubSearchSlice.reducer;
