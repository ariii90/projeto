// LocalizacaoScreen.js
import React, { useEffect, useState } from 'react';
import { View, Text, Button, StyleSheet, Alert } from 'react-native';
import * as Location from 'expo-location';

export default function LocalizacaoScreen() {
  const [localizacao, setLocalizacao] = useState(null);
  const [erroMsg, setErroMsg] = useState(null);
  const [estaNaEscola, setEstaNaEscola] = useState(false);

  // Coordenadas da escola (exemplo)
  const escolaCoords = {
    latitude: -23.55052,
    longitude: -46.633308,
    raioPermitido: 100, // metros
  };

  // Função para calcular distância entre duas coordenadas (Haversine)
  const calcularDistancia = (lat1, lon1, lat2, lon2) => {
    function toRad(x) {
      return (x * Math.PI) / 180;
    }
    const R = 6371e3; // Raio da terra em metros
    const φ1 = toRad(lat1);
    const φ2 = toRad(lat2);
    const Δφ = toRad(lat2 - lat1);
    const Δλ = toRad(lon2 - lon1);

    const a =
      Math.sin(Δφ / 2) * Math.sin(Δφ / 2) +
      Math.cos(φ1) * Math.cos(φ2) * Math.sin(Δλ / 2) * Math.sin(Δλ / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c; // distância em metros
  };

  useEffect(() => {
    (async () => {
      let { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        setErroMsg('Permissão para acessar localização negada!');
        return;
      }

      let location = await Location.getCurrentPositionAsync({});
      setLocalizacao(location.coords);

      const distancia = calcularDistancia(
        location.coords.latitude,
        location.coords.longitude,
        escolaCoords.latitude,
        escolaCoords.longitude
      );

      setEstaNaEscola(distancia <= escolaCoords.raioPermitido);
    })();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Verificação de Localização</Text>

      {erroMsg ? <Text style={{ color: 'red' }}>{erroMsg}</Text> : null}

      {localizacao ? (
        <View>
          <Text>Latitude: {localizacao.latitude.toFixed(6)}</Text>
          <Text>Longitude: {localizacao.longitude.toFixed(6)}</Text>
          <Text>
            Status: {estaNaEscola ? 'Você está dentro da escola.' : 'Você NÃO está na escola.'}
          </Text>
        </View>
      ) : (
        <Text>Obtendo localização...</Text>
      )}

      <Button
        title="Verificar novamente"
        onPress={async () => {
          let location = await Location.getCurrentPositionAsync({});
          setLocalizacao(location.coords);
          const distancia = calcularDistancia(
            location.coords.latitude,
            location.coords.longitude,
            escolaCoords.latitude,
            escolaCoords.longitude
          );
          setEstaNaEscola(distancia <= escolaCoords.raioPermitido);
          Alert.alert(
            'Status de localização',
            distancia <= escolaCoords.raioPermitido
              ? 'Você está dentro da escola!'
              : 'Você NÃO está na escola!'
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 25,
    marginTop: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
  },
});
