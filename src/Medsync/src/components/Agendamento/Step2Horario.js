import React, { useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import Cabecalho from "./Cabecalho";
import { formatarData } from "./Formatter";
const horarios = [
  { time: "08:00", available: true },
  { time: "08:30", available: false },
  { time: "09:00", available: true },
  { time: "09:30", available: true },
  { time: "10:00", available: false },
  { time: "10:30", available: true },
  { time: "11:00", available: true },
  { time: "11:30", available: false },
  { time: "13:00", available: true },
  { time: "13:30", available: true },
  { time: "14:00", available: false },
  { time: "14:30", available: true },
];

const Step2Horario = ({ formData, setFormData }) => {
  const [selectedTime, setSelectedTime] = useState(formData.horario || null);

  const handleSelect = (time) => {
    setSelectedTime(time);
    setFormData((prev) => ({ ...prev, horario: time }));
  };

  return (
    <>
      <Cabecalho
        title={"Horário da consulta"}
        medico={"Dr Carlos Almeida"}
        especialidade={"Cardiologista"}
      />
      <Text style={styles.data}>{formatarData(formData.data)}</Text>

      <Text style={{ margin: 16, fontSize: 16 }}>Selecione um horário:</Text>
      <FlatList
        data={horarios}
        numColumns={3}
        keyExtractor={(item) => item.time}
        renderItem={({ item }) => (
          <TouchableOpacity
            disabled={!item.available}
            onPress={() => handleSelect(item.time)}
            style={[
              styles.slot,
              item.available && styles.slotAvailable,
              selectedTime === item.time && styles.slotSelected,
              !item.available && styles.slotOccupied,
            ]}
          >
            <Text
              style={[
                styles.slotText,
                selectedTime === item.time && styles.slotTextSelected,
                !item.available && styles.slotTextOccupied,
              ]}
            >
              {item.time}
            </Text>
          </TouchableOpacity>
        )}
      />
    </>
  );
};

const styles = StyleSheet.create({
  slot: {
    flex: 1,
    margin: 4,
    padding: 10,
    borderRadius: 8,
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "#ccc",
  },
  slotAvailable: {
    backgroundColor: "#EBF5FB",
    borderColor: "#5DADE2",
  },
  slotSelected: {
    backgroundColor: "#5DADE2",
    borderColor: "#5DADE2",
  },
  slotOccupied: {
    backgroundColor: "#F5F5F5",
    borderColor: "#ddd",
  },
  slotText: {
    fontSize: 13,
    color: "#5DADE2",
    fontWeight: "500",
  },
  slotTextSelected: {
    color: "white",
  },
  slotTextOccupied: {
    color: "#bbb",
  },

  data: {
    backgroundColor: "#5DADE2",
    borderColor: "#5DADE2",
    margin: 4,
    width: "100%",
    color: "white",
    fontWeight: "bold",
    padding: 10,
    borderRadius: 8,
    textAlign: "center",
    alignItems: "center",
    borderWidth: 0.5,
    borderColor: "#ccc",
  },
});

export default Step2Horario;
