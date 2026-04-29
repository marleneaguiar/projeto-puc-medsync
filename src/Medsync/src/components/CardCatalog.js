import { View, Text, StyleSheet, Image } from "react-native";

export default function CardCatalog() {
  return (
    <View style={styles.card}>
      <View style={styles.row}>
        <Image
          source={require("../../assets/doctor.avif")}
          style={{ width: 100, height: 100 }}
        />
        <View style={styles.column}>
          <Text style={styles.name}>Dra. Ana Souza</Text>
          <Text style={styles.specialty}>Cardiologista</Text>
          <Text style={styles.description}>
            Disponível para atendimento em:
          </Text>
          <Text style={styles.disponibilidade}>Seg-Sex 1PM - 7PM</Text>
          <Text style={styles.localizacao}>São Paulo - SP</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#fff",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,

    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    shadowOffset: {
      width: 0,
      height: 2,
    },

    elevation: 3,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#222",
  },

  specialty: {
    fontSize: 14,
    color: "#555",
    marginTop: 4,
  },

  description: {
    fontSize: 14,
    color: "#777",
    marginTop: 8,
  },

  disponibilidade: {},

  localizacao: {},

  row: {
    flexDirection: "row",
  },

  column: {
    flexDirection: "column",
  },
});
