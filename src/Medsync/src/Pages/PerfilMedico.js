import React, { useState } from "react";
import { StyleSheet, View} from "react-native";
import { Avatar } from "react-native-paper";

import Container from "../components/Container";
import Header from "../components/Header";
import AgendamentoModal from "../components/Agendamento/AgendamentoModal";

const PerfilMedico = () => {
  const fotoUsuario = null;

  return (
    <Container>
      <Header title="Perfil Médico" onBack={() => {}} />
      <View style={styles.perfil}>
        {fotoUsuario ? (
          <Avatar.Image size={100} source={{ uri: fotoUsuario }} />
        ) : (
          <Avatar.Icon size={100} icon="account" />
        )}
      </View>
      
      <AgendamentoModal/>

      
    </Container>
  );
};

const styles = StyleSheet.create({
  perfil: {
    marginTop: 30,
    marginLeft: 30,
  },
});

export default PerfilMedico;
