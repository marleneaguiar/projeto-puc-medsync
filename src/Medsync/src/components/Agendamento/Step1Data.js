import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Calendar } from "react-native-calendars";

import { formatarData } from "./Formatter";
import Cabecalho from "./Cabecalho";

const Step1Data = ({ formData, setFormData }) => {
  return (
    <>
      <View style={styles.container}>
        <Cabecalho
          title={"Selecione uma data"}
          medico={"Dr Carlos Almeida"}
          especialidade={"Cardiologista"}
        />
        <View>
          <Calendar
            markedDates={{
              [formData.data]: { selected: true, selectedColor: "#2196F3" },
            }}
            onDayPress={(day) => {
              setFormData((prev) => ({ ...prev, data: day.dateString }));
            }}
            minDate={new Date().toISOString().split("T")[0]}
            enableSwipeMonths={true}
            style={styles.calendar}
            theme={{
              calendarBackground: "#EBF5FB", // azul bem clarinho
              todayTextColor: "#5DADE2", // destaque só no dia atual
              arrowColor: "#5DADE2", // setas na mesma cor
              selectedDayBackgroundColor: "#5DADE2",
              selectedDayTextColor: "white",
            }}
          />
          {formData.data && (
            <Text style={styles.selectedText}>
              Data selecionada: {formatarData(formData.data)}
            </Text>
          )}
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  calendar: {
    borderRadius: 12,
    overflow: "hidden",
  },
  selectedText: {
    marginTop: 10,
    color: "#2196F3",
  },
  container: {
    flexDirection: "column",
  },
});

export default Step1Data;
