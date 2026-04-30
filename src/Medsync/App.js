import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { Appbar, Provider as PaperProvider } from "react-native-paper";

import Home from "./src/Pages/Home";

export default function App() {
  return (
    <PaperProvider>
        <Home />
    </PaperProvider>
  );
}
