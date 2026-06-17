// EsqueceuSenha.js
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
  Alert,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function EsqueceuSenha({ navigation }) {
  const [email, setEmail] = useState("");
  const [novaSenha, setNovaSenha] = useState("");
  const [confirmarSenha, setConfirmarSenha] = useState("");
  const [ocultarSenha1, setOcultarSenha1] = useState(true);
  const [ocultarSenha2, setOcultarSenha2] = useState(true);

  const handleRecuperarSenha = () => {
    if (email.trim() === "") {
      Alert.alert("Erro", "Por favor, digite o seu e-mail.");
      return;
    }

    if (novaSenha.trim() === "" || confirmarSenha.trim() === "") {
      Alert.alert("Erro", "Por favor, preencha os campos de nova senha.");
      return;
    }

    if (novaSenha.length < 6) {
      Alert.alert("Erro", "A nova senha deve conter no mínimo 6 caracteres.");
      return;
    }

    if (novaSenha !== confirmarSenha) {
      Alert.alert("Erro", "As senhas digitadas não coincidem.");
      return;
    }
    
    // Sucesso na operação
    Alert.alert(
      "Sucesso", 
      "Sua senha foi redefinida com sucesso!",
      [{ text: "OK", onPress: () => navigation.navigate("Login") }]
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.topBackground} />
  
        <View style={styles.logoContainer}>
          <View style={styles.logoBox}>
            <View style={styles.crossHorizontal} />
            <View style={styles.crossVertical} />
          </View>
          <Text style={styles.logoText}>MedSync</Text>
        </View>
        
        <Text style={styles.title}>Recuperar Senha</Text>
        
        <Text style={styles.instructions}>
          Informe seu e-mail cadastrado e escolha a sua nova senha de acesso abaixo.
        </Text>
        
        <View style={styles.formContainer}>          
         
          <View style={styles.inputGroup}>
            <Text style={styles.label}>E-Mail</Text>
            <View style={styles.iconInputContainer}>
              <Ionicons name="mail-outline" size={18} color="#4B4B4B" />
              <TextInput
                style={styles.iconInput}
                placeholder="exemplo@email.com"
                placeholderTextColor="#B5B5B5"
                keyboardType="email-address"
                autoCapitalize="none"
                autoCorrect={false}
                value={email}
                onChangeText={setEmail}
              />
            </View>
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Nova Senha</Text>
            <View style={styles.iconInputContainer}>
              <Ionicons name="lock-closed-outline" size={18} color="#4B4B4B" />
              <TextInput
                style={styles.iconInput}
                placeholder="Digite a nova senha"
                placeholderTextColor="#B5B5B5"
                secureTextEntry={ocultarSenha1}
                value={novaSenha}
                onChangeText={setNovaSenha}
              />
              <TouchableOpacity onPress={() => setOcultarSenha1(!ocultarSenha1)}>
                <Ionicons 
                  name={ocultarSenha1 ? "eye-off-outline" : "eye-outline"} 
                  size={18} 
                  color="#6B6B6B" 
                />
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirme a Nova Senha</Text>
            <View style={styles.iconInputContainer}>
              <Ionicons name="lock-closed-outline" size={18} color="#4B4B4B" />
              <TextInput
                style={styles.iconInput}
                placeholder="Repita a nova senha"
                placeholderTextColor="#B5B5B5"
                secureTextEntry={ocultarSenha2}
                value={confirmarSenha}
                onChangeText={setConfirmarSenha}
              />
              <TouchableOpacity onPress={() => setOcultarSenha2(!ocultarSenha2)}>
                <Ionicons 
                  name={ocultarSenha2 ? "eye-off-outline" : "eye-outline"} 
                  size={18} 
                  color="#6B6B6B" 
                />
              </TouchableOpacity>
            </View>
          </View>
          
          <View style={styles.buttonContainer}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => navigation.navigate("Login")}
            >
              <Text style={styles.buttonText}>Voltar</Text>
            </TouchableOpacity>

            <TouchableOpacity 
              style={styles.sendButton}
              onPress={handleRecuperarSenha}
            >
              <Text style={styles.buttonText}>Atualizar</Text>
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
    fontSize: 32,
    color: "#000000",
    marginTop: 15,
    marginBottom: 10,
    fontWeight: "300",
    textAlign: "center",
  },
  instructions: {
    width: "84%",
    fontSize: 14,
    color: "#6B6B6B",
    textAlign: "center",
    marginBottom: 25,
    lineHeight: 20,
  },
  formContainer: {
    width: "88%",
  },
  inputGroup: {
    marginBottom: 20,
  },
  label: {
    color: "#7AB9E6",
    fontSize: 14,
    marginLeft: 10,
    marginBottom: 4,
  },
  iconInputContainer: {
    height: 52,
    borderWidth: 2,
    borderColor: "#79B7E6",
    borderRadius: 4,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    backgroundColor: "#FFFFFF",
  },
  iconInput: {
    flex: 1,
    fontSize: 15,
    color: "#000000",
    marginLeft: 8,
  },
  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },
  backButton: {
    width: "42%",
    height: 50,
    backgroundColor: "#9AA8B7",
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
  },
  sendButton: {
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