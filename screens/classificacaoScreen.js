// screens/ClassificacaoScreen.js
// Mostra Classificação / Marcadores / Assistências para a liga escolhida

import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";

import styles from "./estilosScreens/estilosClassificacao";
// JSON com TODAS as ligas (Liga Portugal, Premier League, Serie A, La Liga)
import ligas from "../data/classificacoes.json";


// Logos das equipas do Json de classificações.

// Este objeto faz a "ponte" entre o nome da equipa no JSON
// e a imagem local guardada em /assets/logos/...
// A key tem de ser IGUAL ao texto do campo "equipa" no JSON.
const LOGOS = {
  "Sporting CP": require("../assets/logos/sporting.png"),
  "FC Porto": require("../assets/logos/porto.png"),
  Benfica: require("../assets/logos/benfica.png"),
  Alverca: require("../assets/logos/alverca.png"),
  "Vitória SC": require("../assets/logos/vitoria_sc.png"),
  Famalicão: require("../assets/logos/famalicao.png"),
  "Casa Pia AC": require("../assets/logos/casa_pia.png"),
  Moreirense: require("../assets/logos/moreirense.png"),
  Arouca: require("../assets/logos/arouca.png"),
  "Gil Vicente": require("../assets/logos/gil_vicente.png"),
  "SC Braga": require("../assets/logos/braga.png"),
  "Rio Ave": require("../assets/logos/rio_ave.png"),
  Boavista: require("../assets/logos/boavista.png"),
  Portimonense: require("../assets/logos/portimonense.png"),
  Farense: require("../assets/logos/farense.png"),
  "Estrela da Amadora": require("../assets/logos/estrela.png"),
  Vizela: require("../assets/logos/vizela.png"),
  "Estoril Praia": require("../assets/logos/estoril.png"),
};

// Função auxiliar: recebe o nome da equipa (string)
// e devolve o require() correspondente ou null se não estiver definido.
const getLogo = (nomeEquipa) => LOGOS[nomeEquipa] || null;


// Função para definir a COR de fundo da linha consoante a posição
// (para mostar zonas de Champions, Europa, Conference, descida, etc.)
const getBackgroundColor = (pos) => {
  if (pos === 1) return "#2ecc71"; // campeão → verde
  if (pos === 2) return "#3498db"; // 2º → playoff Champions → azul
  if (pos === 3) return "#f39c12"; // 3º → Liga Europa → laranja
  if (pos === 4) return "#9b59b6"; // 4º → Conference → roxo
  if (pos === 16) return "#c0392b";// 16º → playoff descida → vermelho escuro
  if (pos >= 17) return "#e74c3c"; // 17º e 18º → descida → vermelho
  return "#ffffff"; // resto da tabela → branco
};

