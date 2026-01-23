import { Avatar, Button, Card, Text } from "react-native-paper";
import ScreenLayout from "@/shared/ui/ScreenLayout";
import { useNavigation, useNavigationState } from "@react-navigation/native";
import { Navigation } from "@/types/navigation";
import { APP_ROUTER_PATH } from "constants/router";
import { useLayoutEffect } from "react";



const ProfileScreen=()=>{
  const navigation = useNavigation<Navigation>();
  const routes = useNavigationState((state) => state.routeNames);
  console.log("ProfileScreen", routes);
  console.log("N", navigation);
  useLayoutEffect(() => {
    navigation.setOptions({
      headerLeft: () => (
        <Text
          onPress={() => {
            console.log("p");
          }}
        >
          99
        </Text>
      ),
    });
  },[navigation])

  return (
    <ScreenLayout>
      <Card>
        <Card.Title
          title="Card Title"
          subtitle="Card Subtitle"
        />
        <Card.Content>
          <Text variant="titleLarge">Card title</Text>
          <Text variant="bodyMedium">Card content</Text>
        </Card.Content>
        <Card.Cover source={{ uri: "https://picsum.photos/700" }} />
        <Card.Actions>
          <Button>Cancel</Button>
          <Button
            onPress={() => {
              navigation.navigate(APP_ROUTER_PATH.tabs, {
                screen: APP_ROUTER_PATH.home,
              });
            }}
          >
            Home
          </Button>
        </Card.Actions>
      </Card>
    </ScreenLayout>
  );
}
export default ProfileScreen;