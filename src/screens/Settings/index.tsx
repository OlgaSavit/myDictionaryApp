import { useState } from 'react';
import { View } from 'react-native';
import ScreenLayout from '@/components/ui/layout/ScreenLayout';
import { Text, Switch, Divider, Button, Dialog, Portal } from 'react-native-paper';
import { useUIStore } from '@/store/ui/store';
import WrapperHorizontal from '@/components/ui/layout/WrapperHorizontal';
import { useAuthStore } from '@/store/auth/store';

const SettingsScreen = () => {
  const themeMode = useUIStore((s) => s.themeMode);
  const toggleTheme = useUIStore((s) => s.toggleTheme);
  const clearToken = useAuthStore((s) => s.clearToken);
  const [isLogoutDialogVisible, setIsLogoutDialogVisible] = useState(false);

  const onLogoutPress = () => setIsLogoutDialogVisible(true);
  const onCloseLogoutDialog = () => setIsLogoutDialogVisible(false);
  const onConfirmLogout = () => {
    onCloseLogoutDialog();
    clearToken();
  };

  return (
    <ScreenLayout>
      <WrapperHorizontal>
        <View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 16,
              paddingVertical: 16,
            }}
          >
            <Text variant={'titleMedium'}>Dark theme</Text>
            <Switch value={themeMode === 'dark'} onValueChange={toggleTheme} />
          </View>
          <Divider />
          <Button
            mode="contained-tonal"
            icon="logout"
            onPress={onLogoutPress}
            contentStyle={{ height: 48 }}
            style={{ marginTop: 16, borderRadius: 12 }}
          >
            Вийти
          </Button>
        </View>
      </WrapperHorizontal>
      <Portal>
        <Dialog visible={isLogoutDialogVisible} onDismiss={onCloseLogoutDialog}>
          <Dialog.Title>Підтвердження виходу</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">Точно вийти з акаунта?</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={onCloseLogoutDialog}>Скасувати</Button>
            <Button onPress={onConfirmLogout}>Вийти</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </ScreenLayout>
  );
};
export default SettingsScreen;
