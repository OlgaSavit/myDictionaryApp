import { yupResolver } from "@hookform/resolvers/yup";
import {
  createWordRequest,
  updateWordRequest,
  WordPayload,
} from "@/api/requests/words";
import {
  WordFormValues,
  wordFormSchema,
} from "@/features/words/components/WordForm/validation";
import { WordItemType } from "@/features/topics/types";
import { useTopicStore } from "@/store/topic/store";
import { useForm } from "react-hook-form";

type UseWordFormOptions = {
  word?: WordItemType;
  topicId: number;
  onSuccess?: () => void;
};

const getMessage = (value: unknown): string | undefined => {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  return undefined;
};

const normalizePayload = (data: WordFormValues, topicId: number): WordPayload => ({
  word: data.word.trim(),
  wordPhonetic: data.wordPhonetic?.trim() || undefined,
  wordTranslate: data.wordTranslate.trim(),
  version: data.version ?? undefined,
  emoji: data.emoji?.trim() || undefined,
  topicIds: [topicId],
});

export const useWordForm = (options: UseWordFormOptions) => {
  const bumpRefreshVersion = useTopicStore((state) => state.bumpRefreshVersion);
  const bumpCurrentTopicRefreshVersion = useTopicStore(
    (state) => state.bumpCurrentTopicRefreshVersion
  );
  const methods = useForm<WordFormValues>({
    resolver: yupResolver(wordFormSchema),
    defaultValues: {
      word: options?.word?.word ?? "",
      wordPhonetic: options?.word?.wordPhonetic ?? "",
      wordTranslate: options?.word?.wordTranslate ?? "",
      version: options?.word?.version ?? 1,
      emoji: options?.word?.emoji ?? "",
    },
  });

  const onSubmit = async (data: WordFormValues) => {
    methods.clearErrors("root.server");

    try {
      const payload = normalizePayload(data, options.topicId);

      if (options?.word?.id != null) {
        await updateWordRequest(options.word.id, payload);
      } else {
        await createWordRequest(payload);
      }

      bumpCurrentTopicRefreshVersion();
      bumpRefreshVersion();
      options?.onSuccess?.();
    } catch (e) {
      const responseData = (e as { response?: { data?: unknown } })?.response
        ?.data;
      const errors =
        typeof responseData === "object" && responseData !== null
          ? (responseData as Record<string, unknown>).errors
          : undefined;
      const errorsObj =
        typeof errors === "object" && errors !== null
          ? (errors as Record<string, unknown>)
          : {};

      const fieldError =
        getMessage(errorsObj.word) ||
        getMessage(errorsObj.wordPhonetic) ||
        getMessage(errorsObj.wordTranslate) ||
        getMessage(errorsObj.version) ||
        getMessage(errorsObj.emoji);

      if (fieldError) {
        methods.setError("word", { type: "server", message: fieldError });
        return;
      }

      const messageData =
        typeof responseData === "object" && responseData !== null
          ? (responseData as Record<string, unknown>)
          : {};

      const fallbackMessage =
        getMessage(messageData.message) ||
        getMessage(messageData.error) ||
        "Failed to save word. Please try again.";

      methods.setError("root.server", {
        type: "server",
        message: fallbackMessage,
      });
    }
  };

  return {
    methods,
    submit: methods.handleSubmit(onSubmit),
    isLoading: methods.formState.isSubmitting,
  };
};