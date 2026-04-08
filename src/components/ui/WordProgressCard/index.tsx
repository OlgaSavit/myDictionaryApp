import {  Button, Card, Text } from "react-native-paper";
import { View } from "react-native";
import { PROGRESS_COLORS } from "@/constants/colors";
import { PROGRESS_STATUS, WORD_STATUS } from "@/constants/status";
type IProps = {
  username: string;
  wordsDone?: number;
  wordsTranslate?: number;
  wordsWrite?: number;
  topicWords?: number;
  testedWords?: number;
};
export const WordProgressCard = ({
  username = "Olga",
  wordsDone,
  wordsTranslate,
  wordsWrite,
  topicWords,
  testedWords,
}: IProps) => {
  const statsInfo = [
    {
      label: "Words Total ",
      status: PROGRESS_STATUS.TOTAL,
      value: topicWords ?? 0,
    },
    {
      label: "Words Tested",
      status: PROGRESS_STATUS.TESTED,
      value: testedWords??0,
    },
    {
      label: "Words Done",
      status: PROGRESS_STATUS.DONE,
      value: wordsDone ?? 0,
    },
    {
      label: "Words Translate",
      status: PROGRESS_STATUS.TRANSLATE,
      value: wordsTranslate ?? 0,
    },
    {
      label: "Words Write",
      status: PROGRESS_STATUS.WRITE,
      value: wordsWrite ?? 0,
    },
  ];
  return (
    <Card>
      <Card.Content>
        <Text variant="titleLarge">
          Your progress,<Text style={{ fontWeight: "600" }}>{username}</Text>
        </Text>
        <View
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 8,
            marginTop: 16,
          }}
        >
          {statsInfo?.map((item, index) => (
            <View
              key={index}
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Text style={{ fontWeight: "600" }}>{item.label}:</Text>
              <Text
                style={{
                  color: PROGRESS_COLORS[item.status],
                  fontWeight: "600",
                }}
              >
                {item.value}
              </Text>
            </View>
          ))}
        </View>
      </Card.Content>
    </Card>
  );
};