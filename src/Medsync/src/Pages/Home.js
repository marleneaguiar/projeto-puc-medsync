import * as React from 'react';
import { StyleSheet, View } from "react-native";
import { BottomNavigation, Text } from 'react-native-paper';

import PerfilMedico from './PerfilMedico'; //Provisorio até ter um link entre páginas
import MinhasConsultas from './MinhasConsultas';

const HomeRoute = () => <Text></Text>;

const Home = ({}) => {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: 'home', title: 'Home', focusedIcon: 'home' },
    { key: 'minhasConsultas', title: 'Minhas Consultas', focusedIcon: 'calendar'},
    { key: 'perfilMedico', title: 'PerfilMedico', } //Provisorio até ter um link entre páginas
  ]);

  const renderScene = BottomNavigation.SceneMap({
   home: HomeRoute,
   minhasConsultas: MinhasConsultas,
   perfilMedico: PerfilMedico  //Provisorio até ter um link entre páginas
  });

  return (
    <BottomNavigation
     barStyle={{ backgroundColor: '#ffffff' }}
       activeColor="#2c2c2c"
       inactiveColor="#ccc"
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
    />
  );
};

export default Home;