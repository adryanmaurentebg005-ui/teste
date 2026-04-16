import { Slot, usePathname } from "expo-router";
import { StatusBar } from 'expo-status-bar';
import { View } from "react-native";
import { BottomNav } from "../src/components/BottomNav";
import "../src/styles/global.css";

export default function MainLayout() {

  const pathname = usePathname();
  const showBottomNav = pathname !== "/" && !pathname?.startsWith("/auth");

  return (
    <View style={{ flex: 1 }}>
      {/* O Slot renderiza a página atual (home, children, etc) */}
      <View style={{ flex: 1 }}>
      
        <Slot />
      </View>

      <StatusBar style="light" translucent backgroundColor="transparent" />
      {showBottomNav && <BottomNav />}

    </View>
  );
}
