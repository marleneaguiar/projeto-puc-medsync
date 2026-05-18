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
  const { id } = route.params;
  const doctor = doctors.find((d) => d.id === id);
  const fotoUsuario = doctor?.image;
  const navigation = useNavigation();
  return (
    <>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Container>
          <Header onBack={() => navigation.goBack()} />
          <View style={styles.cardPerfil}>
            <View style={styles.perfilInformacao}>
              <View style={styles.perfil}>
                {fotoUsuario ? (
                  <Avatar.Image size={100} source={fotoUsuario} />
                ) : (
                  <Avatar.Icon size={100} icon="account" />
                )}
              </View>
              <View style={styles.textosPerfil}>
                <Text style={styles.nomeMedico} numberOfLines={1}>
                  {doctor?.name}
                </Text>

                <Text style={styles.especialidade}>{doctor?.specialty}</Text>

                <Text style={styles.crm}>
                  {"CRM " +
                    doctor?.crm +
                    "-" +
                    doctor?.crmCity +
                    "  RQE " +
                    doctor?.rqe}
                </Text>
              </View>
            </View>
            <View style={styles.cardInformacao}>
              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <List.Icon icon="star" color="#FFC107" />

                <Text style={styles.favoritoInformacao}>{doctor?.rating}</Text>
              </View>

              <Text style={styles.dataInformacao}>
                {doctor?.availabilityDate} • {doctor?.availabilityTime}
              </Text>
            </View>

            <AgendamentoModal doctor={doctor} />
          </View>

          <List.Section>
            <View style={styles.card}>
              {doctor?.hospitals?.map((hospital, index) => (
                <View key={index}>
                  <List.Accordion
                    title={hospital.name}
                    left={(props) => (
                      <List.Icon {...props} icon="hospital-marker" />
                    )}
                  >
                    <List.Item
                      description={`• ${hospital.address}`}
                      descriptionStyle={styles.cardDescricao}
                    />
                  </List.Accordion>

                  {index < doctor.hospitals.length - 1 && (
                    <View style={styles.linhaDivisoria} />
                  )}
                </View>
              ))}
            </View>

            <View style={styles.card}>
              <List.Item
                title={doctor?.healthPlans?.join(" · ")}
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
                  description={"• " + doctor?.aboutDoctor}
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
                  description={doctor?.treatments
                    ?.map((item) => `• ${item}`)
                    .join("\n")}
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
                  description={doctor?.procedures
                    ?.map((item) => `• ${item}`)
                    .join("\n")}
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
                      {doctor?.contacts?.map((contact, index) => (
                        <View key={index} style={styles.cardContato}>
                          <List.Icon icon={contact.type} />
                          <Text>{contact.value}</Text>
                        </View>
                      ))}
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
                {doctor?.faq?.map((item, index) => (
                  <List.Accordion key={index} title={item.question}>
                    <List.Item
                      description={`• ${item.answer}`}
                      descriptionNumberOfLines={0}
                      descriptionStyle={styles.cardDescricao}
                    />
                  </List.Accordion>
                ))}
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
