// screens/HomeScreen.js
// Ecrã inicial da app.
// Mostra uma lista de notícias. Ao clicar numa notícia,
// navega para o ecrã NoticiaScreen e mostra o conteúdo completo.

import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
} from "react-native";

// Estilos (ficheiro separado, como o stor pediu)
import styles from "./estilosScreens/estilosHome";

// JSON local com notícias
import noticias from "../data/noticias.json";

// 🔹 Mapa das imagens de notícias – faz a ponte entre a string do JSON
// (campo "imagem") e o ficheiro real dentro de /assets/noticias.
const IMAGENS_NOTICIAS = {
  // vem do JSON: "imagem": "sporting_campeao"
  sporting_campeao: require("../assets/noticias/festa_sporting.jpg"),

  // vem do JSON: "imagem": "alverca_europa_conference"
  alverca_europa_conference: require("../assets/noticias/alverca.jpg"),
};

// Imagem de fallback caso alguma chave não exista no mapa
const IMAGEM_DEFAULT = require("../assets/noticias/festa_sporting.jpg");

export default function HomeScreen({ navigation }) {
  // Como desenhar cada item (notícia) na FlatList
  const renderNoticia = ({ item }) => {
    // Escolhe a imagem correspondente à chave que vem do JSON.
    // Ex.: item.imagem === "sporting_campeao"
    const imgSource = IMAGENS_NOTICIAS[item.imagem] || IMAGEM_DEFAULT;

    return (
      <TouchableOpacity
        style={styles.card}
        // Ao clicar na notícia -> navegar para "Noticia"
        // e passar o objeto completo como parâmetro
        onPress={() => navigation.navigate("Noticia", { noticia: item })}
      >
        {/* Imagem da notícia (local, carregada via require) */}
        <Image source={imgSource} style={styles.cardImagem} />

        {/* Texto da notícia */}
        <View style={styles.cardConteudo}>
          <Text style={styles.cardTitulo}>{item.titulo}</Text>
          <Text style={styles.cardDescricao}>{item.descricao}</Text>
          <Text style={styles.cardData}>{item.data}</Text>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      {/* Título da secção de notícias */}
      <Text style={styles.sectionTitulo}>Últimas notícias</Text>

      {/* Lista de notícias */}
      <FlatList
        data={noticias}
        keyExtractor={(item) => item.id.toString()}
        renderItem={renderNoticia}
        contentContainerStyle={styles.listaConteudo}
        ListEmptyComponent={
          <Text style={styles.semNoticias}>Sem notícias disponíveis.</Text>
        }
      />
    </View>
  );
}
