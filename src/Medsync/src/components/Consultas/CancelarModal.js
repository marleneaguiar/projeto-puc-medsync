import React from 'react';
import { Modal, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

export default function ModalCancelar({ visivel, aoFechar, aoConfirmar }) {
    return (
        <Modal
            animationType="fade"
            transparent={true}
            visible={visivel}
            onRequestClose={aoFechar}
        >
            <View style={styles.overlay}>
                <View style={styles.card}>
                    <Text style={styles.titulo}>Deseja Cancelar?</Text>

                    <TouchableOpacity 
                        style={[styles.botao, styles.botaoConfirmar]} 
                        onPress={aoConfirmar}
                    >
                        <Text style={styles.textoBotaoConfirmar}>Sim, cancelar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity 
                        style={[styles.botao, styles.botaoVoltar]} 
                        onPress={aoFechar}
                    >
                        <Text style={styles.textoBotaoVoltar}>Não, manter consulta</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
}

const styles = StyleSheet.create({
    overlay: {
        flex: 1,
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        justifyContent: 'center',
        alignItems: 'center',
    },
    card: {
        backgroundColor: 'white',
        width: '85%',
        padding: 30,
        borderRadius: 20,
        alignItems: 'center',
        // Sombra para dar destaque
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 10,
        elevation: 5,
    },
    titulo: {
        fontSize: 18,
        fontWeight: 'bold',
        marginBottom: 25,
        color: '#333',
    },
    botao: {
        width: '100%',
        paddingVertical: 12,
        borderRadius: 25,
        alignItems: 'center',
        marginBottom: 10,
    },
    botaoConfirmar: {
        backgroundColor: '#F25244', 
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