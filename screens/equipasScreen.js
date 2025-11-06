// screens/EquipasScreen.js
// Ecrã que mostra uma lista de equipas.
// Nesta fase usamos um ARRAY LOCAL (mock) para montar a interface.
// Depois trocamos pelo ficheiro JSON: /data/teams.json (mesma estrutura).

import React from "react";
import { View, Text, FlatList } from "react-native";

// Estilos num ficheiro APARTADO (como o stor pediu)
import styles from "./estilosScreens/estilosEquipas";

export default function EquipasScreen() {
  // ------- DADOS DE EXEMPLO (mock) -------
  // Mantém a estrutura simples e coerente com o que vais pôr no JSON.
  const equipas = [
    { id: 1, name: "FC Porto", country: "Portugal" },
    { id: 2, name: "Sporting CP", country: "Portugal" },
    { id: 3, name: "Real Madrid", country: "Spain" },
    { id: 4, name: "Barcelona", country: "Spain" },
    { id: 5, name: "Liverpool", country: "England" },
    { id: 6, name: "Chelsea", country: "England" },
  ];
  // ------- FIM MOCK -------

  // Como a FlatList renderiza cada item (recebe { item } e devolve JSX)
  const renderItem = ({ item }) => (
    <View style={styles.row}>
      {/* Nome da equipa (em destaque) */}
      <Text style={styles.team}>{item.name}</Text>
      {/* País (info secundária) */}
      <Text style={styles.country}>{item.country}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* FlatList é a forma performante de renderizar listas no React Native */}
      <FlatList
        data={equipas}                              // array de dados
        keyExtractor={(item) => item.id.toString()} // chave única por item
        renderItem={renderItem}                     // como desenhar cada item
        contentContainerStyle={styles.listPad}      // padding da área da lista
        ItemSeparatorComponent={() => <View style={styles.sep} />} // separador entre linhas
      />
    </View>
  );
}
