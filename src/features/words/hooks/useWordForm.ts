import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  attachWordRequest,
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

type AttachDialogState = {
  wordId: number;
  topicId: number;
};

const getMessage = (value: unknown): string | undefined => {
  if (typeof value === "string") return value;
  if (Array.isArray(value) && typeof value[0] === "string") return value[0];
  return undefined;
};

const parseWordIdFromMessage = (message: unknown): number | undefined => {
  if (typeof message !== "string") return undefined;
  const match = message.match(/wordId:\s*(\d+)/);
  if (match == null) return undefined;
  const parsed = parseInt(match[1], 10);
  return isNaN(parsed) ? undefined : parsed;
};

const normalizePayload = (data: WordFormValues, topicId: number): WordPayload => ({
  word: data.word.trim(),
  wordPhonetic: data.wordPhonetic?.trim() || undefined,
  wordTranslate: data.wordTranslate.trim(),
  version: data.version ?? undefined,
  emoji: data.emoji?.trim() || undefined,
  topicIds: [topicId],
  withVoice: data.withVoice ?? true,
});

export const useWordForm = (options: UseWordFormOptions) => {
  const bumpRefreshVersion = useTopicStore((state) => state.bumpRefreshVersion);
  const bumpCurrentTopicRefreshVersion = useTopicStore(
    (state) => state.bumpCurrentTopicRefreshVersion
  );
  const [attachDialog, setAttachDialog] = useState<AttachDialogState | null>(null);

  const methods = useForm<WordFormValues>({
    resolver: yupResolver(wordFormSchema),
    defaultValues: {
      word: options?.word?.word ?? "",
      wordPhonetic: options?.word?.wordPhonetic ?? "",
      wordTranslate: options?.word?.wordTranslate ?? "",
      version: options?.word?.version ?? 1,
      emoji: options?.word?.emoji ?? "",
      withVoice: true,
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
      const error = e as { response?: { status?: number; data?: unknown } };
      const status = error?.response?.status;
      const responseData = error?.response?.data;
      const responseObj =
        typeof responseData === "object" && responseData !== null
          ? (responseData as Record<string, unknown>)
          : {};

      if (status === 409) {
        const wordId = parseWordIdFromMessage(responseObj.message);
        if (wordId != null) {
          setAttachDialog({ wordId, topicId: options.topicId });
          return;
        }
      }

      const errors = responseObj.errors;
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

      const fallbackMessage =
        getMessage(responseObj.message) ||
        getMessage(responseObj.error) ||
        "Failed to save word. Please try again.";

      methods.setError("root.server", {
        type: "server",
        message: fallbackMessage,
      });
    }
  };

  const dismissAttachDialog = () => setAttachDialog(null);

  const confirmAttach = async () => {
    if (attachDialog == null) return;

    try {
      await attachWordRequest(attachDialog.wordId, attachDialog.topicId);
      bumpCurrentTopicRefreshVersion();
      bumpRefreshVersion();
      setAttachDialog(null);
      options?.onSuccess?.();
    } catch {
      setAttachDialog(null);
      methods.setError("root.server", {
        type: "server",
        message: "Failed to attach word. Please try again.",
      });
    }
  };

  return {
    methods,
    submit: methods.handleSubmit(onSubmit),
    isLoading: methods.formState.isSubmitting,
    attachDialog,
    dismissAttachDialog,
    confirmAttach,
  };
};