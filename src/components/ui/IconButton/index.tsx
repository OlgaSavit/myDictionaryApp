import { IconButton as IconButtonRP, IconButtonProps, useTheme } from 'react-native-paper';
export const IconButton = ({ ...props }: IconButtonProps) => {
  const theme = useTheme();
  return (
    <IconButtonRP
      mode={'contained'}
      iconColor={theme.colors.onPrimaryContainer}
      containerColor={theme.colors.primaryContainer}
      {...props}
    />
  );
};
