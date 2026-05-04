import http from "@/api";

export type GetTopicsRequestParams = {
  page: number;
  onlyMy?: boolean | 0 | 1;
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
