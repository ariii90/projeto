// App.js
import React from "react";
import { Text, View, Button } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createStackNavigator } from "@react-navigation/stack";

const Stack = createStackNavigator();

// --- Telas ---
function LoginScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Tela de Login / Cadastro</Text>
      <Button
        title="Entrar como Estudante"
        onPress={() => navigation.navigate("Home")}
      />
      <Button
        title="Entrar como Administrador"
        onPress={() => navigation.navigate("Admin")}
      />
    </View>
  );
}

function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Saldo de Tickets</Text>
      <Button
        title="Usar Ticket"
        onPress={() => alert("Ticket utilizado!")}
      />
      <Button
        title="Ver Histórico"
        onPress={() => navigation.navigate("Historico")}
      />
    </View>
  );
}

function HistoricoScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Histórico de uso de Tickets</Text>
    </View>
  );
}

function AdminScreen() {
  return (
    <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
      <Text>Painel do Administrador</Text>
      <Button
        title="Adicionar Tickets"
        onPress={() => alert("Tickets adicionados!")}
      />
      <Button
        title="Relatórios de Consumo"
        onPress={() => alert("Relatório gerado!")}
      />
    </View>
  );
}

// --- Navegação principal ---
export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Login">
        <Stack.Screen name="Login" component={LoginScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Historico" component={HistoricoScreen} />
        <Stack.Screen name="Admin" component={AdminScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
