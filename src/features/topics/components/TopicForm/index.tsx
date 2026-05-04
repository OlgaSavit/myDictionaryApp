import FormTextInput from "@/components/ui/form/FormTextInput";
import { useFormContext } from "react-hook-form";
import { View } from "react-native";
import { HelperText } from "react-native-paper";
import { topicFormStyles } from "./styles";

const TopicForm = () => {
  const {
    formState: { errors },
  } = useFormContext();
  const serverMessage =
    typeof errors.root?.server?.message === "string"
      ? errors.root.server.message
      : undefined;

  return (
    <View style={topicFormStyles.wrapper}>
      <FormTextInput
        name="title"
        label="Title"
        autoCapitalize="sentences"
        autoCorrect={false}
        returnKeyType="done"
      />
      <FormTextInput
        name="subtitle"
        label="Subtitle"
        autoCapitalize="sentences"
        autoCorrect={false}
        returnKeyType="done"
      />
      <FormTextInput
        multiline={true}
        name="description"
        label="Description"
        autoCapitalize="sentences"
        autoCorrect={false}
        returnKeyType="done"
      />
      {!!serverMessage && (
        <HelperText type="error" visible>
          {serverMessage}
        </HelperText>
      )}
    </View>
  );
};

export default TopicForm;
