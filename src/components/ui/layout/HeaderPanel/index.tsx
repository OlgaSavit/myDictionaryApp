import { Appbar, useTheme } from "react-native-paper";
import { useNavigation } from "@react-navigation/native";
import { NativeStackHeaderProps } from "@react-navigation/native-stack";
import { View } from "react-native";
import { APP_ROUTER_PATH } from "@/constants/router";

type HeaderPanelProps = NativeStackHeaderProps;

const HeaderPanel = ({ back, options, route }: HeaderPanelProps) => {
  const navigation = useNavigation();
  const canGoBack = !!back && route.name !== APP_ROUTER_PATH.tabs;
  const theme = useTheme();

  const handleGoBack = () => {
    navigation.goBack();
  };

  return (
    <Appbar.Header
      style={{
        backgroundColor: theme.colors.elevation.level2,
        paddingHorizontal: 12,
      }}
    >
      <View style={{ minWidth: 100,    justifyContent: "center" }}>
        {options.headerLeft
          ? options.headerLeft({
              tintColor: theme.colors.onBackground,
              canGoBack,
            })
          : canGoBack && (
              <Appbar.BackAction
                iconColor={theme.colors.onBackground}
                size={20}
                onPress={handleGoBack}
              />
            )}
      </View>
      <Appbar.Content
        titleStyle={{ color: theme.colors.onPrimaryContainer }}

        title={
          typeof options.headerTitle === "string"
            ? options.headerTitle
            : options.title ?? route.name
        }
        mode={"center-aligned"}
      />
      <View
        style={{
          minWidth: 100,
          alignItems: "flex-end",
          justifyContent: "center",
        }}
      >
        {options.headerRight?.({
          tintColor: theme.colors.onBackground,
          canGoBack,
        })}
      </View>
    </Appbar.Header>
  );
};

export default HeaderPanel;
