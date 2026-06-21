import React from "react";
import { createStackNavigator } from "@react-navigation/stack";

import HomeScreen from "../screens/CatalogScreen";
import Login from "../screens/Login";
import EsqueceuSenha from "../screens/Esqueceusuasenha";
import MinhasConsultas from "../Pages/MinhasConsultas";
import PerfilMedico from "../Pages/PerfilMedico";
import PrescriptionsScreen from "../Pages/PrescriptionsScreen";
import PrescriptionViewer from "../Pages/PrescriptionViewer";
import Container from "../components/Container";
import Header from "../components/Header";
import Body from "../components/Body";
import FooterMenu from "../components/FooterMenu";
import Home from "../screens/Login";
import Cadastro from "../screens/Cadastro";
import { StatusBar } from "expo-status-bar";
import { View } from "react-native";
import DetalhesConsultas from "../Pages/DetalhesConsultas";

const Stack = createStackNavigator();

const WithLayout = ({ component: Component, title, navigation, route }) => {
  return (
    <Container>
      <Header
        title={title}
        onBack={() => navigation?.goBack && navigation.goBack()}
      />
      <Body>
        <View style={{ flex: 1 }}>
          <Component navigation={navigation} route={route} />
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
        name="Login"
        component={Home}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="Cadastro"
        component={Cadastro}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="LoginAriel"
        component={Login}
        options={{ headerShown: false }}
      />      
      <Stack.Screen
        name="EsqueceuSenha"
        component={EsqueceuSenha}
        options={{ headerShown: false }}
      />

      <Stack.Screen name="Home" options={{ headerShown: false }}>
        {({ navigation, route }) => (
          <WithLayout
            component={HomeScreen}
            title="Página Inicial"
            navigation={navigation}
            route={route}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="MinhasConsultas"
        component={MinhasConsultas}
        options={{ headerShown: false }}
      />

      <Stack.Screen name="Prescriptions" options={{ headerShown: false }}>
        {({ navigation, route }) => (
          <WithLayout
            component={PrescriptionsScreen}
            title="Prescrições e Documentos"
            navigation={navigation}
            route={route}
          />
        )}
      </Stack.Screen>

      <Stack.Screen
        name="PrescriptionViewer"
        component={PrescriptionViewer}
        options={{ headerShown: false }}
      />

      <Stack.Screen
        name="DetalhesConsultas"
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