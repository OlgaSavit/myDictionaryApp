import http from "@/api";

export type WordMarker = "star-blank" | "star-yellow";

export type WordPayload = {
  word: string;
  wordPhonetic?: string;
  wordTranslate: string;
  version?: number;
  emoji?: string;
  topicIds: number[];
};

export const createWordRequest = (payload: WordPayload) =>
  http.post<WordPayload, { data: { id: number } }>("/dictionary/words", { langDirect: "en-uk", ...payload });

export const updateWordRequest = (wordId: number, payload: WordPayload) =>
  http.put(`/dictionary/words/${wordId}`, { langDirect: "en-uk", ...payload });

export const generateWordVoiceRequest = (wordId: number) =>
  http.put(`/dictionary/words/${wordId}/voice`);

export const translateWordRequest = (
  text: string
): Promise<{ translatedText:string }> =>
  http.get("/dictionary/words/generate/translate", {
    params: { sourceLang: "en", targetLang: "uk", text },
  });

export const updateWordMarkerRequest = (wordId: number, marker: WordMarker) =>
  http.post(`/dictionary/user/words/${wordId}/marker`, { marker });

export const updateWordStatusRequest = (wordId: number, status: string) =>
  http.post(`/dictionary/user/words/${wordId}`, { status });

export const attachWordRequest = (wordId: number, topicId: number) =>
  http.post(`/dictionary/words/${wordId}/attach`, { topicId });

export const deleteWordRequest = (wordId: number) =>
  http.delete(`/dictionary/words/${wordId}`);