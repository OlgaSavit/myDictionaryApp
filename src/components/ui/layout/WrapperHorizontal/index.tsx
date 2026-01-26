import { StyleProp, View, ViewStyle } from "react-native";

type Props = {
  customStyle?: StyleProp<ViewStyle>;
  children: React.ReactNode;
};

const WrapperHorizontal = ({ children,customStyle }: Props) => {
  return (
    <View style={[{ paddingHorizontal: 16 }, customStyle]}>{children}</View>
  );
};
export default WrapperHorizontal;