// screens/noticiasScreen.js
// Ecrã de detalhe da notícia

import React from "react";
import { ScrollView, View, Text, Image } from "react-native";
import styles from "./estilosScreens/estilosNoticias";

// Vamos receber o objeto 'noticia' vindo do HomeScreen
// navigation.navigate("Noticia", { noticia: item })

// 🔹 Mapa das imagens (mesmo esquema do HomeScreen)
const IMAGENS_NOTICIAS = {
  sporting_campeao: require("../assets/noticias/festa_sporting.jpg"),
  porto_benfica_reacao: require("../assets/noticias/festa_sporting.jpg"),
  festa_sporting: require("../assets/noticias/festa_sporting.jpg"),
  luta_manutencao: require("../assets/noticias/festa_sporting.jpg"),
};

const IMAGEM_DEFAULT = require("../assets/noticias/festa_sporting.jpg");

export default function NoticiaScreen({ route }) {
  // Objeto noticia passado por parâmetro
  const { noticia } = route.params;

  // Escolhe a imagem certa a partir da chave noticia.imagem
  const imgSource = IMAGENS_NOTICIAS[noticia.imagem] || IMAGEM_DEFAULT;

  return (
    <ScrollView style={styles.container}>
      {/* Imagem da notícia */}
      <Image source={imgSource} style={styles.imagem} />

      {/* Título e data */}
      <View style={styles.header}>
        <Text style={styles.titulo}>{noticia.titulo}</Text>
        <Text style={styles.data}>{noticia.data}</Text>
      </View>

      {/* Texto completo */}
      <Text style={styles.conteudo}>{noticia.conteudo}</Text>
    </ScrollView>
  );
}
