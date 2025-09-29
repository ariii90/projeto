

import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Button, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ReceberTicketScreen({ intervaloInicio = '10:00', matricula }) {
  const [podeReceber, setPodeReceber] = useState(false);
  const [ticketRecebido, setTicketRecebido] = useState(false);
  // Removido botão de região permitida
  const [jaPegouHoje, setJaPegouHoje] = useState(false);

  useEffect(() => {
    // Verifica se está nos 5 minutos antes do intervalo
    const agora = new Date();
    const [hora, minuto] = intervaloInicio.split(':').map(Number);
    const intervalo = new Date();
    intervalo.setHours(hora, minuto - 5, 0, 0);
    const intervaloFim = new Date();
    intervaloFim.setHours(hora, minuto, 0, 0);
    setPodeReceber(agora >= intervalo && agora < intervaloFim);
  }, [intervaloInicio]);

  useEffect(() => {
    // Verifica se já pegou ticket hj
    const verificarTicketHoje = async () => {
      if (!matricula) return;
      const hoje = new Date().toDateString();
      const ticketStr = await AsyncStorage.getItem(`ticket_${matricula}`);
      if (ticketStr) {
        const ticketData = JSON.parse(ticketStr);
        if (ticketData.data === hoje) {
          setJaPegouHoje(true);
          setTicketRecebido(ticketData.status === 'disponível');
          return;
        }
      }
      setJaPegouHoje(false);
      setTicketRecebido(false);
    };
    verificarTicketHoje();
  }, [matricula]);

  const handleReceberTicket = async () => {
    if (jaPegouHoje) {
      Alert.alert('Limite diário', 'Você já recebeu seu ticket hoje.');
      return;
    }
    const hoje = new Date().toDateString();
    const ticketData = { status: 'disponível', data: hoje };
    await AsyncStorage.setItem(`ticket_${matricula}`, JSON.stringify(ticketData));
    setTicketRecebido(true);
    setJaPegouHoje(true);
    Alert.alert('Ticket recebido', 'Seu ticket está disponível!');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Status: {ticketRecebido ? 'Ticket disponível' : 'Sem ticket'}</Text>
      {/* Removido botão de região permitida */}
      {podeReceber && !ticketRecebido && !jaPegouHoje && (
        <Button title="Receber Ticket" onPress={handleReceberTicket} />
      )}
      {!podeReceber && (
        <Text>O botão ficará disponível 5 minutos antes do intervalo.</Text>
      )}
      {jaPegouHoje && (
        <Text style={{ color: 'red', marginTop: 10 }}>Você já recebeu seu ticket hoje.</Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff', // <- força fundo branco
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 10,
  },
});
import { validarSenhaAdm, salvarSenhaAdm } from './utils';

// quando ADM tentar logar
const handleLoginAdm = async () => {
  const valido = await validarSenhaAdm(senhaDigitada);
  if (valido) {
    navigation.navigate("AdmScreen");
  } else {
    alert("Senha incorreta!");
  }
};

