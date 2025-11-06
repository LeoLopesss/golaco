// screens/campeonatosScreen.js
// Lista de campeonatos. Ao clicar, abre a classificação da liga escolhida.

import React from "react";
import { View, Text, FlatList, TouchableOpacity } from "react-native";
import styles from "./estilosScreens/estilosCampeonatos";
import campeonatos from "../data/campeonatos.json";

export default function CampeonatosScreen({ navigation }) {
  // Desenhar cada campeonato na lista
  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() =>
        navigation.navigate("Classificacao", {
          campeonatoId: item.id, // ⚠️ ESTE NOME TEM QUE BATER CERTO COM O ClassificacaoScreen
        })
      }
    >
      <Text style={styles.ligaNome}>{item.nome}</Text>
      <Text style={styles.ligaDetalhe}>
        {item.pais} • {item.epoca}
      </Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Campeonatos</Text>

      <FlatList
        data={campeonatos}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderItem}
        contentContainerStyle={styles.listaConteudo}
      />
    </View>
  );
}
