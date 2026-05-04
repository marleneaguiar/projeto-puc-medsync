import React, { useState } from "react";
import { StyleSheet, View} from "react-native";
import { Avatar } from "react-native-paper";

import React from "react";
import { StyleSheet, View, ScrollView, Text } from "react-native";
import { Avatar, List } from "react-native-paper";
import { Calendar } from "react-native-calendars";
import MaterialCommunityIcons from "react-native-vector-icons/MaterialCommunityIcons";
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
    <ScrollView contentContainerStyle={styles.scroll}>
      <Container>
        <Header title="Perfil Médico" onBack={() => {}} />
        <View style={styles.cardPerfil}>
          <View style={styles.perfil}>
            {fotoUsuario ? (
              <Avatar.Image size={100} source={{ uri: fotoUsuario }} />
            ) : (
              <Avatar.Icon size={100} icon="account" />
            )}
          </View>
        </View>
        <List.Accordion
          title="Agendar Consulta"
          titleStyle={{ textAlign: "center", color: "#f1f1f1", width: "100%" }}
          left={(props) => <List.Icon {...props} />}
          style={styles.cardCalendario}
        >
          <Calendar
            onDayPress={(day) => {
              console.log("Data selecionada:", day.dateString);
            }}
          />
        </List.Accordion>
        <List.Section>
          <View style={styles.card}>
            <List.Accordion
              title="Hospital São Lucas"
              left={(props) => <List.Icon {...props} icon="hospital-marker" />}
            >
              <List.Item
                description="• Av. do Contorno, 3000"
                descriptionStyle={{
                  fontSize: 14,
                  lineHeight: 20,
                  marginTop: -8,
                }}
              />
            </List.Accordion>

            <View style={styles.linhaDivisoria} />

            <List.Accordion
              title="Clínica CardioVida"
              left={(props) => <List.Icon {...props} icon="hospital-marker" />}
            >
              <List.Item
                description="• Av. do Contorno, 3000"
                descriptionStyle={{
                  fontSize: 14,
                  lineHeight: 20,
                  marginTop: -8,
                }}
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
                descriptionStyle={{
                  fontSize: 14,
                  lineHeight: 20,
                  marginTop: -8,
                }}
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
                descriptionStyle={{
                  fontSize: 14,
                  lineHeight: 20,
                  marginTop: -10,
                }}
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
                descriptionStyle={{
                  fontSize: 14,
                  lineHeight: 20,
                  marginTop: -10,
                }}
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
                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginBottom: 4,
                      }}
                    >
                      <List.Icon icon="whatsapp" />
                      <Text>(31) 98888-7766</Text>
                    </View>

                    <View
                      style={{
                        flexDirection: "row",
                        alignItems: "center",
                        marginBottom: 4,
                      }}
                    >
                      <List.Icon icon="phone" />
                      <Text>(31) 3333-4455</Text>
                    </View>

                    <View
                      style={{ flexDirection: "row", alignItems: "center" }}
                    >
                      <List.Icon icon="email" />
                      <Text>ContatoMedsync@gmail.com</Text>
                    </View>
                  </View>
                )}
                style={{ paddingVertical: 0 }}
                contentStyle={{ marginTop: -12 }}
                descriptionStyle={{
                  fontSize: 14,
                  lineHeight: 20,
                  marginTop: -10,
                }}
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
                   descriptionStyle={{
                  fontSize: 14,
                  lineHeight: 20,
                  marginTop: -10,
                }}
                />
              </List.Accordion>

              <List.Accordion title="Precisa de encaminhamento?">
                <List.Item
                  description="• Não é necessário para consultas particulares."
                  descriptionNumberOfLines={0}
                   descriptionStyle={{
                  fontSize: 14,
                  lineHeight: 20,
                  marginTop: -10,
                }}
                />
              </List.Accordion>

              <List.Accordion title="Faz exames no local?">
                <List.Item
                  description="• Sim, realizamos eletrocardiograma e check-up."
                  descriptionNumberOfLines={0}
                   descriptionStyle={{
                  fontSize: 14,
                  lineHeight: 20,
                  marginTop: -10,
                }}
                  
                />
              </List.Accordion>
            </List.Accordion>
          </View>
        </List.Section>
      </Container>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  perfil: {
    marginTop: 30,
    marginLeft: 30,
  },
  cardPerfil: {
    backgroundColor: "#fff",
    height: 145,
  },
  cardCalendario: {
    color: "#fff",
    height: 50,
    margin: 10,
    borderRadius: 12,
    backgroundColor: "#73d3f0",
    overflow: "hidden",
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
    marginLeft: 56, // alinha com texto (igual app profissional)
  },
});

export default PerfilMedico;
