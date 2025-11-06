// screens/jogosScreen.js
// Lista de jogos do dia, agrupados por liga.
// Ao clicar num jogo, navegamos para o ecrã InfoJogo com os detalhes.

import React from "react";
import {View, Text, SectionList, TouchableOpacity,} from "react-native";

import styles from "./estilosScreens/estilosJogos";

// JSON simples com os jogos (array de objetos)
import jogos from "../data/jogos.json";

export default function JogosScreen({ navigation }) {
  // Data "de hoje".
  // Para já está fixa; podias usar new Date() e formatar se quisesses real-time.
  const DATA_HOJE = "2026-05-23";

  // 1) Filtrar só os jogos que têm a data de hoje
  // jogosHoje vai ser um array com apenas esses jogos
  const jogosHoje = jogos.filter((jogo) => jogo.data === DATA_HOJE);

  // 2) Agrupar esses jogos por liga para o SectionList
 
  const sectionsPorLiga = Object.values(  // Agrupa os jogos do dia por liga (ex: Liga Portugal, Premier League, etc.) para exibir no SectionList
    jogosHoje.reduce((acc, jogo) => { // o reduce cria um objeto acumulador (acc) onde cada chave é o nome da liga
                                      // Pega nos jogos e mete numa lista dentro da lista de  ligas
      // Se ainda não temos esta liga no acumulador, criamos
      if (!acc[jogo.liga]) {
        acc[jogo.liga] = { title: jogo.liga, data: [] };
      }

      // Empurramos o jogo para o array data dessa liga
      acc[jogo.liga].data.push(jogo);
      return acc;
    }, {})
  );

  // 3) Função que desenha cada JOGO (cada linha/card da lista)
  // O SectionList chama isto para cada item de cada section.
  const renderJogo = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      activeOpacity={0.8}
      // Ao clicar num jogo, navega para o ecrã InfoJogo
      // e passamos o objeto 'item' (o jogo completo) como parâmetro
      onPress={() => navigation.navigate("InfoJogo", { jogo: item })}
    >
      {/* Estádio onde o jogo foi disputado */}
      <Text style={styles.estadio}>{item.estadio}</Text>

      {/* Linha com equipas e resultado */}
      <View style={styles.linhaEquipas}>
        {/* Equipa da casa */}
        <Text style={styles.equipaCasa}>{item.equipaCasa}</Text>

        {/* Resultado (golosCasa - golosFora) */}
        <Text style={styles.resultado}>
          {item.golosCasa} - {item.golosFora}
        </Text>

        {/* Equipa visitante */}
        <Text style={styles.equipaFora}>{item.equipaFora}</Text>
      </View>
    </TouchableOpacity>
  );

  // 4) Função que desenha o HEADER de cada section (cada liga)
  // O SectionList passa um objeto section, onde section.title é o nome da liga.
  const renderHeaderLiga = ({ section }) => (
    <Text style={styles.ligaHeader}>{section.title}</Text>
  );

  // 5) Render final do ecrã
  return (
    <View style={styles.container}>
      {/* Título do ecrã */}
      <Text style={styles.titulo}>Jogos</Text>

      {/* SectionList = lista com "grupos" (sections) */}
      <SectionList
        sections={sectionsPorLiga}                 // array de sections { title, data }
        keyExtractor={(item) => item.id.toString()} // chave única por jogo, o keyExtractor recebe o item (jogo) e devolve a chave única 
                                                    //o item.id.toString() converte o id num string.
        renderItem={renderJogo}                    // como desenhar cada jogo
        renderSectionHeader={renderHeaderLiga}     // como desenhar o header da liga
        contentContainerStyle={styles.listaConteudo}
        // Caso não haja jogos para a data definida
        ListEmptyComponent={
          <Text style={styles.semJogos}>Não há jogos para hoje.</Text>
        }
      />
    </View>
  );
}
