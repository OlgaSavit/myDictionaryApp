import { View } from 'react-native';
import { Avatar, Button, Card, Divider, List, Text, useTheme } from 'react-native-paper';
import ScreenLayout from '@/components/ui/layout/ScreenLayout';
import { useUserStore } from '@/store/user/store';
import { useAuthStore } from '@/store/auth/store';
import { getStyles } from './styles';

const ProfileScreen = () => {
  const theme = useTheme();
  const styles = getStyles(theme);
  const user = useUserStore((s) => s.user);
  const clearUser = useUserStore((s) => s.clearUser);
  const clearToken = useAuthStore((s) => s.clearToken);

  const handleLogout = () => {
    clearToken();
    clearUser();
  };

  if (!user) return null;

  const joinDate = new Date(user.createdAt).toLocaleDateString('uk-UA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const daysSinceJoin = Math.floor(
    (Date.now() - new Date(user.createdAt).getTime()) / (1000 * 60 * 60 * 24),
  );

  const initials = user.name
    .split(' ')
    .map((w) => w[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <ScreenLayout>
      <View style={styles.header}>
        <Avatar.Text size={72} label={initials} />
        <Text variant="headlineSmall" style={styles.name}>
          {user.name}
        </Text>
        <Text variant="bodyMedium" style={styles.email}>
          {user.email}
        </Text>
        <Text variant="labelSmall" style={styles.joinDate}>
          Учасник з {joinDate} ({daysSinceJoin} дн.)
        </Text>
      </View>

      <Card style={styles.statsCard}>
        <Card.Content style={styles.statsGrid}>
          <View style={styles.statItem}>
            <Text variant="headlineMedium" style={styles.statValue}>
              {user.statistic.words}
            </Text>
            <Text variant="labelSmall" style={styles.statLabel}>
              Всього слів
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text variant="headlineMedium" style={styles.statValue}>
              {user.statistic.wordsDone}
            </Text>
            <Text variant="labelSmall" style={styles.statLabel}>
              Вивчено
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text variant="headlineMedium" style={styles.statValue}>
              {user.statistic.wordsTranslate}
            </Text>
            <Text variant="labelSmall" style={styles.statLabel}>
              Переклад
            </Text>
          </View>
          <View style={styles.statItem}>
            <Text variant="headlineMedium" style={styles.statValue}>
              {user.statistic.topicWords}
            </Text>
            <Text variant="labelSmall" style={styles.statLabel}>
              У темах
            </Text>
          </View>
        </Card.Content>
      </Card>

      <Card style={styles.infoCard}>
        <List.Item
          title="Email"
          description={user.email}
          left={(props) => <List.Icon {...props} icon="email-outline" />}
        />
        <Divider />
        <List.Item
          title="Дата реєстрації"
          description={joinDate}
          left={(props) => <List.Icon {...props} icon="calendar-outline" />}
        />
      </Card>

      <Button
        mode="outlined"
        icon="logout"
        onPress={handleLogout}
        style={styles.logoutButton}
        textColor={theme.colors.error}
      >
        Вийти
      </Button>
    </ScreenLayout>
  );
};

export default ProfileScreen;
