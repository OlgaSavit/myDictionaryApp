import { useMemo } from "react";
import { View } from "react-native";
import { FormProvider } from "react-hook-form";
import { Button } from "react-native-paper";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import FormScreenLayout from "@/components/ui/layout/FormScreenLayout";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import TopicForm from "@/features/topics/components/TopicForm";
import { useTopicForm } from "@/features/topics/hooks/useTopicForm";
import { TopicStackParamList } from "@/types/navigation";
import { APP_ROUTER_PATH } from "@/constants/router";

type TopicFormRouteProp = RouteProp<
  TopicStackParamList,
  typeof APP_ROUTER_PATH.topicForm
>;

const TopicFormScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<TopicFormRouteProp>();
  const isEditMode = route.params.mode === "edit";
  const topic = route.params.mode === "edit" ? route.params.topic : undefined;
  const title = useMemo(
    () => (isEditMode ? "Edit Topic" : "Add Topic"),
    [isEditMode]
  );
  const { methods, submit, isLoading } = useTopicForm({
    topic,
    onSuccess: () => navigation.goBack(),
  });

  useCustomHeader({ title });

  return (
    <FormProvider {...methods}>
      <FormScreenLayout
        footer={
          <View style={{ gap: 8 }}>
            <Button
              mode="contained"
              onPress={submit}
              loading={isLoading}
              disabled={isLoading}
            >
              {isEditMode ? "Save changes" : "Create topic"}
            </Button>
          </View>
        }
      >
        <TopicForm />
      </FormScreenLayout>
    </FormProvider>
  );
};

export default TopicFormScreen;
