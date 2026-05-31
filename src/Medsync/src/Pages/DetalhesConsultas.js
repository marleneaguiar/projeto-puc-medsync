import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRoute, useNavigation } from '@react-navigation/native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useState } from 'react';

import Container from "../components/Container";
import Header from "../components/Header";
import Body from "../components/Body";
import CardConsulta from "../components/Consultas/CardConsulta";
import FooterMenu from "../components/FooterMenu";
import MinhasConsultas from "../Pages/MinhasConsultas";

import ModalCancelar from '../components/Consultas/CancelarModal';
import ModalReagendar from '../components/Consultas/ReagendarModal';

export default function DetalhesConsultas() {
    const route = useRoute();
    const navigation = useNavigation();

    const { consultaSelecionada, atualizarConsulta } = route.params || {};

    const [modalCancelarVisivel, setModalCancelarVisivel] = useState(false);
    const [modalReagendarVisivel, setModalReagendarVisivel] = useState(false);

    const ehAtiva = consultaSelecionada.status === "proximas";

    return (
        <Container>
            <Header title="Detalhes da consulta" onBack={() => navigation.goBack()} />

            <Body style={{ paddingBottom: 20 }}>
                <CardConsulta item={consultaSelecionada} mostrarBotao={false} />

                <View style={styles.cardEvolucao}>
                    <Text style={styles.tituloEvolucao}>Evolução do Status</Text>
                    <View style={styles.linhaDivisoria} />

                    <View style={styles.itemStatus}>
                        <MaterialCommunityIcons name="check-circle" size={24} color="#4caf50" />
                        <View style={styles.textoStatusContainer}>
                            <Text style={styles.nomeStatus}>Agendada</Text>
                            <Text style={styles.dataStatus}>12 Jul, 14:30</Text>
                        </View>
                    </View>

                    <View style={styles.itemStatus}>
                        <MaterialCommunityIcons
                            name={
                                consultaSelecionada.status !== "proximas"
                                    ? "check-circle"
                                    : "check-circle-outline"
                            }
                            size={24}
                            color={
                                consultaSelecionada.status !== "proximas" ? "#4caf50" : "#ccc"
                            }
                        />
                        <View style={styles.textoStatusContainer}>
                            <Text
                                style={
                                    consultaSelecionada.status !== "proximas"
                                        ? styles.nomeStatus
                                        : styles.statusInativo
                                }
                            >
                                Confirmada
                            </Text>
                            <Text style={styles.dataStatus}>10 Jul, 10:30</Text>
                        </View>
                    </View>

                    <View style={styles.itemStatus}>
                        <MaterialCommunityIcons
                            name={
                                consultaSelecionada.status === "passadas"
                                    ? "check-circle"
                                    : "circle-outline"
                            }
                            size={24}
                            color={
                                consultaSelecionada.status === "passadas" ? "#4caf50" : "#ccc"
                            }
                        />
                        <View style={styles.textoStatusContainer}>
                            <Text
                                style={
                                    consultaSelecionada.status === "passadas"
                                        ? styles.nomeStatus
                                        : styles.statusInativo
                                }
                            >
                                Realizada
                            </Text>
                        </View>
                    </View>

                    {ehAtiva && (
                        <View style={styles.containerBotoes}>
                            <TouchableOpacity
                                style={[styles.botao, styles.botaoReagendar]}
                                onPress={() => setModalReagendarVisivel(true)}
                            >
                                <Text style={styles.textoReagendar}>Reagendar</Text>
                            </TouchableOpacity>
                            <TouchableOpacity
                                style={[styles.botao, styles.botaoCancelar]}
                                onPress={() => setModalCancelarVisivel(true)}
                            >
                                <Text style={styles.textoCancelar}>Cancelar</Text>
                            </TouchableOpacity>
                        </View>
                    )}

                    {consultaSelecionada.status === "passadas" && (
                        <View style={{ marginTop: 12, alignItems: "center" }}>
                            <TouchableOpacity
                                style={styles.verPrescricoesBotao}
                                onPress={() =>
                                    navigation.navigate("Prescriptions", {
                                        consultaId: consultaSelecionada.id,
                                    })
                                }
                            >
                                <Text style={styles.verPrescricoesText}>
                                    Ver prescrições e documentos
                                </Text>
                            </TouchableOpacity>
                        </View>
                    )}
                </View>
            </Body>

            <ModalCancelar
                visivel={modalCancelarVisivel}
                aoFechar={() => setModalCancelarVisivel(false)}
                aoConfirmar={() => {
                    setModalCancelarVisivel(false);
                    if (atualizarConsulta) {
                        atualizarConsulta(consultaSelecionada.id, { status: 'canceladas' });
                    }
                    navigation.goBack();
                }}
            />

            <ModalReagendar
                visivel={modalReagendarVisivel}
                aoFechar={() => setModalReagendarVisivel(false)}
                aoConfirmar={(novosDadosFormulario) => {
                    setModalReagendarVisivel(false);
                    if (atualizarConsulta) {
                        atualizarConsulta(consultaSelecionada.id, {
                            data: novosDadosFormulario.data,
                            hora: novosDadosFormulario.horario
                        });
                    }
                    navigation.goBack();
                }}
            />

            <FooterMenu />
        </Container>
    );
}

const styles = StyleSheet.create({
    cardEvolucao: {
        backgroundColor: '#fff',
        marginHorizontal: 20,
        padding: 20,
        borderRadius: 20,
        elevation: 3,
        shadowColor: '#000',
        shadowOpacity: 0.1,
        shadowRadius: 5,
    },
    tituloEvolucao: {
        fontSize: 20,
        fontWeight: 'bold',
        textAlign: 'center',
        marginBottom: 10,
    },
    linhaDivisoria: {
        height: 1,
        backgroundColor: '#eee',
        marginBottom: 20,
    },
    itemStatus: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 20,
    },
    textoStatusContainer: {
        marginLeft: 15,
        flex: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    nomeStatus: {
        fontSize: 16,
        fontWeight: '600',
        color: '#333',
    },
    statusInativo: {
        fontSize: 16,
        color: '#ccc',
    },
    dataStatus: {
        fontSize: 12,
        color: '#999',
    },
    containerBotoes: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 10,
    },
    botao: {
        flex: 1,
        paddingVertical: 12,
        borderRadius: 25,
        borderWidth: 1.5,
        alignItems: 'center',
        marginHorizontal: 5,
    },
    botaoReagendar: {
        borderColor: '#6cb1e0',
    },
    textoReagendar: {
        color: '#6cb1e0',
        fontWeight: 'bold',
    },
    botaoCancelar: {
        borderColor: '#ff6b6b',
    },
    textoCancelar: {
        color: '#ff6b6b',
        fontWeight: 'bold',
    },
    verPrescricoesBotao: {
        paddingVertical: 12,
        width: "100%",
        borderRadius: 25,
        borderWidth: 1.5,
        borderColor: "#6cb1e0",
        alignItems: "center",
        backgroundColor: "#e9f6fc",
        alignSelf: "center",
    },
    verPrescricoesText: {
        color: "#2c7fbf",
        fontWeight: "700",
    },
});
