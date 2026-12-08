import { useState, useEffect } from 'react';
import { ScrollView, TextInput, StyleSheet } from 'react-native';
import { Button, Dialog, Portal, useTheme } from 'react-native-paper';

type TopicDescriptionDialogProps = {
  title: string;
  description: string;
  visible: boolean;
  onDismiss: () => void;
  onAddWord?: (word: string) => void;
};

export const TopicDescriptionDialog = ({
  title,
  description,
  visible,
  onDismiss,
  onAddWord,
}: TopicDescriptionDialogProps) => {
  const theme = useTheme();
  const [selection, setSelection] = useState({ start: 0, end: 0 });

  useEffect(() => {
    if (!visible) {
      setSelection({ start: 0, end: 0 });
    }
  }, [visible]);

  const selectedText = description.slice(selection.start, selection.end).trim();
  const hasSelection = onAddWord != null && selectedText.length > 0;

  return (
    <Portal>
      <Dialog style={{ maxHeight: 500 }} visible={visible} onDismiss={onDismiss}>
        <Dialog.Title>{title}</Dialog.Title>
        <Dialog.ScrollArea style={{ paddingHorizontal: 0, paddingVertical: 8 }}>
          <ScrollView>
            <Dialog.Content>
              <TextInput
                value={description}
                editable={true}
                showSoftInputOnFocus={false}
                caretHidden={!hasSelection}
                autoCorrect={false}
                spellCheck={false}
                contextMenuHidden={false}
                multiline
                scrollEnabled={false}
                selectionColor="#4F46E5"
                onSelectionChange={({ nativeEvent }) => setSelection(nativeEvent.selection)}
                style={[styles.descriptionText, { color: theme.colors.onSurface }]}
              />
            </Dialog.Content>
          </ScrollView>
        </Dialog.ScrollArea>
        <Dialog.Actions>
          {hasSelection ? (
            <Button
              onPress={() => {
                setSelection({ start: 0, end: 0 });
                onAddWord(selectedText);
              }}
            >
              Add to dictionary
            </Button>
          ) : null}
          <Button onPress={onDismiss}>Close</Button>
        </Dialog.Actions>
      </Dialog>
    </Portal>
  );
};

const styles = StyleSheet.create({
  descriptionText: {
    fontSize: 14,
    lineHeight: 20,
  },
});
