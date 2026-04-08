import {  View } from "react-native";
import { styles } from "./styles";
import { ActivityIndicator, MD2Colors } from "react-native-paper";
import { WordProgressCard } from "@/components/ui/WordProgressCard";
import { useUserInfo } from "@/features/home/HomeLayout/hooks/useUserInfo";
import { useUserStore } from "@/store/user/store";

export const HomeLayout = () => {
  const { isLoading } = useUserInfo();
  const userInfo = useUserStore((s) => s.user);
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
    </View>
  );
}