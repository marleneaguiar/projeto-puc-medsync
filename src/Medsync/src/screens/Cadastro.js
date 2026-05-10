// Cadastro.js

import React, { useState } from "react";

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
  ScrollView,
} from "react-native";

import { Ionicons, FontAwesome5 } from "@expo/vector-icons";

export default function Cadastro({ navigation }) {
  const [nome, setNome] = useState("");
  const [cpf, setCpf] = useState("");
  const [dataNascimento, setDataNascimento] = useState("");
  const [email, setEmail] = useState("");
  const [endereco, setEndereco] = useState("");
  const [complemento, setComplemento] = useState("");
  const [cep, setCep] = useState("");
  const [telefone, setTelefone] = useState("");
  const [senha, setSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* TOPO AZUL */}
        <View style={styles.topBackground} />

        {/* LOGO */}
        <View style={styles.logoContainer}>
          <View style={styles.logoBox}>
            <View style={styles.crossHorizontal} />
            <View style={styles.crossVertical} />
          </View>

          <Text style={styles.logoText}>MedSync</Text>
        </View>

        {/* TÍTULO */}
        <Text style={styles.title}>Cadastro</Text>

        {/* FORMULÁRIO */}
        <View style={styles.formContainer}>

          {/* NOME */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nome Completo</Text>

            <TextInput
              style={styles.input}
              value={nome}
              onChangeText={setNome}
            />
          </View>

          {/* CPF + DATA */}
          <View style={styles.row}>

            <View style={[styles.inputGroup, { width: "48%" }]}>
              <Text style={styles.label}>CPF</Text>

              <TextInput
                style={styles.input}
                placeholder="000.000.000-00"
                placeholderTextColor="#B5B5B5"
                value={cpf}
                onChangeText={setCpf}
              />
            </View>

            <View style={[styles.inputGroup, { width: "48%" }]}>
              <Text style={styles.label}>Data de Nascimento</Text>

              <View style={styles.iconInputContainer}>
                <TextInput
                  style={styles.iconInput}
                  placeholder="dd/mm/aaaa"
                  placeholderTextColor="#B5B5B5"
                  value={dataNascimento}
                  onChangeText={setDataNascimento}
                />

                <FontAwesome5
                  name="calendar-alt"
                  size={18}
                  color="#4B4B4B"
                />
              </View>
            </View>
          </View>

          {/* EMAIL */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-Mail</Text>

            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
            />
          </View>

          {/* ENDEREÇO */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Endereço</Text>

            <TextInput
              style={styles.input}
              value={endereco}
              onChangeText={setEndereco}
            />
          </View>

          {/* COMPLEMENTO */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Complemento</Text>

            <TextInput
              style={styles.input}
              value={complemento}
              onChangeText={setComplemento}
            />
          </View>

          {/* CEP + TELEFONE */}
          <View style={styles.row}>

            <View style={[styles.inputGroup, { width: "46%" }]}>
              <Text style={styles.label}>CEP</Text>

              <View style={styles.iconInputContainer}>
                <Ionicons
                  name="search"
                  size={18}
                  color="#4B4B4B"
                />

                <TextInput
                  style={styles.iconInput}
                  value={cep}
                  onChangeText={setCep}
                />
              </View>
            </View>

            <View style={[styles.inputGroup, { width: "50%" }]}>
              <Text style={styles.label}>Telefone</Text>

              <TextInput
                style={styles.input}
                value={telefone}
                onChangeText={setTelefone}
              />
            </View>
          </View>

          {/* SENHA */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Senha</Text>

            <TextInput
              style={styles.input}
              secureTextEntry
              value={senha}
              onChangeText={setSenha}
            />

            <Text style={styles.helperText}>
              Min. 6 caracteres.
            </Text>
          </View>

          {/* CONFIRMAR SENHA */}
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirmar Senha</Text>

            <TextInput
              style={styles.input}
              secureTextEntry
              value={confirmarSenha}
              onChangeText={setConfirmarSenha}
            />

            <Text style={styles.helperText}>
              Min. 6 caracteres.
            </Text>
          </View>

          {/* BOTÕES */}
          <View style={styles.buttonContainer}>
                    
          <TouchableOpacity
            style={styles.backButton}
           onPress={() => navigation.navigate("Login")}
              >
          <Text style={styles.buttonText}>Voltar</Text>
          </TouchableOpacity>

            <TouchableOpacity style={styles.registerButton}>
              <Text style={styles.buttonText}>Cadastrar</Text>
            </TouchableOpacity>

          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({

  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  scrollContainer: {
    paddingBottom: 30,
    alignItems: "center",
  },

  topBackground: {
    width: "100%",
    height: 110,
    backgroundColor: "#9ED8FF",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    position: "absolute",
    top: 0,
  },

  logoContainer: {
    alignItems: "center",
    marginTop: 70,
  },

  logoBox: {
    width: 60,
    height: 60,
    borderWidth: 2,
    borderColor: "#B8B8B8",
    borderRadius: 15,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    backgroundColor: "#FFFFFF",
  },

  crossHorizontal: {
    width: 30,
    height: 10,
    backgroundColor: "#2DC3F3",
    borderRadius: 2,
    position: "absolute",
  },

  crossVertical: {
    width: 10,
    height: 30,
    backgroundColor: "#8EDCF8",
    borderRadius: 2,
    position: "absolute",
  },

  logoText: {
    marginTop: 8,
    color: "#27B5E7",
    fontSize: 16,
    fontWeight: "600",
  },

  title: {
    fontSize: 38,
    color: "#000000",
    marginTop: 10,
    marginBottom: 20,
    fontWeight: "300",
  },

  formContainer: {
    width: "88%",
  },

  inputGroup: {
    marginBottom: 14,
  },

  label: {
    color: "#7AB9E6",
    fontSize: 14,
    marginLeft: 10,
    marginBottom: 4,
  },

  input: {
    height: 52,
    borderWidth: 2,
    borderColor: "#79B7E6",
    borderRadius: 4,
    paddingHorizontal: 12,
    fontSize: 15,
    color: "#000000",
    backgroundColor: "#FFFFFF",
  },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  iconInputContainer: {
    height: 52,
    borderWidth: 2,
    borderColor: "#79B7E6",
    borderRadius: 4,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
  },

  iconInput: {
    flex: 1,
    fontSize: 15,
    color: "#000000",
    marginLeft: 6,
  },

  helperText: {
    color: "#6B6B6B",
    fontSize: 12,
    marginTop: 4,
    marginLeft: 6,
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 18,
  },

  backButton: {
    width: "42%",
    height: 50,
    backgroundColor: "#9AA8B7",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },

  registerButton: {
    width: "50%",
    height: 50,
    backgroundColor: "#69BDF5",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "500",
  },
});