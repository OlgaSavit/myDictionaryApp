import { TopicItem } from "@/features/topics/types";

export const getTopicTitle = (topic: TopicItem, index?: number) =>
  topic.title ?? topic.name ?? topic.topic ?? `Topic ${index ? index + 1 : 1}`;
