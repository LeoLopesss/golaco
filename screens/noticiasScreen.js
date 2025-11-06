// screens/noticiasScreen.js
// ----------------------------------------------------------------------
//  Ecrã de detalhe da notícia.
//
// - Recebe um objeto `noticia` vindo do HomeScreen.
// - Mostra a imagem, título, data e o texto completo da notícia.
// - Usa ScrollView para permitir scroll (útil em ecrãs pequenos).
// ----------------------------------------------------------------------


import { ScrollView, View, Text, Image } from "react-native";

// Importa os estilos definidos num ficheiro separado
import styles from "./estilosScreens/estilosNoticias";


// ----------------------------------------------------------------------
//  MAPA DE IMAGENS
// ----------------------------------------------------------------------
// Mesmo princípio usado no HomeScreen.
// A string que vem do JSON (ex: "sporting_campeao") é convertida
// para o ficheiro local correto.
// ----------------------------------------------------------------------

const IMAGENS_NOTICIAS = {
  sporting_campeao: require("../assets/noticias/festa_sporting.jpg"),
  alverca_europa_conference: require("../assets/noticias/alverca.jpg"),};




// ----------------------------------------------------------------------
// Componente principal: NoticiaScreen
// ----------------------------------------------------------------------
// Este ecrã é acedido a partir do HomeScreen via:
//
// navigation.navigate("Noticia", { noticia: item })
//
// O parâmetro `{ noticia: item }` contém todos os dados da notícia
// selecionada (título, descrição, data, imagem, conteúdo, etc.)
// ----------------------------------------------------------------------
export default function NoticiaScreen({ route }) {

  // ----------------------------------------------------------
  // 📦 Extrai o parâmetro 'noticia' do objeto route.params
  // ----------------------------------------------------------
  // A prop 'route' é automaticamente fornecida pelo React Navigation
  // e contém os parâmetros enviados no navigate().
  //
  // Exemplo prático:
  //    navigation.navigate("Noticia", { noticia: item })
  //
  // Aqui, o 'item' é recebido e guardado em route.params.noticia.
  // ----------------------------------------------------------
  const { noticia } = route.params;// É o objeto que extrai todos os parâmetros enviados pelo ecrã anterior (HomeScreen).
                                    //Ou seja, é o objeto notícia completo selecionado pelo utilizador.

  // Seleciona a imagem certa de acordo com a chave do JSON
  const imgSource = IMAGENS_NOTICIAS[noticia.imagem] || IMAGEM_DEFAULT;

  // ----------------------------------------------------------
  // Renderização do ecrã
  // ----------------------------------------------------------
  return (
    // ScrollView permite rolar o texto completo (caso seja longo)
    <ScrollView style={styles.container}>
      
      {/* Imagem principal da notícia */}
      <Image source={imgSource} style={styles.imagem} />

      {/* Cabeçalho: título e data */}
      <View style={styles.header}>
        <Text style={styles.titulo}>{noticia.titulo}</Text>
        <Text style={styles.data}>{noticia.data}</Text>
      </View>

      {/* Corpo do texto: conteúdo completo */}
      <Text style={styles.conteudo}>{noticia.conteudo}</Text>
    </ScrollView>
  );
}
