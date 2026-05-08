import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";

const Buttons = ({ title1, title2, onPress1, onPress2, isLast }) => {
  return (
    <View style={styles.buttonRow}>
      <TouchableOpacity style={styles.btnBack} onPress={onPress1}>
        <Text style={styles.btnBackText}>{title1}</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={[styles.btnNext, isLast && styles.btnNextLast]} 
        onPress={onPress2}
      >
        <Text style={styles.btnNextText}>{title2}</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonRow: {
    flexDirection: "row",
    gap: 10,
    marginTop: 20,
  },
  btnBack: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "#ccc",
    minWidth: 110,
    alignItems: "center",
  },
  btnBackText: {
    color: "#666",
    fontWeight: "bold",
  },
  btnNext: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 20,
    backgroundColor: "#5DADE2",
    minWidth: 110,
    alignItems: "center",
  },
  btnNextText: {
    color: "white",
    fontWeight: "bold",
  },
  btnNextLast: {
    backgroundColor: "#27AE60", // ← verde quando isLast
  },
  btnNextText: {
    color: "white",
    fontWeight: "bold",
  },
});

export default Buttons;
