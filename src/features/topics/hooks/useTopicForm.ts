import { yupResolver } from "@hookform/resolvers/yup";
import {
  createTopicRequest,
  TopicPayload,
  updateTopicRequest,
} from "@/api/requests/topic";
import {
  TopicFormValues,
  topicFormSchema,
} from "@/features/topics/components/TopicForm/validation";
import { TopicItem } from "@/features/topics/types";
import { getTopicTitle } from "@/features/topics/utils";
import { useTopicStore } from "@/store/topic/store";
import { useForm } from "react-hook-form";

type UseTopicFormOptions = {
  topic?: TopicItem;
  onSuccess?: () => void;
};

const getMessage = (value: unknown): string | undefined => {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  return undefined;
};

const normalizePayload = (data: TopicFormValues): TopicPayload => ({
  title: data.title.trim(),
  subtitle: data.subtitle?.trim() || undefined,
  description: data.description?.trim() || undefined,
});

export const useTopicForm = (options?: UseTopicFormOptions) => {
  const bumpRefreshVersion = useTopicStore((state) => state.bumpRefreshVersion);
  const setEditedTopic = useTopicStore((state) => state.setEditedTopic);
  const methods = useForm<TopicFormValues>({
    resolver: yupResolver(topicFormSchema),
    defaultValues: {
      title: options?.topic ? getTopicTitle(options.topic) : "",
      subtitle:
        typeof options?.topic?.subtitle === "string" ? options.topic.subtitle : "",
      description:
        typeof options?.topic?.description === "string"
          ? options.topic.description
          : "",
    },
  });

  const onSubmit = async (data: TopicFormValues) => {
    methods.clearErrors("root.server");

    try {
      const payload = normalizePayload(data);

      if (options?.topic?.id != null) {
        await updateTopicRequest(options.topic.id, payload);
        setEditedTopic({
          ...options.topic,
          ...payload,
        });
      } else {
        await createTopicRequest(payload);
        bumpRefreshVersion();
      }
      options?.onSuccess?.();
    } catch (e) {
      const responseData = (e as any)?.response?.data;
      const fieldError =
        getMessage(responseData?.errors?.title) ||
        getMessage(responseData?.errors?.subtitle) ||
        getMessage(responseData?.errors?.description);

      if (fieldError) {
        methods.setError("title", { type: "server", message: fieldError });
        return;
      }

      const fallbackMessage =
        getMessage(responseData?.message) ||
        getMessage(responseData?.error) ||
        "Failed to save topic. Please try again.";

      methods.setError("root.server", {
        type: "server",
        message: fallbackMessage,
      });
      console.error(e);
    }
  };

  return {
    methods,
    submit: methods.handleSubmit(onSubmit),
    isLoading: methods.formState.isSubmitting,
  };
};
