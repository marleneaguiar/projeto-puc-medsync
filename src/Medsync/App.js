import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { Appbar, Provider as PaperProvider } from "react-native-paper";
import Container from "./src/components/Container";
import Header from "./src/components/Header";
import Body from "./src/components/Body";
import CatalogScreen from "../Medsync/src/screens/CatalogScreen";

export default function App() {
  return (
    <PaperProvider>
      <Container>
        <Header title={"Página Inicial"} />
        <Body>
          <View>
            <CatalogScreen />
          </View>
          <StatusBar style="auto" />
        </Body>
      </Container>
    </PaperProvider>
  );
}
