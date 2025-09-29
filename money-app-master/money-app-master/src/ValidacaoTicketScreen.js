// ValidacaoTicketScreen.js
import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Exemplo simples de cadastro para trazer nome da matrícula (pode ser extendido depois)
const alunosCadastrados = {
  '162': 'João Silva',
  '199': 'Maria Oliveira',
  '166': 'Carlos Souza',
};

export default function ValidacaoTicketScreen() {
  const [matricula, setMatricula] = useState('');
  const [ticketInfo, setTicketInfo] = useState(null);
  const [statusExibido, setStatusExibido] = useState('');

  // Função para verificar ticket do aluno
  const verificarTicket = async () => {
    if (!matricula) {
      Alert.alert('Erro', 'Digite a matrícula para verificar.');
      return;
    }

    try {
      const ticketDataStr = await AsyncStorage.getItem(`ticket_${matricula}`);
      const hoje = new Date().toDateString();

      if (!ticketDataStr) {
        setTicketInfo(null);
        setStatusExibido('Nenhum ticket encontrado para essa matrícula.');
        return;
      }

      const ticketData = JSON.parse(ticketDataStr);

      if (ticketData.data !== hoje) {
        setTicketInfo(null);
        setStatusExibido('Nenhum ticket válido para hoje.');
        return;
      }

      setTicketInfo(ticketData);
      setStatusExibido(`Ticket status: ${ticketData.status}`);
    } catch (error) {
      console.log('Erro ao acessar AsyncStorage:', error);
      Alert.alert('Erro', 'Falha ao buscar ticket.');
    }
  };

  // Função para marcar ticket como usado
  const usarTicket = async () => {
    if (!ticketInfo) {
      Alert.alert('Erro', 'Não há ticket para usar.');
      return;
    }
    if (ticketInfo.status === 'usado') {
      Alert.alert('Aviso', 'Ticket já foi usado.');
      return;
    }

    try {
      const ticketAtualizado = { ...ticketInfo, status: 'usado' };
      await AsyncStorage.setItem(`ticket_${matricula}`, JSON.stringify(ticketAtualizado));
      setTicketInfo(ticketAtualizado);
      setStatusExibido('Ticket status: usado');
      Alert.alert('Sucesso', 'Ticket marcado como usado.');
    } catch (error) {
      console.log('Erro ao atualizar ticket:', error);
      Alert.alert('Erro', 'Falha ao atualizar ticket.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Validação do Ticket</Text>

      <TextInput
        style={styles.input}
        placeholder="Digite a matrícula do aluno"
        value={matricula}
        onChangeText={setMatricula}
        keyboardType="numeric"
        autoCapitalize="none"
      />

      <Button title="Verificar Ticket" onPress={verificarTicket} />

      {statusExibido ? <Text style={styles.status}>{statusExibido}</Text> : null}

      {ticketInfo && ticketInfo.status === 'disponível' && (
        <View style={{ marginTop: 20 }}>
          <Button title="Usar Ticket" onPress={usarTicket} />
        </View>
      )}

      {ticketInfo && (
        <Text style={styles.infoAluno}>
          Nome: {alunosCadastrados[matricula] || 'Aluno não cadastrado'}{'\n'}
          Matrícula: {matricula}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 50,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: '#0099ff',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
  },
  status: {
    marginTop: 20,
    fontSize: 18,
  },
  infoAluno: {
    marginTop: 20,
    fontSize: 18,
    fontWeight: 'bold',
  },
});
