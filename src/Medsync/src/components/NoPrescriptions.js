import React from "react";
import { View, StyleSheet } from "react-native";
import { Text, Button, IconButton } from "react-native-paper";

const NoPrescriptions = ({ onRefresh, onExplore }) => {
  return (
    <View style={styles.container}>
      <IconButton icon="file-document-outline" size={64} />
      <Text style={styles.title}>Nenhuma prescrição encontrada</Text>
      <Text style={styles.subtitle}>
        Aqui serão listadas suas receitas e documentos médicos.
      </Text>

      <View style={styles.actions}>
        <Button mode="contained" onPress={onRefresh} style={{ marginRight: 8 }}>
          Atualizar
        </Button>
        <Button onPress={onExplore}>Voltar</Button>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },
  title: { fontSize: 18, fontWeight: "600", marginTop: 8 },
  subtitle: {
    color: "#666",
    textAlign: "center",
    marginTop: 8,
    marginBottom: 12,
  },
  actions: { flexDirection: "row", marginTop: 12 },
});

export default NoPrescriptions;
