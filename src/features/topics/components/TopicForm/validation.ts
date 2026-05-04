import * as yup from "yup";

export const topicFormSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(2, "Minimum 2 characters")
    .required("Topic name is required"),
  subtitle: yup.string().trim().optional().default(""),
  description: yup.string().trim().optional().default(""),
});

export type TopicFormValues = yup.InferType<typeof topicFormSchema>;
