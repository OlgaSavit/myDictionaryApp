export interface IUserInfo {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  updatedAt: string;
  statistic: {
    topicWords: number;
    words: number;
    wordsDone: number;
    wordsTranslate: number;
  };
}
export type UserStore = {
  user: IUserInfo | null;
  setUser: (user: IUserInfo) => void;
  clearUser: () => void;
};
