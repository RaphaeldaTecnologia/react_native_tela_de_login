import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LoginScreen from "./components/LoginScreen";
import HomeScreen from "./components/HomeScreen";
import PerfilScreen from "./components/PerfilScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        
        <Stack.Screen 
          name="Login" 
          component={LoginScreen} 
          options={{ headerShown: false }}
        />

        <Stack.Screen 
          name="Home" 
          component={HomeScreen} 
          options={{ title: "Tela Principal" }}
        />

        <Stack.Screen 
          name="Perfil_Teste" 
          component={PerfilScreen} 
          options={{ title: "Perfil" }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
