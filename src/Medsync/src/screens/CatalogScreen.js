import { View, StyleSheet, ScrollView } from "react-native";
import CardCatalog from "../components/CardCatalog";

export default function HomeScreen() {
  return (
    <View style={styles.container}>
      <ScrollView>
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
    backgroundColor: "red",
  },
});
