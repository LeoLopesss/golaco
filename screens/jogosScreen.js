// screens/jogosScreen.js
// Lista de jogos do dia, agrupados por liga.
// Ao clicar num jogo, navegamos para o ecrã InfoJogo com os detalhes.

import React from "react";
import {
  View,
  Text,
  SectionList,
  TouchableOpacity,
} from "react-native";

import styles from "./estilosScreens/estilosJogos";

// JSON simples com os jogos
import jogos from "../data/jogos.json";

export default function JogosScreen({ navigation }) {
  // Data “de hoje” (para já é fixa; se quiseres, depois ligas a Date())
  const DATA_HOJE = "2026-05-23";

  // 1) Filtrar só jogos de hoje
  const jogosHoje = jogos.filter((jogo) => jogo.data === DATA_HOJE);

  // 2) Agrupar por liga para o SectionList
  const sectionsPorLiga = Object.values(
    jogosHoje.reduce((acc, jogo) => {
      if (!acc[jogo.liga]) {
        acc[jogo.liga] = { title: jogo.liga, data: [] };
      }
      acc[jogo.liga].data.push(jogo);
      return acc;
    }, {})
  );

  // Card de cada jogo
  const renderJogo = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      // 👉 Passamos o JOGO inteiro para o InfoJogoScreen
      onPress={() => navigation.navigate("InfoJogo", { jogo: item })}
    >
      {/* Estádio */}
      <Text style={styles.estadio}>{item.estadio}</Text>

      {/* Linha com equipas e resultado */}
      <View style={styles.linhaEquipas}>
        <Text style={styles.equipaCasa}>{item.equipaCasa}</Text>

        <Text style={styles.resultado}>
          {item.golosCasa} - {item.golosFora}
        </Text>

        <Text style={styles.equipaFora}>{item.equipaFora}</Text>
      </View>
    </TouchableOpacity>
  );

  // Header de cada liga (Liga Portugal, Premier League, …)
  const renderHeaderLiga = ({ section }) => (
    <Text style={styles.ligaHeader}>{section.title}</Text>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titulo}>Jogos</Text>

      <SectionList
        sections={sectionsPorLiga}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderJogo}
        renderSectionHeader={renderHeaderLiga}
        contentContainerStyle={styles.listaConteudo}
        ListEmptyComponent={
          <Text style={styles.semJogos}>Não há jogos para hoje.</Text>
        }
      />
    </View>
  );
}
