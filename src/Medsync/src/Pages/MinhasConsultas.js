import React, { useState } from "react";
import { View, StyleSheet, TouchableOpacity, FlatList, Text} from "react-native";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNavigation } from "@react-navigation/native";

import CardConsulta from "../components/Consultas/CardConsulta";
import Header from "../components/Header";
import Container from "../components/Container";
import Body from "../components/Body";
import FooterMenu from "../components/FooterMenu";

const consultasMockadas = [
    { id: '1', medico: 'Dr. Ricardo Turner', especialidade: 'Dermatologista', local: 'Hospital Luz', data: '12 de Julho', hora: '14:30', status: 'proximas' },
    { id: '2', medico: 'Dra. Fernanda Lima', especialidade: 'Ginecologia', local: 'Clínica Vida', data: '20 de Maio', hora: '09:00', status: 'passadas' },
    { id: '3', medico: 'Dra. Ana Costa', especialidade: 'Cardiologia', local: 'Hospital Central', data: '15 de Abril', hora: '10:15', status: 'passadas' },
    { id: '4', medico: 'Dr. Carlos Souza', especialidade: 'Oftalmologia', local: 'Clínica Visão', data: '02 de Maio', hora: '16:00', status: 'canceladas' },
    { id: '5', medico: 'Dr. Marcos Silva', especialidade: 'Ortopedia', local: 'Clínica Boa Forma', data: '25 de Agosto', hora: '10:00', status: 'proximas' },
    { id: '6', medico: 'Dra. Juliana Mendes', especialidade: 'Pediatria', local: 'Hospital Infantil', data: '10 de Setembro', hora: '08:30', status: 'proximas' },
];

const MinhasConsultas = () => {
    const navigation = useNavigation(); 

    const [abaAtiva, setAbaAtiva] = useState('proximas');
    const [listaConsultas, setListaConsultas] = useState(consultasMockadas);

    const consultasFiltradas = listaConsultas.filter(
        (consulta) => consulta.status === abaAtiva
    );

    const atualizarConsulta = (idDaConsulta, novasInformacoes) => {
        const listaAtualizada = listaConsultas.map(consulta => {
            if (consulta.id === idDaConsulta) {
                return { ...consulta, ...novasInformacoes };
            }
            return consulta;
        });
        setListaConsultas(listaAtualizada); 
    };
    
    const irParaDetalhes = (item) => {
        navigation.navigate('DetalhesConsultas', {
            consultaSelecionada: item, 
            atualizarConsulta: atualizarConsulta 
        });
    };

    return (
        <Container>
            <Header title="Minhas Consultas" onBack={() => { }} />
            <Body>
                <View style={styles.areaAbas}>
                    <TouchableOpacity onPress={() => setAbaAtiva('proximas')}>
                        <Text style={abaAtiva === 'proximas' ? styles.ativa : styles.inativa}>Próximas</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setAbaAtiva('passadas')}>
                        <Text style={abaAtiva === 'passadas' ? styles.ativa : styles.inativa}>Passadas</Text>
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => setAbaAtiva('canceladas')}>
                        <Text style={abaAtiva === 'canceladas' ? styles.ativa : styles.inativa}>Canceladas</Text>
                    </TouchableOpacity>
                </View>

                <FlatList
                    data={consultasFiltradas}
                    keyExtractor={(item) => item.id}
                    renderItem={({ item }) => (
                            <CardConsulta item={item}
                            aoClicarDetalhes={() => irParaDetalhes(item)}
                            />
                        
                    )}
                />
            </Body>
            <FooterMenu />
        </Container>
    );
};

const styles = StyleSheet.create({
    areaAbas: {
        flexDirection: 'row',
        justifyContent: 'space-around',
        width: '100%',
        paddingVertical: 15
    },
    ativa: {
        color: '#4a90e2',
        fontWeight: 'bold',
        borderBottomWidth: 2,
        borderBottomColor: '#4a90e2'
    },
    inativa: {
        color: 'gray'
    }
});

export default MinhasConsultas;
