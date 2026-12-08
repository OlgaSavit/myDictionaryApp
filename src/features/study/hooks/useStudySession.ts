import { useReducer, useMemo, useCallback, useEffect } from "react";
import { WordItemType } from "@/features/topics/types";
import { Stage, StatusFilter, WordStatus, isWordStatus } from "../types";
import { studySessionReducer, initialStudySessionState } from "../studySessionReducer";
import { filterWords } from "../filterWords";
import { buildOptions } from "../buildOptions";
import { applyStatusChange } from "../applyStatusChange";

type Props = {
  words: WordItemType[];
  changeWordStatus: (word: WordItemType, status: string) => void;
};

export const useStudySession = ({ words, changeWordStatus }: Props) => {
  const [state, dispatch] = useReducer(studySessionReducer, initialStudySessionState);

  const filteredWords = useMemo(
    () => filterWords(words, state.statusFilter, state.favoritesOnly),
    [words, state.statusFilter, state.favoritesOnly]
  );

  useEffect(() => {
    dispatch({ type: "RESET_INDEX" });
  }, [filteredWords.length]);

  const currentWord = filteredWords[state.currentIndex] ?? null;

  const options = useMemo(() => {
    if (state.stage !== "translate" || currentWord === null) return [];
    return buildOptions(currentWord, filteredWords);
  }, [state.stage, currentWord, filteredWords]);

  const setStage = (stage: Stage) => dispatch({ type: "SET_STAGE", stage });

  const setStatusFilter = (filter: StatusFilter) =>
    dispatch({ type: "SET_STATUS_FILTER", filter });

  const toggleFavoritesOnly = () => dispatch({ type: "TOGGLE_FAVORITES" });

  const goNext = useCallback(
    () => dispatch({ type: "GO_NEXT", total: filteredWords.length }),
    [filteredWords.length]
  );

  const goPrev = useCallback(() => dispatch({ type: "GO_PREV" }), []);

  const restart = () => dispatch({ type: "RESET_INDEX" });

  const commitAnswer = (correct: boolean) => {
    if (currentWord === null) return;

    const currentStatus: WordStatus = isWordStatus(currentWord.status)
      ? currentWord.status
      : "new";

    const newStatus = applyStatusChange(state.stage, correct, currentStatus);

    if (newStatus !== currentStatus) {
      changeWordStatus(currentWord, newStatus);
    }
  };

  return {
    stage: state.stage,
    statusFilter: state.statusFilter,
    favoritesOnly: state.favoritesOnly,
    currentIndex: state.currentIndex,
    filteredWords,
    currentWord,
    total: filteredWords.length,
    options,
    setStage,
    setStatusFilter,
    toggleFavoritesOnly,
    goNext,
    goPrev,
    restart,
    commitAnswer,
  };
};