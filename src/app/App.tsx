
import RootNavigator from "./navigation/RootNavigator";
import { ThemeProvider } from "@/providers/ThemeProvider";
export default function App() {


  return (
    <ThemeProvider>
        <RootNavigator />
    </ThemeProvider>
  );

}
