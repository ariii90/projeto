// IntervaloScreen.js
import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function IntervaloScreen() {
  const intervaloInicio = { horas: 12, minutos: 0 };   // 12:00
  const intervaloFim = { horas: 12, minutos: 30 };     // 12:30

  const [agora, setAgora] = useState(new Date());
  const [status, setStatus] = useState('');
  const [tempoRestante, setTempoRestante] = useState('');

  useEffect(() => {
    const timer = setInterval(() => {
      const agora = new Date();
      setAgora(agora);

      const inicio = new Date();
      inicio.setHours(intervaloInicio.horas, intervaloInicio.minutos, 0, 0);

      const fim = new Date();
      fim.setHours(intervaloFim.horas, intervaloFim.minutos, 0, 0);

      if (agora < inicio) {
        // Antes do intervalo
        setStatus('Intervalo ainda não começou');
        setTempoRestante(formatarTempo(inicio - agora));
      } else if (agora >= inicio && agora <= fim) {
        // Durante o intervalo
        setStatus('Intervalo ativo!');
        setTempoRestante(formatarTempo(fim - agora));
      } else {
        // Depois do intervalo
        setStatus('Intervalo encerrado');
        setTempoRestante('');
      }
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Função para formatar milissegundos em MM:SS
  const formatarTempo = (ms) => {
    const totalSegundos = Math.floor(ms / 1000);
    const minutos = Math.floor(totalSegundos / 60);
    const segundos = totalSegundos % 60;
    return `${minutos.toString().padStart(2, '0')}:${segundos.toString().padStart(2, '0')}`;
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Status do Intervalo</Text>
      <Text style={styles.status}>{status}</Text>
      {tempoRestante ? <Text style={styles.tempo}>Tempo restante: {tempoRestante}</Text> : null}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 30,
    marginTop: 40,
    alignItems: 'center',
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  status: {
    fontSize: 22,
    marginBottom: 10,
  },
  tempo: {
    fontSize: 18,
    color: '#555',
  },
});

