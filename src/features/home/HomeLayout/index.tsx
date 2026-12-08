import { View } from 'react-native';
import { styles } from './styles';
import { ActivityIndicator, MD2Colors } from 'react-native-paper';
import { WordProgressCard } from '@/components/ui/WordProgressCard';
import { useUserInfo } from '@/features/home/HomeLayout/hooks/useUserInfo';
import { useUserStore } from '@/store/user/store';
import { useInfoStore } from '@/store/info/store';
import { TopUsers } from '@/components/ui/TopUsers';
import { useTopUsers } from '@/features/home/HomeLayout/hooks/useTopUsers';

export const HomeLayout = () => {
  const { isLoading } = useUserInfo();
  const { isLoading: isLoadingTopUsers } = useTopUsers();
  const userInfo = useUserStore((s) => s.user);
  const topUsers = useInfoStore((s) => s.topUsers);
  return (
    <View style={styles.wrapperLayout}>
      {isLoading ? (
        <ActivityIndicator animating={true} color={MD2Colors.red800} />
      ) : (
        <>
          {userInfo && (
            <WordProgressCard
              username={userInfo.name}
              wordsDone={userInfo.statistic.wordsDone}
              wordsTranslate={userInfo.statistic.wordsTranslate}
              wordsWrite={
                userInfo.statistic.words -
                userInfo.statistic.wordsDone -
                userInfo.statistic.wordsTranslate
              }
              topicWords={userInfo.statistic.topicWords}
              testedWords={userInfo.statistic.words}
            />
          )}
        </>
      )}

      <View
        style={{
          marginTop: 16,
          flex: 1,
        }}
      >
        {isLoadingTopUsers ? (
          <ActivityIndicator animating={true} color={MD2Colors.red800} />
        ) : (
          <TopUsers topUsers={topUsers} />
        )}
      </View>
    </View>
  );
};
