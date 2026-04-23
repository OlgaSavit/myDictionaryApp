import { Appbar, useTheme } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { View } from "react-native";
import { APP_ROUTER_PATH } from "@/constants/router";



const HeaderPanel=({...props})=>{
  const navigation = useNavigation();
  const canGoBack = !!props.back && props.routeName !== APP_ROUTER_PATH.tabs;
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
      <View style={{ minWidth: 80, justifyContent: "center" }}>
        {props.headerLeft
          ? props.headerLeft({
              tintColor: theme.colors.onBackground,
              canGoBack,
            })
          : canGoBack && (
              <Appbar.BackAction
                iconColor={theme.colors.onBackground}
                size={20}
                onPress={_goBack}
              />
            )}
      </View>
      <Appbar.Content title={props.title} mode={"center-aligned"}  />
      <View
        style={{
          minWidth: 80,
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        {props.headerRight?.({
          tintColor: theme.colors.onBackground,
          canGoBack,
        })}
      </View>
    </Appbar.Header>
  );
}
export default HeaderPanel;
