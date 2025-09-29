import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function HomeScreen({ route, navigation }) {
  const { aluno } = route.params;
  const [tickets, setTickets] = useState(0);

  useEffect(() => {
    const buscarTickets = async () => {
      const ticketsStr = await AsyncStorage.getItem(`tickets_${aluno.matricula}`);
      setTickets(ticketsStr ? parseInt(ticketsStr) : 0);
    };
    buscarTickets();
  }, [aluno]);

  const usarTicket = async () => {
    if (tickets > 0) {
      await AsyncStorage.setItem(`tickets_${aluno.matricula}`, String(tickets - 1));
      setTickets(tickets - 1);
      Alert.alert('Sucesso', 'Ticket utilizado!');
    } else {
      Alert.alert('Atenção', 'Você não possui tickets disponíveis.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Bem-vindo, {aluno.matricula}!</Text>
      <Text style={styles.saldo}>Tickets disponíveis: {tickets}</Text>
      <Button title="Utilizar Ticket" onPress={usarTicket} />
      <View style={{ height: 10 }} />
      <Button title="Ver histórico de uso" onPress={() => navigation.navigate('Historico', { aluno })} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  saldo: {
    fontSize: 20,
    marginBottom: 30,
  },
});

<Stack.Navigator>
  <Stack.Screen name="Login" component={LoginScreen} />
  <Stack.Screen 
    name="Home" 
    component={HomeScreen} 
    options={{ title: 'Página Inicial' }}
  />
  // ...outras telas
</Stack.Navigator>
