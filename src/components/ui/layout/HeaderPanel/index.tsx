import { Appbar, useTheme } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";



const HeaderPanel=({...props})=>{
  const navigation = useNavigation();
  const canGoBack = navigation.canGoBack();
  const theme = useTheme();
  const _goBack = () =>{
    navigation.goBack();
  }
  return (
    <Appbar.Header
      style={{
        backgroundColor: theme.colors.secondaryContainer,
        paddingHorizontal: 12,
      }}
    >
      {canGoBack && (
        <Appbar.BackAction
          iconColor={theme.colors.onBackground}
          size={15}
          onPress={_goBack}
        />
      )}

      <Appbar.Content title={props.title} mode={"center-aligned"} />
      {props.headerLeft?.()}
    </Appbar.Header>
  );
}
export default HeaderPanel;