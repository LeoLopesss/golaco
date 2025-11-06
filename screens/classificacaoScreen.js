// screens/ClassificacaoScreen.js
// Mostra Classificação / Marcadores / Assistências para a liga escolhida

import React, { useState } from "react";
import { View, Text, FlatList, TouchableOpacity, Image } from "react-native";

import styles from "./estilosScreens/estilosClassificacao";
import ligas from "../data/classificacoes.json";

// 🔹 Logos locais — ajusta os requires aos ficheiros que já tens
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

const getLogo = (nomeEquipa) => LOGOS[nomeEquipa] || null;

// Cor de fundo pela posição
const getBackgroundColor = (pos) => {
  if (pos === 1) return "#2ecc71"; // campeão
  if (pos === 2) return "#3498db"; // playoff Champions
  if (pos === 3) return "#f39c12"; // Liga Europa
  if (pos === 4) return "#9b59b6"; // Conference
  if (pos === 16) return "#c0392b"; // playoff descida
  if (pos >= 17) return "#e74c3c"; // descida
  return "#ffffff"; // meio da tabela
};

export default function ClassificacaoScreen({ route }) {
  // id da liga recebido a partir do CampeonatosScreen
  const ligaId = route?.params?.id;

  // Procurar a liga no JSON (se não encontrar, usa a primeira como fallback)
  const ligaObj =
    ligas.find((l) => l.id === ligaId) ||
    ligas[0]; // fallback para não rebentar a app

  const { liga, epoca, classificacao, marcadores = [], assistencias = [] } =
    ligaObj;

  // Aba selecionada: "CLASS" | "MARC" | "ASSIST"
  const [aba, setAba] = useState("CLASS");

  // ---------- RENDER: CLASSIFICAÇÃO ----------
  const renderItemClassificacao = ({ item }) => {
    const logo = getLogo(item.equipa);

    return (
      <View
        style={[
          styles.dataRow,
          { backgroundColor: getBackgroundColor(item.pos) },
        ]}
      >
        <Text style={[styles.cell, styles.colPos]}>{item.pos}</Text>

        {logo && (
          <Image source={logo} style={styles.logo} resizeMode="contain" />
        )}

        <Text style={[styles.cell, styles.colTeam]}>{item.equipa}</Text>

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

  // ---------- RENDER: MARCADORES ----------
  const renderItemMarcadores = ({ item, index }) => (
    <View style={styles.rowSimple}>
      <Text style={[styles.cell, styles.colPos]}>{index + 1}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.playerName}>{item.jogador}</Text>
        <Text style={styles.playerClub}>{item.equipa}</Text>
      </View>
      <Text style={[styles.cell, styles.colNumPts]}>{item.golos}</Text>
    </View>
  );

  // ---------- RENDER: ASSISTÊNCIAS ----------
  const renderItemAssistencias = ({ item, index }) => (
    <View style={styles.rowSimple}>
      <Text style={[styles.cell, styles.colPos]}>{index + 1}</Text>
      <View style={{ flex: 1 }}>
        <Text style={styles.playerName}>{item.jogador}</Text>
        <Text style={styles.playerClub}>{item.equipa}</Text>
      </View>
      <Text style={[styles.cell, styles.colNumPts]}>{item.assistencias}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      {/* Título da liga baseado no JSON */}
      <Text style={styles.titulo}>
        Classificação - {liga} {"\n"}
        {epoca}
      </Text>

      {/* Tabs: Classificação / Marcadores / Assistências */}
      <View style={styles.tabsContainer}>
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

        <TouchableOpacity
          style={[styles.tabButton, aba === "MARC" && styles.tabButtonAtivo]}
          onPress={() => setAba("MARC")}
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
              aba === "ASSIST" && styles.tabTextAtivo,
            ]}
          >
            Assistências
          </Text>
        </TouchableOpacity>
      </View>

      {/* Cabeçalho só na aba Classificação */}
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

      {/* Conteúdo da aba selecionada */}
      {aba === "CLASS" && (
        <FlatList
          data={classificacao}
          keyExtractor={(item) => item.pos.toString()}
          renderItem={renderItemClassificacao}
        />
      )}

      {aba === "MARC" && (
        <FlatList
          data={marcadores}
          keyExtractor={(_, index) => `m-${index}`}
          renderItem={renderItemMarcadores}
          ListEmptyComponent={
            <Text style={styles.msg}>Sem dados de marcadores.</Text>
          }
        />
      )}

      {aba === "ASSIST" && (
        <FlatList
          data={assistencias}
          keyExtractor={(_, index) => `a-${index}`}
          renderItem={renderItemAssistencias}
          ListEmptyComponent={
            <Text style={styles.msg}>Sem dados de assistências.</Text>
          }
        />
      )}
    </View>
  );
}
