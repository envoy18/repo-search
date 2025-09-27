import type { RootState } from "../..";

export const selectLoadingIndicatorVisibility = (state: RootState) => state.loadingIndicator.isVisible;