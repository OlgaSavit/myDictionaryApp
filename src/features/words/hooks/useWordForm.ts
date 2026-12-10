import { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import {
  attachWordRequest,
  createWordRequest,
  generateWordVoiceRequest,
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
import { getErrorMessage as getMessage } from "@/api/getErrorMessage";
import { parseAxiosError } from "@/api/parseAxiosError";

type UseWordFormOptions = {
  word?: WordItemType;
  topicId: number;
  initialWord?: string;
  onSuccess?: () => void;
};

type AttachDialogState = {
  wordId: number;
  topicId: number;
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
      word: options?.word?.word ?? options?.initialWord ?? "",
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
        if (data.withVoice) {
          await generateWordVoiceRequest(options.word.id);
        }
      } else {
        const created = await createWordRequest(payload);
        if (data.withVoice) {
          await generateWordVoiceRequest(created.data.id);
        }
      }

      bumpCurrentTopicRefreshVersion();
      bumpRefreshVersion();
      options?.onSuccess?.();
    } catch (e) {
      const { status, errors, message, error } = parseAxiosError(e);

      if (status === 409) {
        const wordId = parseWordIdFromMessage(message);
        if (wordId != null) {
          setAttachDialog({ wordId, topicId: options.topicId });
          return;
        }
      }

      const fieldError =
        getMessage(errors.word) ||
        getMessage(errors.wordPhonetic) ||
        getMessage(errors.wordTranslate) ||
        getMessage(errors.version) ||
        getMessage(errors.emoji);

      if (fieldError) {
        methods.setError("word", { type: "server", message: fieldError });
        return;
      }

      const fallbackMessage =
        getMessage(message) ||
        getMessage(error) ||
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