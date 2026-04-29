import { View, Text, StyleSheet, ScrollView } from "react-native";
import CardCatalog from "../components/CardCatalog";
import Tittle from "../components/Tittle";

function SearchInput() {
  return (
    <View>
      <Text>Buscar médico</Text>
    </View>
  );
}

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <Tittle />
      <SearchInput />
      <ScrollView contentContainerStyle={styles.content}>
        <CardCatalog />
        <CardCatalog />
        <CardCatalog />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 32,
    paddingVertical: 20,
    backgroundColor: "fff",
  },

  content: {
    gap: 8,
  },
});
