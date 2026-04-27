import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  wrapperLayout: {
    flex: 1,
    padding: 16,
  },
  list: {
    flex: 1,
  },
  listContainer: {
    flexGrow: 1,
    paddingBottom: 16,
  },
  emptyContainer: {
    flexGrow: 1,
    justifyContent: "center",
  },
  topicCard: {
    marginBottom: 12,
  },
  skeletonList: {
    gap: 12,
  },
  skeletonTitle: {
    height: 20,
    width: "68%",
    borderRadius: 8,
    backgroundColor: "#E3E6EA",
  },
  skeletonMeta: {
    height: 16,
    width: "32%",
    borderRadius: 8,
    backgroundColor: "#ECEFF3",
    marginTop: 12,
  },
});
