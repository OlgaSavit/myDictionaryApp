
import ScreenLayout from "@/components/ui/layout/ScreenLayout";
import { useTheme } from "@/hooks/useTheme";
import { HomeLayout } from "@/features/home/HomeLayout";

const HomeScreen=()=>{
  const theme = useTheme();

  return (
    <ScreenLayout>
      <HomeLayout/>

    </ScreenLayout>
  );
}
export default HomeScreen;