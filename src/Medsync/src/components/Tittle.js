import { Text, StyleSheet } from "react-native";

export default function Title() {
  return <Text style={styles.title}>Encontre seu especialista</Text>;
}

const styles = StyleSheet.create({
  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
});
