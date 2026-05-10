import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';


const CardConsulta = ({ item, mostrarBotao = true }) => {

    const navigation = useNavigation();

    // Lógica de cores baseada no status
    let corStatus = '#4caf50';
    let textoStatus = 'Confirmada';

    if (item.status === 'canceladas') {
        corStatus = '#f44336';
        textoStatus = 'Cancelada';
    } else if (item.status === 'passadas') {
        corStatus = '#9e9e9e';
        textoStatus = 'Realizada';
    }

    return (
        <View style={styles.cartao}>
            <View style={styles.cabecalhoCartao}>
                <View style={styles.containerTexto}>
                    <Text style={styles.nomeMedico}>{item.medico}</Text>
                    <Text style={styles.especialidade}>{item.especialidade}</Text>
                </View>
                <View style={[styles.badgeStatus, { backgroundColor: corStatus }]}>
                    <Text style={styles.textoBadge}>{textoStatus}</Text>
                </View>
            </View>

            <View style={styles.linhaDivisoria} />

            <View style={styles.detalhesContainer}>
                <View style={styles.linhaDetalhe}>
                    <MaterialCommunityIcons name="map-marker-outline" size={16} color="#6cb1e0" />
                    <Text style={styles.textoDetalhe}>{item.local}</Text>
                </View>
                <View style={styles.linhaDetalhe}>
                    <MaterialCommunityIcons name="calendar-blank-outline" size={16} color="#6cb1e0" />
                    <Text style={styles.textoDetalhe}>{item.data}</Text>
                </View>
                <View style={styles.linhaDetalhe}>
                    <MaterialCommunityIcons name="clock-outline" size={16} color="#6cb1e0" />
                    <Text style={styles.textoDetalhe}>{item.hora}</Text>
                </View>
            </View>

            {mostrarBotao && (item.status === 'proximas' || item.status === 'passadas') && (
                <TouchableOpacity 
                    style={styles.botaoDetalhes}
                    onPress={() => navigation.navigate('DetalhesConsulta', { consultaSelecionada: item })}
                >
                    <Text style={styles.textoBotaoDetalhes}>Ver Detalhes</Text>
                </TouchableOpacity>
            )}
        </View>
    );
};

const styles = StyleSheet.create({
    cartao: {
        backgroundColor: '#ffffff',
        padding: 22,
        marginBottom: 20,
        borderRadius: 20,
        width: '95%',
        alignSelf: 'center',
        elevation: 2,
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
    },
    cabecalhoCartao: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: 12
    },
    // containerTexto: {
    //     flex: 1,
    //     paddingRight: 15,
    // },
    nomeMedico: {
        fontSize: 15,
        fontWeight: 'bold',
        color: '#4a90e2'
    },
    especialidade: {
        fontSize: 13,
        color: '#666'
    },
    badgeStatus: {
        paddingVertical: 5,
        paddingHorizontal: 6,
        borderRadius: 15,
        marginLeft: 10,
    },
    textoBadge: {
        color: '#ffffff',
        fontSize: 11,
        fontWeight: 'bold'
    },
    linhaDivisoria: {
        height: 1,
        backgroundColor: '#e0e0e0',
        marginVertical: 12
    },
    detalhesContainer: {
        marginBottom: 15
    },
    linhaDetalhe: {
        flexDirection: 'row',
        alignItems: 'center',
        marginBottom: 6
    },
    textoDetalhe: {
        marginLeft: 8,
        fontSize: 14,
        color: '#6cb1e0',
        flex: 1
    },
    botaoDetalhes: {
        borderWidth: 1.5,
        borderColor: '#6cb1e0',
        borderRadius: 25,
        paddingVertical: 10,
        alignItems: 'center'
    },
    textoBotaoDetalhes: {
        color: '#6cb1e0',
        fontSize: 14,
        fontWeight: 'bold'
    }
});

export default CardConsulta;