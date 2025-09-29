import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, Alert } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

export default function LoginScreen({ navigation }) {
  const [tipo, setTipo] = useState('aluno'); // 'aluno' ou 'adm'
  // Removido campo de e-mail
  const [matricula, setMatricula] = useState('');
  const [senha, setSenha] = useState('');

  // Simulação de credenciais do ADM
  const credenciaisADM = { usuario: 'admin', senha: 'admin123' };

  const handleLogin = async () => {
    if (tipo === 'adm') {
      if (email === credenciaisADM.usuario && senha === credenciaisADM.senha) {
        navigation.navigate('Adm');
      } else {
        Alert.alert('Erro', 'Credenciais de administrador inválidas.');
      }
      return;
    }
    // Login de aluno por matrícula ou e-mail
    if (!matricula || !senha) {
      Alert.alert('Erro', 'Preencha matrícula e senha.');
      return;
    }
    // Busca no AsyncStorage
    const alunosStr = await AsyncStorage.getItem('alunos');
    const alunos = alunosStr ? JSON.parse(alunosStr) : [];
    const aluno = alunos.find(a => a.matricula === matricula && a.senha === senha);
    if (aluno) {
      navigation.navigate('Home', { aluno });
    } else {
      Alert.alert('Erro', 'Dados de login inválidos.');
    }
  };

  const handleCadastro = async () => {
    if (!matricula || !senha) {
      Alert.alert('Erro', 'Preencha matrícula e senha.');
      return;
    }
    const alunosStr = await AsyncStorage.getItem('alunos');
    const alunos = alunosStr ? JSON.parse(alunosStr) : [];
    if (alunos.find(a => a.matricula === matricula)) {
      Alert.alert('Erro', 'Usuário já cadastrado.');
      return;
    }
    const novoAluno = { matricula, senha };
    await AsyncStorage.setItem('alunos', JSON.stringify([...alunos, novoAluno]));
    Alert.alert('Sucesso', 'Cadastro realizado! Faça login.');
    setMatricula(''); setSenha('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login / Cadastro</Text>
      <View style={{ flexDirection: 'row', marginBottom: 10 }}>
        <Button title="Aluno" onPress={() => setTipo('aluno')} color={tipo === 'aluno' ? '#0099ff' : '#ccc'} />
        <View style={{ width: 10 }} />
        <Button title="Administrador" onPress={() => setTipo('adm')} color={tipo === 'adm' ? '#0099ff' : '#ccc'} />
      </View>
      {tipo === 'adm' ? (
        <>
          <TextInput
            placeholder="Usuário ADM"
            value={matricula}
            onChangeText={setMatricula}
            style={styles.input}
          />
          <TextInput
            placeholder="Senha ADM"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
            style={styles.input}
          />
          <Button title="Entrar como ADM" onPress={handleLogin} />
        </>
      ) : (
        <>
          <TextInput
            placeholder="Matrícula"
            value={matricula}
            onChangeText={setMatricula}
            style={styles.input}
          />
          <TextInput
            placeholder="Senha"
            secureTextEntry
            value={senha}
            onChangeText={setSenha}
            style={styles.input}
          />
          <Button title="Entrar" onPress={handleLogin} />
          <View style={{ height: 10 }} />
          <Button title="Cadastrar" onPress={handleCadastro} color="#4CAF50" />
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    padding: 10,
    marginBottom: 15,
    borderRadius: 5,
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
