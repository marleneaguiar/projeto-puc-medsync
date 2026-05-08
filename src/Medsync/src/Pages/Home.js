import * as React from "react";
import { StyleSheet, View } from "react-native";
import { BottomNavigation, Text } from "react-native-paper";

import PerfilMedico from "./PerfilMedico"; //Provisorio até ter um link entre páginas
import PrescriptionsScreen from "./PrescriptionsScreen";

const HomeRoute = ({ navigation, jumpTo }) => (
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <Text>Bem‑vindo ao MedSync</Text>
  </View>
);

const Home = ({}) => {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: "home", title: "Home", focusedIcon: "home" },
    {
      key: "prescriptions",
      title: "Prescrições",
      focusedIcon: "file-document-outline",
    },
    { key: "perfilMedico", title: "PerfilMedico", focusedIcon: "account" }, //Provisorio até ter um link entre páginas
  ]);

  const renderScene = BottomNavigation.SceneMap({
    home: HomeRoute,
    prescriptions: PrescriptionsScreen,
    perfilMedico: PerfilMedico, //Provisorio até ter um link entre páginas
  });

  return (
    <BottomNavigation
      barStyle={{ backgroundColor: "#ffffff" }}
      activeColor="#2c2c2c"
      inactiveColor="#ccc"
      navigationState={{ index, routes }}
      onIndexChange={setIndex}
      renderScene={renderScene}
    />
  );
};

export default Home;
