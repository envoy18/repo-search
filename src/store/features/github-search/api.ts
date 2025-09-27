import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState } from "../..";
import axios from "axios";
import type { GithubSearchState } from "./model";

export const searchGithubRepo = createAsyncThunk<
    searchGithubApiOkData, 
    searchGithubApiPayload,
    { state: RootState, rejectValue: searchGithubApiErrorData }
>('searchGithubRepo', async (data: searchGithubApiPayload, { rejectWithValue }) => {
    try {
        const response = await axios.get<searchGithubApiOkData>("https://api.github.com/search/repositories", {
            params: {
                q: data.queryParam + " is:public",
                per_page: 100
            }
        });
        return response.data;
    } catch (error: unknown) {
        return rejectWithValue(
            {
                error: {
                    code: 500,
                    msg: "Error on API call"
                }   
            }
        )
    }
});

export type searchGithubApiPayload = {
    queryParam: string
}
export type searchGithubApiOkData = GithubSearchState
export type searchGithubApiErrorData = {
    error: {
        code?: number,
        msg?: string
    }
}