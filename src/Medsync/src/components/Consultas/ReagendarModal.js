import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet} from 'react-native';

import Step1Data from '../Agendamento/Step1Data';
import Step2Horario from '../Agendamento/Step2Horario';

export default function ModalReagendar({ visivel, aoFechar, aoConfirmar }) {
    const [formData, setFormData] = useState({ data: null, horario: null });

    return (
        <Modal
            animationType="slide"
            transparent={true}
            visible={visivel}
            onRequestClose={aoFechar}
        >
            <View style={styles.overlay}>
                <View style={styles.card}>
                    <Text style={styles.titulo}>Novo agendamento</Text>

                    {/* SE NÃO TEM DATA: MOSTRA O CALENDÁRIO */}
                    {!formData.data ? (
                        <View style={styles.passoContainer}>
                            <Text style={styles.subtitulo}>1. Escolha a nova data</Text>
                            <Step1Data formData={formData} setFormData={setFormData} />
                        </View>
                    ) : (
                        /* SE JÁ TEM DATA: MOSTRA OS HORÁRIOS */
                        <View style={styles.passoContainer}>
                            <View style={styles.headerHorario}>
                                <Text style={styles.subtitulo}>2. Escolha o horário</Text>
                                <TouchableOpacity onPress={() => setFormData({ data: null, horario: null })}>
                                    <Text style={styles.textoTrocarData}>Trocar Data</Text>
                                </TouchableOpacity>
                            </View>
                            
                            <View style={{ flex: 1 }}>
                                <Step2Horario formData={formData} setFormData={setFormData} />
                            </View>
                        </View>
                    )}

                    <View style={styles.botoesContainer}>
                        <TouchableOpacity
                            disabled={!formData.data || !formData.horario}
                            style={[
                                styles.botao,
                                (!formData.data || !formData.horario) ? styles.botaoDesabilitado : styles.botaoConfirmar
                            ]}
                            onPress={() => aoConfirmar(formData)}
                        >
                            <Text style={styles.textoBotaoConfirmar}>Confirmar Reagendamento</Text>
                        </TouchableOpacity>

                        <TouchableOpacity
                            style={[styles.botao, styles.botaoVoltar]}
                            onPress={() => {
                                setFormData({ data: null, horario: null });
                                aoFechar();
                            }}
                        >
                            <Text style={styles.textoBotaoVoltar}>Voltar</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        justifyContent: 'flex-end',
    },
    card: {
        backgroundColor: 'white',
        width: '100%',
        height: '85%', 
        padding: 20,
        borderTopLeftRadius: 25,
        borderTopRightRadius: 25,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: -2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    titulo: {
        fontSize: 22,
        fontWeight: 'bold',
        marginBottom: 15,
        color: '#333',
        textAlign: 'center',
    },
    passoContainer: {
        flex: 1, 
    },
    headerHorario: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: 10,
    },
    subtitulo: {
        fontSize: 16,
        fontWeight: '600',
        color: '#555',
        marginBottom: 10,
    },
    textoTrocarData: {
        color: '#4CA6A8',
        fontWeight: 'bold',
        textDecorationLine: 'underline',
    },
    botoesContainer: {
        marginTop: 15,
        paddingBottom: 10,
    },
    botao: {
        width: '100%',
        paddingVertical: 15,
        borderRadius: 25,
        alignItems: 'center',
        marginBottom: 10,
    },
    botaoConfirmar: {
        backgroundColor: '#5CB85C',
    },
    botaoDesabilitado: {
        backgroundColor: '#ccc',
    },
    textoBotaoConfirmar: {
        color: 'white',
        fontWeight: 'bold',
        fontSize: 16,
    },
    botaoVoltar: {
        backgroundColor: 'white',
        borderWidth: 1.5,
        borderColor: '#4CA6A8',
    },
    textoBotaoVoltar: {
        color: '#4CA6A8',
        fontWeight: 'bold',
        fontSize: 16,
    },
});