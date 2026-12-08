import http from "@/api";
import { TopicItem } from "@/features/topics/types";
export { normalizeCurrentTopicResponse } from "./normalizeTopic";

export type GetTopicsRequestParams = {
  page: number;
  onlyMy?: boolean | 0 | 1;
};
export type GetCurrentTopicRequestParams = {
  topicId: string;
};

export type TopicPayload = {
  title: string;
  subtitle?: string;
  description?: string;
};

const normalizeOnlyMyParam = (onlyMy?: boolean | 0 | 1): 0 | 1 | undefined => {
  if (typeof onlyMy === "boolean") {
    return onlyMy ? 1 : 0;
  }

  return onlyMy;
};

export const getTopicsRequest = ({ page, onlyMy }: GetTopicsRequestParams) =>
  http.get("/dictionary/topics", {
    params: {
      langDirect: "en-uk",
      page,
      onlyMy: normalizeOnlyMyParam(onlyMy),
    },
  });

export const getTopicsFastenRequest = ({ page, onlyMy }: GetTopicsRequestParams) =>
  http.get("/dictionary/topics/fasten", {
    params: {
      langDirect: "en-uk",
      page,
      onlyMy: normalizeOnlyMyParam(onlyMy),
    },
  });

export const createTopicRequest = (payload: TopicPayload) =>
  http.post("/dictionary/topics", {
    langDirect: "en-uk",
    ...payload,
  });

export const updateTopicRequest = (topicId: string | number, payload: TopicPayload) =>
  http.put(`/dictionary/topics/${topicId}`, {
    langDirect: "en-uk",
    ...payload,
  });

export const fastenTopicRequest = (topicId: string | number) =>
  http.post(`/dictionary/topics/${topicId}/fasten`, {
    langDirect: "en-uk",
  });

export const unfastenTopicRequest = (topicId: string | number) =>
  http.post(`/dictionary/topics/${topicId}/unfasten`, {
    langDirect: "en-uk",
  });

export const deleteTopicRequest = (topicId: string | number) =>
  http.delete(`/dictionary/topics/${topicId}`, {
    data: {
      langDirect: "en-uk",
    },
  });
export const getCurrentTopicRequest = ({ topicId }: GetCurrentTopicRequestParams) =>
  http.get<never, { data: TopicItem }>(`/dictionary/topics/${topicId}`, {
    params: {
      langDirect: "en-uk",
    },
  });

export const shareTopicRequest = (topicId: string | number) =>
  http.post(`/dictionary/topics/${topicId}/share`, { shareType: "all" });