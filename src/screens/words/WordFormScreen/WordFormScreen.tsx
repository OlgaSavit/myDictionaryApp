import { useMemo } from "react";
import { View } from "react-native";
import { FormProvider } from "react-hook-form";
import { Button, Dialog, Portal, Text } from "react-native-paper";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import FormScreenLayout from "@/components/ui/layout/FormScreenLayout";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { WordForm } from "@/features/words/components/WordForm";
import { useWordForm } from "@/features/words/hooks/useWordForm";
import { TopicStackParamList } from "@/types/navigation";
import { APP_ROUTER_PATH } from "@/constants/router";

type WordFormRouteProp = RouteProp<
  TopicStackParamList,
  typeof APP_ROUTER_PATH.wordForm
>;

const WordFormScreen = () => {
  const navigation = useNavigation();
  const route = useRoute<WordFormRouteProp>();
  const isEditMode = route.params.mode === "edit";
  const word = route.params.mode === "edit" ? route.params.word : undefined;
  const initialWord = route.params.mode === "create" ? route.params.initialWord : undefined;
  const { topicId } = route.params;
  const title = useMemo(
    () => (isEditMode ? "Edit Word" : "Add Word"),
    [isEditMode]
  );
  const {
    methods,
    submit,
    isLoading,
    attachDialog,
    dismissAttachDialog,
    confirmAttach,
  } = useWordForm({
    word,
    topicId,
    initialWord,
    onSuccess: () => navigation.goBack(),
  });

  useCustomHeader({ title });

  return (
    <>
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
                {isEditMode ? "Save changes" : "Create word"}
              </Button>
            </View>
          }
        >
          <WordForm />
        </FormScreenLayout>
      </FormProvider>

      <Portal>
        <Dialog
          visible={attachDialog != null}
          onDismiss={dismissAttachDialog}
        >
          <Dialog.Title>Word already exists</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">
              This word is in your dictionary, attach it to this topic?
            </Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={dismissAttachDialog}>Disagree</Button>
            <Button onPress={confirmAttach}>Agree</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </>
  );
};

export default WordFormScreen;