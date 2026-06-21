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
import React from "react";
import { Provider as PaperProvider } from "react-native-paper";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

// Importação das telas
import Login from "./src/screens/Login";
import Cadastro from "./src/screens/Cadastro";
import EsqueceuSenha from "./src/screens/Esqueceusuasenha";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <PaperProvider>
      <NavigationContainer>
        <Stack.Navigator
          initialRouteName="Login"
          screenOptions={{
            headerShown: false,
          }}
        >
          <Stack.Screen
            name="Login"
            component={Login}
          />

          <Stack.Screen
            name="Cadastro"
            component={Cadastro}
          />

          <Stack.Screen
            name="EsqueceuSenha"
            component={EsqueceuSenha} 
          />

        </Stack.Navigator>
      </NavigationContainer>
    </PaperProvider>
  );
}