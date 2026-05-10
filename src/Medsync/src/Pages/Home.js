import * as React from "react";
import { View } from "react-native";
import { BottomNavigation, Text } from "react-native-paper";
import PerfilMedico from "./PerfilMedico"; // Provisório até ter um link entre páginas
import PrescriptionsScreen from "./PrescriptionsScreen";
import MinhasConsultas from "./MinhasConsultas";

const HomeRoute = () => (
  <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
    <Text>Bem‑vindo ao MedSync</Text>
  </View>
);

const Home = () => {
  const [index, setIndex] = React.useState(0);
  const [routes] = React.useState([
    { key: "home", title: "Home", focusedIcon: "home" },
    {key: "minhasConsultas", title: "Minhas Consultas", focusedIcon: "calendar"},
    {
      key: "prescriptions",
      title: "Prescrições",
      focusedIcon: "file-document-outline",
    },
    { key: "perfilMedico", title: "PerfilMedico", focusedIcon: "account" },
  ]);

  const renderScene = BottomNavigation.SceneMap({
    home: HomeRoute,
    minhasConsultas: MinhasConsultas,
    prescriptions: PrescriptionsScreen,
    perfilMedico: PerfilMedico,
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
