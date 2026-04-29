import { View, Text, StyleSheet, Image } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import Tittle from "./Tittle";

export default function CardCatalog() {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image
          source={require("../../assets/doctor.avif")}
          style={styles.image}
        />
        <View style={styles.column}>
          <Text style={styles.name}>Dra. Lígia Barbosa</Text>
          <View style={styles.rowLocation}>
            <Text style={styles.specialty}>Pediatria |</Text>
            <View style={styles.rowStars}>
              <Ionicons name="star" size={8} color="#FFD700" />
              <Ionicons name="star" size={8} color="#FFD700" />
              <Ionicons name="star" size={8} color="#FFD700" />
              <Ionicons name="star" size={8} color="#FFD700" />
              <Text style={styles.avaliacao}>5.0</Text>
            </View>
          </View>
          <Text style={styles.description}>
            Disponível para atendimento em:
          </Text>
          <Text style={styles.disponibilidade}>Seg-Sex 1PM - 7PM</Text>
          <View style={styles.rowLocation}>
            <Ionicons name="location-outline" size={14} color="gray" />
            <Text style={styles.localizacao}>São Paulo - SP</Text>
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f7f7f7",
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderRadius: 12,
    marginBottom: 12,
  },

  name: {
    fontSize: 15,
    fontWeight: "bold",
    color: "#222",
  },

  specialty: {
    fontSize: 14,
    color: "#555",
  },

  avaliacao: {
    fontSize: "10",
    fontWeight: "light",
    color: "gray",
  },

  description: {
    fontSize: 12,
    color: "black",
    fontWeight: 500,
    marginTop: 4,
  },

  disponibilidade: {
    fontSize: 11,
    fontWeight: "light",
  },

  localizacao: {
    fontSize: "12",
    fontWeight: "light",
    color: "gray",
    marginTop: 4,
  },

  row: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 12,
  },

  rowStars: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    gap: 2,
  },

  rowLocation: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
  },

  column: {
    flexDirection: "column",
    gap: 7,
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 100,
  },
});
