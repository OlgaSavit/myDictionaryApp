import FormTextInput from '@/components/ui/form/FormTextInput';
import { translateWordRequest } from '@/api/requests/words';
import { useState } from 'react';
import { Controller, useFormContext } from 'react-hook-form';
import { View } from 'react-native';
import { HelperText, Menu, Switch, Text, TextInput } from 'react-native-paper';
import EmojiPicker, { type EmojiType } from 'rn-emoji-keyboard';
import { wordFormStyles } from './styles';

const VERSION_OPTIONS = [1, 2, 3, 4, 5];

const WordForm = () => {
  const {
    control,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext();
  const [menuVisible, setMenuVisible] = useState(false);
  const [isTranslating, setIsTranslating] = useState(false);
  const [emojiPickerOpen, setEmojiPickerOpen] = useState(false);
  const serverMessage =
    typeof errors.root?.server?.message === 'string' ? errors.root.server.message : undefined;

  const handleTranslate = async () => {
    const word = watch('word');
    if (!word?.trim()) return;
    setIsTranslating(true);
    try {
      const translation = await translateWordRequest(word.trim());
      console.log('Translation:', translation);
      if (typeof translation.translatedText === 'string') {
        setValue('wordTranslate', translation.translatedText, {
          shouldValidate: true,
        });
      }
    } finally {
      setIsTranslating(false);
    }
  };

  return (
    <View style={wordFormStyles.wrapper}>
      <FormTextInput
        name="word"
        label="Word"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="next"
      />
      <FormTextInput
        name="wordPhonetic"
        label="Phonetic"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="next"
      />
      <FormTextInput
        name="wordTranslate"
        label="Translation"
        autoCapitalize="none"
        autoCorrect={false}
        returnKeyType="next"
        right={
          <TextInput.Icon
            icon="translate"
            loading={isTranslating}
            disabled={isTranslating}
            onPress={handleTranslate}
          />
        }
      />
      <Controller
        control={control}
        name="version"
        render={({ field: { value, onChange } }) => (
          <Menu
            visible={menuVisible}
            onDismiss={() => setMenuVisible(false)}
            anchor={
              <TextInput
                label="Version"
                value={value != null ? String(value) : ''}
                mode="outlined"
                editable={false}
                right={<TextInput.Icon icon="chevron-down" />}
                onPressIn={() => setMenuVisible(true)}
              />
            }
          >
            {VERSION_OPTIONS.map((v) => (
              <Menu.Item
                key={v}
                title={String(v)}
                onPress={() => {
                  onChange(v);
                  setMenuVisible(false);
                }}
              />
            ))}
          </Menu>
        )}
      />
      <Controller
        control={control}
        name="emoji"
        render={({ field: { value } }) => (
          <>
            <TextInput
              label="Emoji"
              value={value ?? ''}
              mode="outlined"
              editable={false}
              right={
                value ? (
                  <TextInput.Icon
                    icon="close"
                    onPress={() => setValue('emoji', null, { shouldValidate: true })}
                  />
                ) : (
                  <TextInput.Icon
                    icon="emoticon-outline"
                    onPress={() => setEmojiPickerOpen(true)}
                  />
                )
              }
              onPressIn={() => setEmojiPickerOpen(true)}
            />
            <EmojiPicker
              open={emojiPickerOpen}
              onClose={() => setEmojiPickerOpen(false)}
              onEmojiSelected={(emoji: EmojiType) => {
                setValue('emoji', (value ?? '') + emoji.emoji, { shouldValidate: true });
              }}
            />
          </>
        )}
      />
      <Controller
        control={control}
        name="withVoice"
        render={({ field: { value, onChange } }) => (
          <View style={wordFormStyles.switchRow}>
            <Text variant="bodyMedium">Generate voice</Text>
            <Switch value={!!value} onValueChange={onChange} />
          </View>
        )}
      />
      {!!serverMessage && (
        <HelperText type="error" visible>
          {serverMessage}
        </HelperText>
      )}
    </View>
  );
};

export { WordForm };
