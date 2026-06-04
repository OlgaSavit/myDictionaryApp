import http from "@/api";

export type WordMarker = "star-blank" | "star-yellow";

export const updateWordMarkerRequest = (wordId: number, marker: WordMarker) =>
  http.post(`/dictionary/user/words/${wordId}/marker`, { marker });

export const updateWordStatusRequest = (wordId: number, status: string) =>
  http.post(`/dictionary/user/words/${wordId}`, { status });