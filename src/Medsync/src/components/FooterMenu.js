import { View, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <TouchableOpacity onPress={() => console.log("Home")}>
        <MaterialIcons name="home" size={32} color="white" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => console.log("Busca")}>
        <MaterialIcons name="calendar-month" size={28} color="white" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => console.log("Favoritos")}>
        <MaterialIcons name="description" size={28} color="white" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => console.log("Perfil")}>
        <MaterialIcons name="person" size={32} color="white" />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    height: 90,
    borderTopWidth: 1,
    borderColor: "#5DADE2",
    backgroundColor: "#5DADE2",
    paddingHorizontal: 30,
    paddingBottom: 15,
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
  },
});
