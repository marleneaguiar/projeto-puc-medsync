import React, { useState } from "react";

import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useRoute, useNavigation } from "@react-navigation/native";
import { Ionicons, FontAwesome } from "@expo/vector-icons";

export default function Home({ navigation }) {
  const [tipoUsuario, setTipoUsuario] = useState("medico");
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");


  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar
        barStyle="dark-content"
        backgroundColor="#FFFFFF"
      />

      <View style={styles.container}>
        
        {/* LOGO */}
        <View style={styles.logoContainer}>
          
          <View style={styles.logoBox}>
            <View style={styles.crossHorizontal} />
            <View style={styles.crossVertical} />
          </View>

          <Text style={styles.logoText}>MedSync</Text>

          <Text style={styles.subtitle}>
            Sua Saúde, na Palma da sua Mão
          </Text>
        </View>

        {/* RADIO BUTTONS */}
        <View style={styles.radioContainer}>

          <TouchableOpacity
            style={styles.radioItem}
            onPress={() => setTipoUsuario("medico")}
          >
            <View style={styles.radioCircle}>
              {tipoUsuario === "medico" && (
                <View style={styles.radioSelected} />
              )}
            </View>

            <Text style={styles.radioLabel}>Médico</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.radioItem}
            onPress={() => setTipoUsuario("paciente")}
          >
            <View style={styles.radioCircle}>
              {tipoUsuario === "paciente" && (
                <View style={styles.radioSelected} />
              )}
            </View>

            <Text style={styles.radioLabel}>Paciente</Text>
          </TouchableOpacity>
        </View>

        {/* ÍCONE */}
        <View style={styles.userIconContainer}>
          <Ionicons
            name="person-outline"
            size={28}
            color="#79B7E6"
          />
        </View>

        {/* FORMULÁRIO */}
        <View style={styles.formContainer}>

          <TextInput
            style={styles.input}
            placeholder="Número de Usuário"
            placeholderTextColor="#C7C7C7"
            value={usuario}
            onChangeText={setUsuario}
          />

          <TextInput
            style={styles.input}
            placeholder="Senha"
            placeholderTextColor="#C7C7C7"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
          />

          <View style={styles.forgotPasswordContainer}>
            <Text style={styles.forgotText}>
              Esqueceu sua Senha ?
            </Text>

            <TouchableOpacity>
              <Text style={styles.clickHere}>
                Clique aqui
              </Text>
            </TouchableOpacity>
          </View>

          {/* BOTÃO ENTRAR */}
          <TouchableOpacity style={styles.loginButton} onPress={() => navigation.replace("Home")}>
            <Text style={styles.loginButtonText}>
              ENTRAR
            </Text>
          </TouchableOpacity>

{/* BOTÃO CADASTRO */}
<TouchableOpacity
  style={styles.registerButton}
  onPress={() => navigation.navigate("Cadastro")}
>
  <Text style={styles.registerButtonText}>
    Cadastre-se aqui
  </Text>
</TouchableOpacity>
        </View>

        {/* FOOTER */}
        <View style={styles.footerContainer}>


          <View style={styles.whatsappContainer}>
            <FontAwesome
              name="whatsapp"
              size={26}
              color="#25D366"
            />

            <TouchableOpacity style={styles.helpButton}>
              <Text style={styles.helpButtonText}>
                Dúvidas
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#FFFFFF",
  },

  container: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: 25,
    backgroundColor: "#FFFFFF",
  },

  logoContainer: {
    alignItems: "center",
    marginTop: 40,
  },

  logoBox: {
    width: 110,
    height: 110,
    borderWidth: 3,
    borderColor: "#A4ADB7",
    borderRadius: 24,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  crossHorizontal: {
    width: 58,
    height: 22,
    backgroundColor: "#15B8F3",
    borderRadius: 4,
    position: "absolute",
  },

  crossVertical: {
    width: 22,
    height: 58,
    backgroundColor: "#8FD8F8",
    borderRadius: 4,
    position: "absolute",
  },

  logoText: {
    fontSize: 38,
    fontWeight: "600",
    color: "#20B5E7",
    marginTop: 15,
  },

  subtitle: {
    fontSize: 11,
    color: "#8B8B8B",
    marginTop: 4,
    fontStyle: "italic",
  },

  radioContainer: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-evenly",
    marginTop: 35,
  },

  radioItem: {
    alignItems: "center",
  },

  radioCircle: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: "#79B7E6",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 8,
  },

  radioSelected: {
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: "#79B7E6",
  },

  radioLabel: {
    fontSize: 18,
    color: "#000000",
  },

  userIconContainer: {
    marginTop: 20,
  },

  formContainer: {
    width: "100%",
    alignItems: "center",
    marginTop: 15,
  },

  input: {
    width: "100%",
    height: 56,
    borderWidth: 1.5,
    borderColor: "#79B7E6",
    borderRadius: 15,
    paddingHorizontal: 18,
    fontSize: 16,
    color: "#000000",
    marginBottom: 18,
  },

  forgotPasswordContainer: {
    width: "100%",
    alignItems: "flex-end",
    marginTop: -10,
    marginBottom: 18,
    paddingRight: 5,
  },

  forgotText: {
    fontSize: 12,
    color: "#000000",
  },

  clickHere: {
    fontSize: 12,
    color: "#465CFF",
    marginTop: 2,
  },

  loginButton: {
    width: 130,
    height: 45,
    backgroundColor: "#73B8E8",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
  },

  loginButtonText: {
    color: "#FFFFFF",
    fontSize: 18,
    fontWeight: "700",
  },

  registerButton: {
    width: 200,
    height: 48,
    backgroundColor: "#1E2836",
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
  },

  registerButtonText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "600",
  },

  footerContainer: {
    flex: 1,
    width: "100%",
    justifyContent: "flex-end",
    paddingBottom: 28,
  },

  footerLine: {
    width: "100%",
    height: 1,
    backgroundColor: "#C4C4C4",
    marginBottom: 28,
  },

  whatsappContainer: {
    alignItems: "flex-end",
    paddingRight: 5,
  },

  helpButton: {
    borderWidth: 1,
    borderColor: "#79B7E6",
    borderRadius: 15,
    paddingHorizontal: 18,
    paddingVertical: 4,
    marginTop: 5,
  },

  helpButtonText: {
    color: "#79B7E6",
    fontSize: 14,
  },
});