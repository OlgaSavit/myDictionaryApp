import { useEffect, useMemo, useState } from "react";
import { PanResponder, ScrollView, View } from "react-native";
import { IconButton, useTheme } from "react-native-paper";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { APP_ROUTER_PATH } from "@/constants/router";
import { RootStackParamList } from "@/types/navigation";
import { useCurrentTopic } from "@/features/topics/hooks/useCurrentTopic";
import { useTopicStore } from "@/store/topic/store";
import { useCustomHeader } from "@/hooks/useCustomHeader";
import { useStudySession } from "@/features/study/hooks/useStudySession";
import { useResultFeedback } from "@/features/study/hooks/useResultFeedback";
import { ProgressBar } from "@/features/study/components/ProgressBar";
import { StudyToolbar } from "@/features/study/components/StudyToolbar";
import { LearnCard } from "@/features/study/components/LearnCard";
import { TranslateCard } from "@/features/study/components/TranslateCard";
import { WriteCard } from "@/features/study/components/WriteCard";
import { EmptyState } from "@/features/study/components/EmptyState";
import { SessionResults, type SessionResult } from "@/features/study/components/SessionResults";
import { getStyles } from "./styles";

type Props = NativeStackScreenProps<RootStackParamList, typeof APP_ROUTER_PATH.study>;

export const StudyScreen = ({ route, navigation }: Props) => {
  const { topicId, topicTitle } = route.params;
  const theme = useTheme();
  const styles = getStyles(theme);

  useCustomHeader({ title: topicTitle ?? "Study" });

  const bumpCurrentTopicRefreshVersion = useTopicStore(
    (state) => state.bumpCurrentTopicRefreshVersion
  );

  useEffect(() => {
    return () => {
      bumpCurrentTopicRefreshVersion();
    };
  }, []);

  const { topic, changeWordStatus } = useCurrentTopic({ topicId: String(topicId) });
  const words = topic?.words ?? [];

  const session = useStudySession({ words, changeWordStatus });

  const [results, setResults] = useState<SessionResult[]>([]);
  const [isComplete, setIsComplete] = useState(false);

  const handleComplete = () => {
    if (session.currentIndex >= session.total - 1) {
      setIsComplete(true);
    } else {
      session.goNext();
    }
  };

  const { animatedStyle, trigger, isAnimating } = useResultFeedback({
    onComplete: handleComplete,
  });

  const handleCardCheck = (correct: boolean) => {
    if (session.currentWord === null) return;
    session.commitAnswer(correct);
    setResults((prev) => [...prev, { word: session.currentWord!, correct }]);
    trigger(correct);
  };

  const handleRestart = () => {
    setResults([]);
    setIsComplete(false);
    session.restart();
  };

  const resetFilters = () => {
    session.setStatusFilter("all");
    if (session.favoritesOnly) session.toggleFavoritesOnly();
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_, { dx, dy }) =>
          !isAnimating && Math.abs(dx) > Math.abs(dy) * 1.5 && Math.abs(dx) > 10,
        onPanResponderRelease: (_, { dx }) => {
          if (dx < -50) session.goNext();
          else if (dx > 50) session.goPrev();
        },
      }),
    [isAnimating, session.goNext, session.goPrev]
  );

  const renderCard = () => {
    if (session.currentWord === null) {
      return <EmptyState onReset={resetFilters} />;
    }

    if (session.stage === "learn") {
      return <LearnCard word={session.currentWord} animatedStyle={animatedStyle} />;
    }

    if (session.stage === "translate") {
      return (
        <TranslateCard
          key={session.currentWord.id}
          word={session.currentWord}
          options={session.options}
          onCheck={handleCardCheck}
          animatedStyle={animatedStyle}
        />
      );
    }

    return (
      <WriteCard
        key={session.currentWord.id}
        word={session.currentWord}
        onCheck={handleCardCheck}
        animatedStyle={animatedStyle}
      />
    );
  };

  if (isComplete) {
    return (
      <SessionResults
        results={results}
        onRestart={handleRestart}
        onBack={() => navigation.goBack()}
      />
    );
  }

  return (
    <View style={styles.container}>
      <ProgressBar
        current={session.currentIndex + 1}
        total={session.total}
      />

      <StudyToolbar
        stage={session.stage}
        onStageChange={session.setStage}
        statusFilter={session.statusFilter}
        onStatusChange={session.setStatusFilter}
        favoritesOnly={session.favoritesOnly}
        onToggleFavorites={session.toggleFavoritesOnly}
        total={session.total}
      />

      <ScrollView
        style={styles.cardArea}
        contentContainerStyle={{ justifyContent: "center", flexGrow: 1 }}
        {...panResponder.panHandlers}
      >
        {renderCard()}
      </ScrollView>

      <View style={styles.bottomBar}>
        <IconButton
          icon="chevron-left"
          size={28}
          disabled={session.currentIndex === 0 || isAnimating}
          onPress={session.goPrev}
          accessibilityLabel="Previous word"
        />
        <View style={styles.bottomCheckButton} />
        <IconButton
          icon="chevron-right"
          size={28}
          disabled={session.currentIndex === session.total - 1 || isAnimating}
          onPress={session.goNext}
          accessibilityLabel="Next word"
        />
      </View>
    </View>
  );
};