import * as yup from "yup";

export const wordFormSchema = yup.object({
  word: yup
    .string()
    .trim()
    .min(1, "Word is required")
    .required("Word is required"),
  wordPhonetic: yup.string().trim().optional().default(""),
  wordTranslate: yup
    .string()
    .trim()
    .min(1, "Translation is required")
    .required("Translation is required"),
  version: yup
    .number()
    .integer()
    .min(1)
    .max(5)
    .optional()
    .nullable()
    .default(null),
  emoji: yup.string().trim().optional().default(""),
  withVoice: yup.boolean().default(true),
});

export type WordFormValues = yup.InferType<typeof wordFormSchema>;