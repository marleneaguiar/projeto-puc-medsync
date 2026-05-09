import React, { useState } from "react";
import { StyleSheet, View, ScrollView, Text } from "react-native";
import { Avatar, List } from "react-native-paper";
import { Calendar } from "react-native-calendars";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";

import Container from "../components/Container";
import Header from "../components/Header";
import AgendamentoModal from "../components/Agendamento/AgendamentoModal";

import { doctors } from "../data/doctors";

import { useNavigation } from "@react-navigation/native";

const PerfilMedico = ({ route }) => {
  const fotoUsuario = null;
  const { id } = route.params;
  const doctor = doctors.find((d) => d.id === id);
  const navigation = useNavigation();
  return (
    <>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Container>
          <Header title="Perfil Médico" onBack={() => {}} />
          <View style={styles.cardPerfil}>
            <View style={styles.perfilInformacao}>
              <View style={styles.perfil}>
                {fotoUsuario ? (
                  <Avatar.Image size={100} source={{ uri: fotoUsuario }} />
                ) : (
                  <Avatar.Icon size={100} icon="account" />
                )}
              </View>
              <View style={styles.textosPerfil}>
                <Text style={styles.nomeMedico} numberOfLines={1}>
                  Dr. Ricardo Almeida Vasconcelos
                </Text>

                <Text style={styles.especialidade}>Cardiologista</Text>

                <Text style={styles.crm}>
                  CRM 123456-MG + RQE 78910 / 79811
                </Text>
              </View>
            </View>
            <View style={styles.cardInformacao}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <List.Icon icon="star" color="#FFC107" />

                <Text style={styles.favoritoInformacao}>5.0 (40)</Text>
              </View>

              <Text style={styles.dataInformacao}>
                Seg-Sex • 9h-13h • 15h-20h
              </Text>
            </View>

            <AgendamentoModal doctor={doctor}/>
          </View>

          <List.Section>
            <View style={styles.card}>
              <List.Accordion
                title="Hospital São Lucas"
                left={(props) => (
                  <List.Icon {...props} icon="hospital-marker" />
                )}
              >
                <List.Item
                  description="• Av. do Contorno, 3000"
                  descriptionStyle={styles.cardDescricao}
                />
              </List.Accordion>

              <View style={styles.linhaDivisoria} />

              <List.Accordion
                title="Clínica CardioVida"
                left={(props) => (
                  <List.Icon {...props} icon="hospital-marker" />
                )}
              >
                <List.Item
                  description="• Av. do Contorno, 3000"
                  descriptionStyle={styles.cardDescricao}
                />
              </List.Accordion>
            </View>

            <View style={styles.card}>
              <List.Item
                title="Unimed · Amil · Particular"
                left={(props) => <List.Icon {...props} icon="credit-card" />}
              />
            </View>

            <View style={styles.card}>
              <List.Accordion
                title="Sobre"
                left={(props) => (
                  <List.Icon {...props} icon="clipboard-outline" />
                )}
              >
                <List.Item
                  description="• Cardiologista com mais de 15 anos de experiência."
                  descriptionStyle={styles.cardDescricao}
                  descriptionNumberOfLines={0}
                />
              </List.Accordion>

              <View style={styles.linhaDivisoria} />

              <List.Accordion
                title="Trata"
                left={(props) => <List.Icon {...props} icon="medical-bag" />}
              >
                <List.Item
                  description={
                    "• Hipertensão\n" + "• Arritmias\n" + "• Colesterol"
                  }
                  style={{ paddingVertical: 0 }}
                  contentStyle={{ marginTop: -12 }}
                  descriptionStyle={styles.cardDescricao}
                  descriptionNumberOfLines={0}
                />
              </List.Accordion>
            </View>

            <View style={styles.card}>
              <List.Accordion
                title="Procedimentos"
                left={(props) => <List.Icon {...props} icon="clipboard-text" />}
              >
                <List.Item
                  description={
                    "• Consulta Cardiologica\n" +
                    "• Check-up\n" +
                    "• Eletrocardiograma\n" +
                    "• Avaliação de risco Cirurgico"
                  }
                  style={{ paddingVertical: 0 }}
                  contentStyle={{ marginTop: -12 }}
                  descriptionStyle={styles.cardDescricao}
                  descriptionNumberOfLines={0}
                />
              </List.Accordion>

              <View style={styles.linhaDivisoria} />

              <List.Accordion
                title="Contato"
                left={(props) => <List.Icon {...props} icon="phone" />}
              >
                <List.Item
                  description={() => (
                    <View>
                      <View style={styles.cardContato}>
                        <List.Icon icon="whatsapp" />
                        <Text>(31) 98888-7766</Text>
                      </View>

                      <View style={styles.cardContato}>
                        <List.Icon icon="phone" />
                        <Text>(31) 3333-4455</Text>
                      </View>

                      <View style={styles.cardContato}>
                        <List.Icon icon="email" />
                        <Text>ContatoMedsync@gmail.com</Text>
                      </View>
                    </View>
                  )}
                  style={{ paddingVertical: 0 }}
                  contentStyle={{ marginTop: -12 }}
                  descriptionStyle={styles.cardDescricao}
                />
              </List.Accordion>

              <View style={styles.linhaDivisoria} />

              <List.Accordion
                title="Perguntas Frequentes"
                left={(props) => (
                  <List.Icon {...props} icon="message-text-outline" />
                )}
              >
                <List.Accordion title="Atende convênio?">
                  <List.Item
                    description="• Sim, atendemos Unimed, Amil e particular."
                    descriptionNumberOfLines={0}
                    descriptionStyle={styles.cardDescricao}
                  />
                </List.Accordion>

                <List.Accordion title="Precisa de encaminhamento?">
                  <List.Item
                    description="• Não é necessário para consultas particulares."
                    descriptionNumberOfLines={0}
                    descriptionStyle={styles.cardDescricao}
                  />
                </List.Accordion>

                <List.Accordion title="Faz exames no local?">
                  <List.Item
                    description="• Sim, realizamos eletrocardiograma e check-up."
                    descriptionNumberOfLines={0}
                    descriptionStyle={styles.cardDescricao}
                  />
                </List.Accordion>
              </List.Accordion>
            </View>
          </List.Section>
        </Container>
      </ScrollView>
    </>
  );
};

