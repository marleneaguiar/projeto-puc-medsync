import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { Provider as PaperProvider, DefaultTheme } from "react-native-paper";

import { SafeAreaProvider } from "react-native-safe-area-context";
import { NavigationContainer } from "@react-navigation/native";

import Main from "./src/navigations/main";

import Container from "./src/components/Container";
import Header from "./src/components/Header";
import Body from "./src/components/Body";
import FooterMenu from "./src/components/FooterMenu";
import CatalogScreen from "./src/screens/CatalogScreen";

const theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    primary: "#5DADE2",
  },
};

export default function App() {
  console.log("[App] Inicializando o aplicativo");
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <PaperProvider theme={theme}>
          <Main />
        </PaperProvider>
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
