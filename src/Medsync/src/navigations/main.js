import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "../screens/CatalogScreen";
import MinhasConsultas from "../Pages/MinhasConsultas"
import DetalhesConsulta from "../Pages/DetalhesConsultas";
import PerfilMedico from "../Pages/PerfilMedico";
import Container from "../components/Container";
import Header from "../components/Header";
import Body from "../components/Body";
import FooterMenu from "../components/FooterMenu";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import DetalhesConsultas from "../Pages/DetalhesConsultas";

const Stack = createStackNavigator();


const WithLayout = ({ component: Component, title }) => {
  return (
    <Container>
      <Header title={title} />
      <Body>
        <View>
          <Component />
        </View>
        <StatusBar style="auto" />
      </Body>
      <FooterMenu />
    </Container>
  );
};

const Main = () => {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="Home"
        options={{ headerShown: false }}
      >
        {() => <WithLayout component={HomeScreen} title="Página Inicial" />}
      </Stack.Screen>

      <Stack.Screen
        name="MinhasConsultas"
        component={MinhasConsultas}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="DetalhesConsulta"
        component={DetalhesConsultas}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="PerfilMedico"
        component={PerfilMedico}
        options={{ headerShown: false }}
      />
    </Stack.Navigator>
  );
};

export default Main;
