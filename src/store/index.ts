import { configureStore } from '@reduxjs/toolkit'
import { githubSearchReducer } from './features/github-search'
import { loadingIndicatorReducer } from './features/loading-indicator';

export const store = configureStore({
  reducer: { 
    githubSearch: githubSearchReducer,
    loadingIndicator: loadingIndicatorReducer
  },
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;