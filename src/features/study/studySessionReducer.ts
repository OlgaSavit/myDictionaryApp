import { StudySessionAction, StudySessionState } from "./types";

export const initialStudySessionState: StudySessionState = {
  stage: "learn",
  statusFilter: "all",
  favoritesOnly: false,
  currentIndex: 0,
};

export const studySessionReducer = (
  state: StudySessionState,
  action: StudySessionAction
): StudySessionState => {
  switch (action.type) {
    case "SET_STAGE":
      return { ...state, stage: action.stage, currentIndex: 0 };
    case "SET_STATUS_FILTER":
      return { ...state, statusFilter: action.filter, currentIndex: 0 };
    case "TOGGLE_FAVORITES":
      return { ...state, favoritesOnly: !state.favoritesOnly, currentIndex: 0 };
    case "GO_NEXT":
      return {
        ...state,
        currentIndex:
          action.total === 0 ? 0 : Math.min(state.currentIndex + 1, action.total - 1),
      };
    case "GO_PREV":
      return { ...state, currentIndex: Math.max(state.currentIndex - 1, 0) };
    case "RESET_INDEX":
      return { ...state, currentIndex: 0 };
  }
};