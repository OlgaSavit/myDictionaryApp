import ScreenLayout from '@/components/ui/layout/ScreenLayout';
import { HomeLayout } from '@/features/home/HomeLayout';
import { useCustomHeader } from '@/hooks/useCustomHeader';
import { TouchableOpacity } from 'react-native';
import { APP_ROUTER_PATH } from '@/constants/router';
import { useNavigation } from '@react-navigation/native';
import { HomeScreenNavigation } from '@/types/navigation';
import { IconButton } from '@/components/ui/IconButton';

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigation>();

  useCustomHeader({
    title: 'Home',
    headerRight: () => {
      return (
        <TouchableOpacity
          onPress={() => {
            navigation.navigate(APP_ROUTER_PATH.profile);
          }}
        >
          <IconButton size={24} icon="account" />
        </TouchableOpacity>
      );
    },
  });

  return (
    <ScreenLayout>
      <HomeLayout />
    </ScreenLayout>
  );
};

export default HomeScreen;
