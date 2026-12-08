import http from '@/api';
import { TopicItem } from '@/features/topics/types';
export { normalizeCurrentTopicResponse } from './normalizeTopic';

const LANG_DIRECT = 'en-uk';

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
  if (typeof onlyMy === 'boolean') {
    return onlyMy ? 1 : 0;
  }

  return onlyMy;
};

const getTopicsListRequest = (path: string, { page, onlyMy }: GetTopicsRequestParams) =>
  http.get(path, {
    params: {
      langDirect: LANG_DIRECT,
      page,
      onlyMy: normalizeOnlyMyParam(onlyMy),
    },
  });

export const getTopicsRequest = (params: GetTopicsRequestParams) =>
  getTopicsListRequest('/dictionary/topics', params);

export const getTopicsFastenRequest = (params: GetTopicsRequestParams) =>
  getTopicsListRequest('/dictionary/topics/fasten', params);

export const createTopicRequest = (payload: TopicPayload) =>
  http.post('/dictionary/topics', {
    langDirect: LANG_DIRECT,
    ...payload,
  });

export const updateTopicRequest = (topicId: string | number, payload: TopicPayload) =>
  http.put(`/dictionary/topics/${topicId}`, {
    langDirect: LANG_DIRECT,
    ...payload,
  });

const fastenStateRequest = (topicId: string | number, action: 'fasten' | 'unfasten') =>
  http.post(`/dictionary/topics/${topicId}/${action}`, { langDirect: LANG_DIRECT });

export const fastenTopicRequest = (topicId: string | number) =>
  fastenStateRequest(topicId, 'fasten');

export const unfastenTopicRequest = (topicId: string | number) =>
  fastenStateRequest(topicId, 'unfasten');

export const deleteTopicRequest = (topicId: string | number) =>
  http.delete(`/dictionary/topics/${topicId}`, {
    data: {
      langDirect: LANG_DIRECT,
    },
  });

export const getCurrentTopicRequest = ({ topicId }: GetCurrentTopicRequestParams) =>
  http.get<never, { data: TopicItem }>(`/dictionary/topics/${topicId}`, {
    params: {
      langDirect: LANG_DIRECT,
    },
  });

export const shareTopicRequest = (topicId: string | number) =>
  http.post(`/dictionary/topics/${topicId}/share`, { shareType: 'all' });
