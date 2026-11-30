import { render } from "@testing-library/react-native";
import { PaperProvider } from "react-native-paper";
import { TopicMenu } from "./index";

const defaultProps = {
  onClose: jest.fn(),
  onCreateWord: jest.fn(),
  wordVisible: true,
  translationVisible: true,
  toggleVisibleState: jest.fn(),
  isShared: false,
  isMyTopic: true,
  onShare: jest.fn(),
};

const renderMenu = (props: Partial<React.ComponentProps<typeof TopicMenu>> = {}) =>
  render(
    <PaperProvider>
      <TopicMenu {...defaultProps} {...props} />
    </PaperProvider>
  );

describe("TopicMenu — ownership gates", () => {
  it("hides Create Word, Create by Topic and Share topic when isMyTopic is false", () => {
    const { queryByText } = renderMenu({ isMyTopic: false });

    expect(queryByText("Create Word")).toBeNull();
    expect(queryByText("Create by Topic")).toBeNull();
    expect(queryByText("Share topic")).toBeNull();
  });

  it("shows Create Word, Create by Topic and Share topic when isMyTopic is true", () => {
    const { getByText } = renderMenu({ isMyTopic: true });

    expect(getByText("Create Word")).toBeTruthy();
    expect(getByText("Create by Topic")).toBeTruthy();
    expect(getByText("Share topic")).toBeTruthy();
  });

  it("shows Shared label instead of Share topic when already shared", () => {
    const { getByText, queryByText } = renderMenu({ isMyTopic: true, isShared: true });

    expect(getByText("Shared")).toBeTruthy();
    expect(queryByText("Share topic")).toBeNull();
  });

  it("always shows visibility toggles regardless of ownership", () => {
    const { getAllByText: withoutOwner } = renderMenu({ isMyTopic: false });
    expect(withoutOwner("Show word").length).toBeGreaterThan(0);

    const { getAllByText: withOwner } = renderMenu({ isMyTopic: true });
    expect(withOwner("Show word").length).toBeGreaterThan(0);
  });
});