export default function ClassificacaoScreen({ route }) { 
  //({route}) é o objeto que contém os parâmetros enviados via navegação dos campeonatosScreen.
  
  // 1) RECEBER O ID DA LIGA VIA NAVEGAÇÃO
 
  //route.params vai conter { id: 1 }, { id: 2 }, etc.
  //route.params.id é o número que identifica a liga escolhida."?" evita erros se route ou params forem undefined.
  const ligaId = route?.params?.id;

  // Procurar no JSON "classificoes" o objeto que tem o mesmo id do que clicámos
  // Se não encontrar (caso raro), usa ligas[0] como fallback (mostra a primeira liga do Json para não rebentar). 
  const ligaObj = ligas.find((l) => l.id === ligaId) || ligas[0];

 //Isto é um atalho para extrair vários campos de ligaObj de uma vez.
  const { liga, epoca, classificacao, marcadores = [], assistencias = [] } =ligaObj;

  // Estado local para controlar qual aba está ativa:
  // "CLASS" → Classificação
  // "MARC"  → Marcadores
  // "ASSIST"→ Assistências
  const [aba, setAba] = useState("CLASS");

  
  // 2) RENDER DE CADA LINHA DA CLASSIFICAÇÃO

  const renderItemClassificacao = ({ item }) => {
    // Vai buscar o logo com base no nome da equipa
    const logo = getLogo(item.equipa);

    return (
      <View
        style={[
          styles.dataRow, // estilo base da linha
          { backgroundColor: getBackgroundColor(item.pos) }, // cor da linha pela posição na tabela
        ]}
      >
        {/* Coluna da posição (#) */}
        <Text style={[styles.cell, styles.colPos]}>{item.pos}</Text>

        {/* Coluna do logo da equipa */}
        <View style={styles.logoContainer}>
          {/* Só desenha a imagem se o logo existir no mapa LOGOS */}
          {logo && ( // Se houver logo definido, mostra a imagem senão não mostra nada
            <Image source={logo} style={styles.logo} resizeMode="contain" />
          )}{/* resizeMode garante que o logo não é cortado nem esticado*/}
        </View>

        {/* Coluna PJ, V, E, D, GM:GS, Pts */}
        <Text style={[styles.cell, styles.colNum]}>{item.pj}</Text>
        <Text style={[styles.cell, styles.colNum]}>{item.v}</Text>
        <Text style={[styles.cell, styles.colNum]}>{item.e}</Text>
        <Text style={[styles.cell, styles.colNum]}>{item.d}</Text>
        <Text style={[styles.cell, styles.colNum]}>
          {item.gm}:{item.gs}
        </Text>
        <Text style={[styles.cell, styles.colNumPts]}>{item.pts}</Text>
      </View>
    );
  };

  
  // 3) RENDER DE CADA LINHA DE MARCADORES

  const renderItemMarcadores = ({ item, index }) => (//item(jogador) e index(pos) vêm da FlatList
    <View style={styles.rowSimple}>
      {/* Posição na lista (1º, 2º, 3º...) → por isso index + 1 */}
      <Text style={[styles.cell, styles.colPos]}>{index + 1}</Text> {/* index começa em 0 logo +1 para começar no 1*/}

      {/* Nome do jogador e clube */}
      <View style={{ flex: 1 }}>
        <Text style={styles.playerName}>{item.jogador}</Text>
        <Text style={styles.playerClub}>{item.equipa}</Text>
      </View>

      {/* Número de golos */}
      <Text style={[styles.cell, styles.colNumPts]}>{item.golos}</Text>
    </View>
  );

  
  // 4) RENDER DE CADA LINHA DE ASSISTÊNCIAS

  const renderItemAssistencias = ({ item, index }) => (
    <View style={styles.rowSimple}>
      {/* Posição na lista */}
      <Text style={[styles.cell, styles.colPos]}>{index + 1}</Text>

      {/* Nome do jogador e clube */}
      <View style={{ flex: 1 }}>
        <Text style={styles.playerName}>{item.jogador}</Text>
        <Text style={styles.playerClub}>{item.equipa}</Text>
      </View>

      {/* Número de assistências */}
      <Text style={[styles.cell, styles.colNumPts]}>{item.assistencias}</Text>
    </View>
  );

 
  // 5) RENDER PRINCIPAL DO ECRÃ
  
  return (
    <View style={styles.container}>
      {/* Título da liga + época, vindos do JSON da liga */}
      <Text style={styles.titulo}>
        {liga} {"\n"}
        {epoca}
      </Text>

      {/* ----------------- BOTÕES DAS TABS ----------------- */}
      <View style={styles.tabsContainer}>
        {/* Botão: Classificação */}
        <TouchableOpacity
          style={[styles.tabButton, aba === "CLASS" && styles.tabButtonAtivo]}
          onPress={() => setAba("CLASS")}
        >
          <Text
            style={[
              styles.tabText,
              aba === "CLASS" && styles.tabTextAtivo,
            ]}
          >
            Classificação
          </Text>
        </TouchableOpacity>

        {/* Botão: Marcadores */}
        <TouchableOpacity           //aba === "MARC" destaca a aba ativa
          style={[styles.tabButton, aba === "MARC" && styles.tabButtonAtivo]}
          onPress={() => setAba("MARC")}//ao clicar muda a aba para "MARC" (muda o estado )
        >
          <Text
            style={[
              styles.tabText,
              aba === "MARC" && styles.tabTextAtivo,
            ]}
          >
            Marcadores
          </Text>
        </TouchableOpacity>

        {/* Botão: Assistências */}
        <TouchableOpacity
          style={[
            styles.tabButton,
            aba === "ASSIST" && styles.tabButtonAtivo,
          ]}
          onPress={() => setAba("ASSIST")}
        >
          <Text
            style={[
              styles.tabText,
              aba === "ASSIST" && styles.tabTextAtivo, // aplica estilo ativo se aba for "ASSIST"
            ]}
          >
            Assistências
          </Text>
        </TouchableOpacity>
      </View>

      {/* ----------------- CABEÇALHO DA TABELA ----------------- */}
      {/* Só aparece na aba de Classificação */}
      {aba === "CLASS" && (
        <View style={styles.headerRow}>
          <Text style={[styles.cell, styles.colPos]}>#</Text>
          <Text style={[styles.cell, styles.colTeam]}>Equipa</Text>
          <Text style={[styles.cell, styles.colNum]}>PJ</Text>
          <Text style={[styles.cell, styles.colNum]}>V</Text>
          <Text style={[styles.cell, styles.colNum]}>E</Text>
          <Text style={[styles.cell, styles.colNum]}>D</Text>
          <Text style={[styles.cell, styles.colNum]}>GM:GS</Text>
          <Text style={[styles.cell, styles.colNumPts]}>Pts</Text>
        </View>
      )}

      {/* ----------------- CONTEÚDO DA ABA SELECIONADA ----------------- */}

      {/* Aba CLASSIFICAÇÃO → FlatList com a tabela da liga */}
      {aba === "CLASS" && (
        <FlatList
          data={classificacao}                          // array de equipas
          keyExtractor={(item) => item.pos.toString()}  // chave única por posição
          renderItem={renderItemClassificacao}          // como desenhar cada linha
        />
      )}

      {/* Aba MARCADORES → FlatList com os melhores marcadores */}
      {aba === "MARC" && (
        <FlatList
          data={marcadores}
          keyExtractor={(_, index) => `m-${index}`}     // key baseada no índice
          renderItem={renderItemMarcadores}
          ListEmptyComponent={
            <Text style={styles.msg}>Sem dados de marcadores.</Text>
          }
        />
      )}

      {/* Aba ASSISTÊNCIAS → FlatList com os melhores assistentes */}
      {aba === "ASSIST" && (
        <FlatList
          data={assistencias}
          keyExtractor={(_, index) => `a-${index}`}     // key baseada no índice
          renderItem={renderItemAssistencias}
          ListEmptyComponent={
            <Text style={styles.msg}>Sem dados de assistências.</Text>
          }
          //O keyExtractor serve para dar uma chave única a cada item da lista, usando o índice do array (index) 
          // para que o React saiba distinguir e renderizar corretamente cada elemento.
        />
      )}
    </View>
  );
}
