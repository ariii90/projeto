// AdmScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, TextInput, Button, FlatList, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function AdmScreen() {
  const [nome, setNome] = useState('');
  const [matricula, setMatricula] = useState('');
  const [alunos, setAlunos] = useState([]);
  const [ticketHoje, setTicketHoje] = useState({}); // { matricula: status }
  const [matriculaCredito, setMatriculaCredito] = useState('');
  const [qtdCredito, setQtdCredito] = useState('');

  // Carrega alunos e tickets ao iniciar a tela
  useEffect(() => {
    carregarAlunos();
    carregarTicketsHoje();
  }, []);

  // Função para carregar alunos do AsyncStorage
  const carregarAlunos = async () => {
    try {
      const alunosStr = await AsyncStorage.getItem('alunos');
      if (alunosStr) {
        setAlunos(JSON.parse(alunosStr));
      }
    } catch (error) {
      console.log('Erro ao carregar alunos:', error);
    }
  };

  // Função para salvar alunos no AsyncStorage
  const salvarAlunos = async (novosAlunos) => {
    try {
      await AsyncStorage.setItem('alunos', JSON.stringify(novosAlunos));
      setAlunos(novosAlunos);
    } catch (error) {
      console.log('Erro ao salvar alunos:', error);
    }
  };

  // Função para adicionar novo aluno
  const adicionarAluno = () => {
    if (!nome.trim() || !matricula.trim()) {
      Alert.alert('Erro', 'Preencha nome e matrícula.');
      return;
    }

    if (alunos.find((a) => a.matricula === matricula.trim())) {
      Alert.alert('Erro', 'Matrícula já cadastrada.');
      return;
    }

    const novoAluno = { nome: nome.trim(), matricula: matricula.trim() };
    const novosAlunos = [...alunos, novoAluno];
    salvarAlunos(novosAlunos);
    setNome('');
    setMatricula('');
  };

  // Carrega status dos tickets do dia atual
  const carregarTicketsHoje = async () => {
    try {
      const hoje = new Date().toDateString();
      let statusTickets = {};

      // Para cada aluno, verifica ticket no AsyncStorage com a chave 'ticket_<matricula>'
      for (const aluno of alunos) {
        const ticketStr = await AsyncStorage.getItem(`ticket_${aluno.matricula}`);
        if (ticketStr) {
          const ticketData = JSON.parse(ticketStr);
          if (ticketData.data === hoje) {
            statusTickets[aluno.matricula] = ticketData.status;
          }
        }
      }
      setTicketHoje(statusTickets);
    } catch (error) {
      console.log('Erro ao carregar tickets:', error);
    }
  };

  // Resetar tickets do dia (remove tickets do AsyncStorage)
  const resetarTickets = async () => {
    try {
      const hoje = new Date().toDateString();

      // Remove apenas tickets do dia de hoje
      for (const aluno of alunos) {
        const ticketStr = await AsyncStorage.getItem(`ticket_${aluno.matricula}`);
        if (ticketStr) {
          const ticketData = JSON.parse(ticketStr);
          if (ticketData.data === hoje) {
            await AsyncStorage.removeItem(`ticket_${aluno.matricula}`);
          }
        }
      }
      Alert.alert('Sucesso', 'Tickets resetados para todos os alunos.');
      setTicketHoje({});
    } catch (error) {
      console.log('Erro ao resetar tickets:', error);
      Alert.alert('Erro', 'Falha ao resetar tickets.');
    }
  };

  // Atualiza lista de tickets quando alunos ou tickets mudam
  useEffect(() => {
    carregarTicketsHoje();
  }, [alunos]);

  // Renderiza item da lista de alunos
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.nome}>{item.nome} ({item.matricula})</Text>
      <Text style={{ color: ticketHoje[item.matricula] ? 'green' : 'red' }}>
        {ticketHoje[item.matricula]
          ? `Ticket: ${ticketHoje[item.matricula]}`
          : 'Não pegou ticket'}
      </Text>
    </View>
  );

  // Função para creditar tickets
  const creditarTickets = async () => {
    if (!matriculaCredito || !qtdCredito) {
      Alert.alert('Erro', 'Preencha matrícula e quantidade.');
      return;
    }
    const aluno = alunos.find(a => a.matricula === matriculaCredito);
    if (!aluno) {
      Alert.alert('Erro', 'Matrícula não encontrada.');
      return;
    }
    const atual = await AsyncStorage.getItem(`tickets_${matriculaCredito}`);
    const novoSaldo = (atual ? parseInt(atual) : 0) + parseInt(qtdCredito);
    await AsyncStorage.setItem(`tickets_${matriculaCredito}`, String(novoSaldo));
    Alert.alert('Sucesso', `Foram creditados ${qtdCredito} tickets para ${aluno.nome}.`);
    setMatriculaCredito('');
    setQtdCredito('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Painel do Administrador</Text>

      <TextInput
        placeholder="Nome do aluno"
        value={nome}
        onChangeText={setNome}
        style={styles.input}
      />

      <TextInput
        placeholder="Matrícula"
        value={matricula}
        onChangeText={setMatricula}
        style={styles.input}
        keyboardType="numeric"
      />

      <Button title="Adicionar Aluno" onPress={adicionarAluno} />

      <Text style={styles.subTitle}>Creditar tickets para estudante:</Text>
      <TextInput
        placeholder="Matrícula do estudante"
        value={matriculaCredito}
        onChangeText={setMatriculaCredito}
        style={styles.input}
        keyboardType="numeric"
      />
      <TextInput
        placeholder="Quantidade de tickets"
        value={qtdCredito}
        onChangeText={setQtdCredito}
        style={styles.input}
        keyboardType="numeric"
      />
      <Button title="Creditar Tickets" onPress={creditarTickets} color="#4CAF50" />

      <Text style={styles.subTitle}>Alunos cadastrados:</Text>

      {alunos.length === 0 ? (
        <Text>Nenhum aluno cadastrado.</Text>
      ) : (
        <FlatList
          data={alunos}
          keyExtractor={(item) => item.matricula}
          renderItem={renderItem}
          style={{ marginTop: 10 }}
        />
      )}

      <View style={{ marginTop: 20 }}>
        <Button title="Resetar Tickets do Dia" color="red" onPress={resetarTickets} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 40,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  subTitle: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#0099ff',
    padding: 10,
    marginBottom: 10,
    borderRadius: 6,
  },
  item: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10,
    borderBottomColor: '#ccc',
    borderBottomWidth: 1,
  },
  nome: {
    fontSize: 18,
  },
});

import { createStackNavigator } from '@react-navigation/stack';
import LoginScreen from './LoginScreen';
import HomeScreen from './HomeScreen';

const Stack = createStackNavigator();

function MyStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="Login" component={LoginScreen} />
      <Stack.Screen name="Home" component={HomeScreen} />
      {/* ...outras telas */}
    </Stack.Navigator>
  );
}
