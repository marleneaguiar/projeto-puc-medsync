import { View, StyleSheet, TouchableOpacity } from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";

export default function Footer() {
  const navigation = useNavigation();

  return (
    <View style={styles.footer}>
      <TouchableOpacity onPress={() => navigation.navigate("Home")}>
        <MaterialIcons name="home" size={32} color="white" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate("MinhasConsultas")}>
        <MaterialIcons name="calendar-month" size={28} color="white" />
      </TouchableOpacity>

      <TouchableOpacity onPress={() => {
        console.log("Navegando para Prescriptions");
        navigation.navigate("Prescriptions");
      }}>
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
