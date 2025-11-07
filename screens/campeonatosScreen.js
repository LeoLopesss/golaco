// screens/campeonatosScreen.js
// Ecrã que mostra a lista de campeonatos (Ligas).
// Quando o utilizador toca num campeonato, é enviado para o ecrã
// "Classificacao" dessa liga, passando o id da mesma na navegação.

import React from "react";
// Importamos componentes base do React Native para construir o layout
import { View, Text, FlatList, TouchableOpacity } from "react-native";

// Estilos específicos deste ecrã (ficheiro separado)
import styles from "./estilosScreens/estilosCampeonatos";

// JSON local com os campeonatos disponíveis
import campeonatos from "../data/campeonatos.json";

// Componente principal do ecrã
// Recebe "navigation" (do React Navigation) para podermos mudar de ecrã
export default function CampeonatosScreen({ navigation }) {
 
  // Função que desenha cada item (campeonato) dentro da FlatList
  // O parâmetro { item } é um objeto do JSON "campeonatos"
  const renderItem = ({ item }) => (
    // TouchableOpacity torna o card "clicável"
    <TouchableOpacity
      style={styles.card}
      // Quando o utilizador toca num campeonato:
      // - navega para o ecrã "Classificacao"
      // - envia como parâmetro "id" o item.id desta liga
      onPress={() =>
        navigation.navigate("Classificacao", {
          id: item.id,
        })
      }
    >
      {/* Nome da liga (ex: Liga Portugal, Premier League, etc.) */}
      <Text style={styles.ligaNome}>{item.nome}</Text>

      {/* Linha com país e época (ex: Portugal • 2025/26) */}
      <Text style={styles.ligaDetalhe}>
        {item.pais} • {item.epoca}
      </Text>
    </TouchableOpacity>
  );

  
  // Renderização principal do ecrã
  return (
    <View style={styles.container}>
      {/* Título no topo da página */}
      <Text style={styles.titulo}>Campeonatos</Text>

      {/* FlatList: componente optimizado para listas grandes no React Native */}
      <FlatList
        // Fonte de dados: o array do JSON "campeonatos"
        data={campeonatos}
        // keyExtractor: diz à FlatList qual é a "chave única" de cada item
        // Aqui uso o id convertido para string: "201", "301", etc. se não converter causa bugs
        keyExtractor={(item) => item.id.toString()}
        // Função que desenha cada item (o card clicável do campeonato)
        renderItem={renderItem}
        // Estilo aplicado ao conteúdo da lista (margens internas)
        contentContainerStyle={styles.listaConteudo}
      />
    </View>
  );
}
