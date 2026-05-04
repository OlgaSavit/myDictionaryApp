import * as yup from "yup";

export const topicFormSchema = yup.object({
  title: yup
    .string()
    .trim()
    .min(2, "Minimum 2 characters")
    .required("Topic name is required"),
});

export type TopicFormValues = yup.InferType<typeof topicFormSchema>;
