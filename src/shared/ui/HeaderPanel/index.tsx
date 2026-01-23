import { View,Text } from "react-native";
import { Appbar } from "react-native-paper";
import { useTheme } from "hooks/useTheme";
import { useNavigation } from "@react-navigation/native";


const HeaderPanel=({...props})=>{
  const {paperTheme} = useTheme();
  const navigation = useNavigation();
  const canGoBack = navigation.canGoBack();
  const _goBack = () =>{
    navigation.goBack();
  }
  return (
    <Appbar.Header
      style={{ backgroundColor: paperTheme.colors.primaryContainer,paddingHorizontal:12 }}
    >
      {canGoBack && (
        <Appbar.BackAction
          iconColor={paperTheme.colors.onBackground}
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