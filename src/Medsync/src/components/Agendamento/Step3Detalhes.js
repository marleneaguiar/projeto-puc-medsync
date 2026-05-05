import React, { useState } from "react";
import { View, Text, StyleSheet, TextInput } from "react-native";

import { RadioButton } from "react-native-paper";

import DropDownPicker from "react-native-dropdown-picker";

import Cabecalho from "./Cabecalho";

const Step3Detalhes = ({ formData, setFormData }) => {
  const [nomeText, onChangeNomeText] = useState("");
  const [comment, onChangeComment] = useState("");

  const [primeiraConsulta, setPrimeiraConsulta] = useState("sim");

  const [convenio, setConvenio] = useState(null);

  const [open, setOpen] = useState(false);
  const [items, setItems] = useState([
    { label: "Convenio 1", value: "convenio1" },
    { label: "Convenio 2", value: "convenio2" },
    { label: "Convenio 3", value: "convenio3" },
  ]);

  return (
    <>
      <View style={styles.container}>
        <Cabecalho
          title={"Informações da consulta"}
          medico={"Dr Carlos Almeida"}
          especialidade={"Cardiologista"}
        />

        <View style={styles.inputContainer}>
          <Text>Nome do paciente</Text>
          <TextInput
            style={styles.textInput}
            onChangeText={(value) =>
              setFormData((prev) => ({ ...prev, nome: value }))
            }
            value={formData.nome ?? nomeText}
            placeholder="Nome do paciente"
          />
        </View>

        <View style={styles.input}>
          <Text>Convênio</Text>
          <DropDownPicker
            open={open}
            value={convenio}
            items={items}
            setOpen={setOpen}
            setItems={setItems}
            setValue={setConvenio}
            onChangeValue={(value) =>
              setFormData((prev) => ({ ...prev, convenio: value }))
            }
            placeholder="Selecione um convênio..."
            style={styles.dropdown}
            style={{ borderColor: "#5DADE2" }} // borda do campo fechado
            dropDownContainerStyle={{ borderColor: "#5DADE2" }} // borda da lista aberta
          />
        </View>

        <View style={styles.input}>
          <Text>É a sua primeira consulta?</Text>
          <View style={styles.radioButtoms}>
            <View style={styles.item}>
              <RadioButton.Item
                label="Sim"
                value="sim"
                status={
                  formData.primeiraConsulta === "sim" ? "checked" : "unchecked"
                }
                onPress={() =>
                  setFormData((prev) => ({ ...prev, primeiraConsulta: "sim" }))
                }
                color="green"
              />
            </View>
            <View style={styles.item}>
              <RadioButton.Item
                label="Não"
                value="nao"
                status={
                  formData.primeiraConsulta === "nao" ? "checked" : "unchecked"
                }
                onPress={() =>
                  setFormData((prev) => ({ ...prev, primeiraConsulta: "nao" }))
                }
                color="red"
              />
            </View>
          </View>
        </View>

        <View style={styles.input}>
          <Text>Comentários</Text>
          <TextInput
            style={styles.inputComment}
            onChangeText={(value) =>
              setFormData((prev) => ({ ...prev, comment: value }))
            }
            placeholder="Comentários sobre a consulta"
            value={formData.comment ?? comment}
            multiline={true}
          />
        </View>
      </View>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "left",
    width: "100%",
    gap: 15,
  },

  textInput: {
    height: 48,
    borderWidth: 1,
    alignItems: "stretch",
    borderColor: "#5DADE2",
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#333",
    backgroundColor: "#fff",
    width: "100%",
  },

  inputComment: {
    height: 48,
    borderWidth: 1,
    alignItems: "stretch",
    borderColor: "#5DADE2",
    borderRadius: 10,
    paddingHorizontal: 16,
    fontSize: 16,
    color: "#333",
    backgroundColor: "#fff",
    width: "100%",
    height: 100,
  },
  inputContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "left",
    width: "100%",
  },

  item: {
    flexDirection: "row",
    alignItems: "center",
  },

  radioButtoms: {
    flexDirection: "row",
    alignItems: "center",
  },
});

export default Step3Detalhes;
