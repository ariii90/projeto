import AsyncStorage from '@react-native-async-storage/async-storage';
import CryptoJS from 'crypto-js';

/* ======================
   🔒 Segurança ADM
====================== */
export const salvarSenhaAdm = async (senha) => {
  const hash = CryptoJS.SHA256(senha).toString();
  await AsyncStorage.setItem('senhaADM', hash);
};

export const validarSenhaAdm = async (senhaDigitada) => {
  const senhaHashSalva = await AsyncStorage.getItem('senhaADM');
  const hashDigitada = CryptoJS.SHA256(senhaDigitada).toString();
  return senhaHashSalva === hashDigitada;
};

/* ======================
   💾 Persistência Tickets
====================== */
export const salvarTicket = async (ticket) => {
  try {
    await AsyncStorage.setItem('ticket', JSON.stringify(ticket));
  } catch (error) {
    console.error("Erro ao salvar ticket:", error);
  }
};

export const carregarTicket = async () => {
  try {
    const dados = await AsyncStorage.getItem('ticket');
    return dados ? JSON.parse(dados) : null;
  } catch (error) {
    console.error("Erro ao carregar ticket:", error);
    return null;
  }
};

/* ======================
   🕒 Verificação Horário
====================== */
export const verificarIntervalo = (horaSimulada = null) => {
  const agora = horaSimulada ? new Date(horaSimulada) : new Date();
  const inicio = new Date();
  inicio.setHours(10, 0, 0); // intervalo às 10:00
  const fim = new Date();
  fim.setHours(10, 30, 0); // até 10:30

  return agora >= inicio && agora <= fim;
};