const styles = StyleSheet.create({
  perfil: {
    marginTop: 30,
    marginLeft: 15,
  },
  cardPerfil: {
    backgroundColor: "#fff",
    height: 245,
  },
  perfilInformacao: {
    flexDirection: "row",
    alignItems: "center",
  },

  textosPerfil: {
    marginLeft: 15,
    flex: 1,
  },

  nomeMedico: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "bold",
  },

  especialidade: {
    fontSize: 14,
    color: "#5cbeff",
    marginTop: 7,
  },

  crm: {
    fontSize: 12,
    color: "#999",
    marginTop: 4,
  },
  cardInformacao: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    backgroundColor: "#f1f1f1",
    height: 45,
    margin: 10,
    paddingHorizontal: 12,
    borderRadius: 12,
  },
  favoritoInformacao: {
    marginLeft: 5,
    fontWeight: "bold",
  },
  dataInformacao: {
    marginLeft: 10,
    color: "#666",
    fontSize: 12,
  },
  card: {
    margin: 10,
    borderRadius: 12,
    backgroundColor: "#fff",
    overflow: "hidden",
  },
  linhaDivisoria: {
    height: 1,
    backgroundColor: "#E0E0E0",
    marginLeft: 56,
  },
  cardDescricao: {
    fontSize: 14,
    lineHeight: 20,
    marginTop: -10,
  },
  cardContato: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 4,
  },
});

export default PerfilMedico;
