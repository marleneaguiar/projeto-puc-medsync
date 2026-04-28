import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { Appbar, Provider as PaperProvider } from "react-native-paper";
import Container from "./src/components/Container";
import Header from "./src/components/Header";
import Body from "./src/components/Body";

export default function App() {

  return (
    <PaperProvider>
      <Container>
        <Header title={'Página Inicial'}/>
        <Body>
          <Text>Olá galera!!</Text>
          <StatusBar style="auto" />
        </Body>
     </Container>
    </PaperProvider>
  );
}