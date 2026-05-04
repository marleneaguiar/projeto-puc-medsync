import React from "react";
import { StyleSheet, View, Text } from "react-native";

const Cabecalho = ({ title, medico, especialidade }) => {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>{title}</Text>

      <Text style={styles.medico}>{medico}</Text>
      <Text style={styles.speciality}>{especialidade}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    borderLeftWidth: 4,
    borderLeftColor: "#5DADE2",
    paddingLeft: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#5DADE2",
  },
  medico: {
    fontSize: 16,
    color: "#555",
    marginTop: 4,
  },
  speciality: {
    fontSize: 14,
    color: "gray",
    marginTop: 2,
  },
});

export default Cabecalho;
