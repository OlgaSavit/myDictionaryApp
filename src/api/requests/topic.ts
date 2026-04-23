import http from "@/api";

type getTopicsRequestTypes = {
  page: number;
  onlyMy?: boolean;
};
export const getTopicsRequest = ({ page, onlyMy }: getTopicsRequestTypes) =>
  http.get("/topics", {
    params: {
      langDirect: "en-uk",
      page,
    },
  });
export const getTopicsFastenRequest = ({ page, onlyMy }: getTopicsRequestTypes) =>
  http.get("/topics/fasten", {
    params: {
      langDirect: "en-uk",
      page,
    },
  });
