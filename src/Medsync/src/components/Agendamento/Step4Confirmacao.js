import React from "react";
import { View, Text, StyleSheet } from "react-native";

import { formatarData } from "./Formatter";
import Cabecalho from "./Cabecalho";

const Step4Confirmacao = ({ formData, setFormData }) => {
  return (
    <View>
      <Cabecalho
        title={"Confirmar consulta"}
        medico={"Dr Carlos Almeida"}
        especialidade={"Cardiologista"}
      />

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>Data</Text>
          <Text style={styles.value}>{formatarData(formData.data) ?? "—"}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Horário</Text>
          <Text style={styles.value}>{formData.horario ?? "—"}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Nome</Text>
          <Text style={styles.value}>{formData.nome ?? "—"}</Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Convênio</Text>
          <Text style={styles.value}>{formData.convenio ?? "—"}</Text>
        </View>

        <View style={styles.row}>
          <Text style={styles.label}>Primeira consulta</Text>
          <Text style={styles.value}>
            {formData.primeiraConsulta === "sim"
              ? "Sim"
              : formData.primeiraConsulta === "nao"
                ? "Não"
                : "—"}
          </Text>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Comentários</Text>
          <Text style={styles.value}>{formData.comment ?? "—"}</Text>
        </View>
      </View>

      <View style={styles.alert}>
        <Text style={styles.alertText}>
          Verifique as informações antes de confirmar.
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    borderWidth: 0.5,
    borderColor: "#5DADE2",
    borderRadius: 12,
    backgroundColor: "#2196F314",
    padding: 16,
    marginBottom: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 10,
  },
  divider: {
    height: 0.5,
    backgroundColor: "#5DADE2",
    opacity: 0.3,
  },
  label: {
    fontSize: 14,
    color: "gray",
  },
  value: {
    fontSize: 14,
    fontWeight: "500",
    color: "#1A5276",
  },
  alert: {
    backgroundColor: "#FEF9E7",
    borderLeftWidth: 4,
    borderLeftColor: "#F1C40F",
    borderRadius: 8,
    padding: 12,
  },
  alertText: {
    fontSize: 13,
    color: "#7D6608",
  },
});

export default Step4Confirmacao;
