import { HelperText, TextInput } from 'react-native-paper';
import { Controller, RegisterOptions, useFormContext } from 'react-hook-form';
import { View } from 'react-native';

type Props = {
  name: string;
  label: string;
  rules?: RegisterOptions;
} & React.ComponentProps<typeof TextInput>;

const FormTextInput = ({ name, label, rules, ...props }: Props) => {
  const {
    control,
    formState: { errors },
  } = useFormContext();
  const error = errors?.[name];
  const message = typeof error?.message === 'string' ? error.message : undefined;
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { value, onChange, onBlur } }) => (
        <View>
          <TextInput
            label={label}
            value={value}
            mode={props.mode ?? 'outlined'}
            onChangeText={onChange}
            onBlur={onBlur}
            error={!!error}
            {...props}
          />
          {!!message && (
            <HelperText type="error" visible>
              {message}
            </HelperText>
          )}
        </View>
      )}
    />
  );
};
export default FormTextInput;
