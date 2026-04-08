
import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { useTheme } from "@/hooks/useTheme";
import { HomeLayout } from "@/features/home/HomeLayout";

const HomeScreen=()=>{
  const theme = useTheme();
  console.log("theme1", theme);

  return (
    <ScreenLayout>
      <HomeLayout/>

    </ScreenLayout>
  );
}
export default HomeScreen;