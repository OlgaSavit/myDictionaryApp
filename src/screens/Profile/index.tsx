import { Avatar, Button, Card, Text } from "react-native-paper";
import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { useNavigation } from "@react-navigation/native";
import { Navigation } from "@/types/navigation";
import { APP_ROUTER_PATH } from "@/constants/router";
import useAppHeaderOptions from "@/hooks/useAppHeaderOptions";



const ProfileScreen=()=>{
  const navigation = useNavigation<Navigation>();
  useAppHeaderOptions(() => ({
      headerLeft: () => (
        <Text
          onPress={() => {
            console.log("profile left");
          }}
        >
          99
        </Text>
      ),
    }));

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
