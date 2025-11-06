// screens/infojogoScreen.js
// Detalhes de um jogo (ao estilo Flashscore):

import React from "react";
import { View, Text, ScrollView } from "react-native";

import styles from "./estilosScreens/estilosinfoJogos";

// JSON com detalhes extra de alguns jogos
import jogosDetalhes from "../data/jogosDetalhes.json";

export default function InfoJogoScreen({ route }) {
  // O jogo vem do navigate("InfoJogo", { jogo: item })
  const { jogo } = route.params || {};

  if (!jogo) {
    return (
      <View style={styles.container}>
        <Text style={styles.msgErro}>Dados do jogo em falta.</Text>
      </View>
    );
  }

  // Procurar detalhes no JSON pelo id do jogo
  const detalhes = jogosDetalhes.find((j) => j.jogoId === jogo.id);

  const d = detalhes || {};
  const partes = d.partes || [];
  const stats = d.stats || {};
  const info = d.infoJogo || {};

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      {/* TOPO: Liga + data/hora */}
      <Text style={styles.ligaLinha}>
        {jogo.liga || "Jogo"} • {d.dataHoraTexto || jogo.data}
      </Text>

      {/* Cabeçalho principal: equipas + resultado */}
      <View style={styles.headerScore}>
        <View style={styles.teamCol}>
          <Text style={styles.teamNome}>{jogo.equipaCasa}</Text>
        </View>

        <View style={styles.scoreCol}>
          <Text style={styles.scoreText}>
            {jogo.golosCasa} - {jogo.golosFora}
          </Text>
          <Text style={styles.estadoText}>{d.estado || "TERMINADO"}</Text>
        </View>

        <View style={styles.teamCol}>
          <Text style={[styles.teamNome, styles.teamDireita]}>
            {jogo.equipaFora}
          </Text>
        </View>
      </View>

      {/* ====================== PARTES / EVENTOS ====================== */}
      {partes.length > 0 && (
        <View style={styles.caixa}>
          {partes.map((parte, idx) => (
            <View key={idx} style={styles.parteBloco}>
              <View style={styles.parteHeader}>
                <Text style={styles.parteTitulo}>{parte.nome}</Text>
                <Text style={styles.parteResultado}>
                  {parte.resultadoParcial}
                </Text>
              </View>

              {parte.eventos.map((linha, i) => (
                <Text key={i} style={styles.parteEvento}>
                  {linha}
                </Text>
              ))}
            </View>
          ))}
        </View>
      )}

      {/* ====================== ESTATÍSTICAS ====================== */}
      {stats && (
        <View style={styles.caixa}>
          <Text style={styles.caixaTitulo}>Estatísticas</Text>

          {/* xG */}
          <View style={styles.statLinha}>
            <Text style={styles.statValor}>{stats.xgCasa ?? "-"}</Text>
            <View style={styles.statBarWrapper}>
              <View
                style={[
                  styles.statBarCasa,
                  { flex: (stats.xgCasa || 0.01) },
                ]}
              />
              <View
                style={[
                  styles.statBarFora,
                  { flex: (stats.xgFora || 0.01) },
                ]}
              />
            </View>
            <Text style={styles.statValor}>{stats.xgFora ?? "-"}</Text>
          </View>
          <Text style={styles.statLabel}>Golos Esperados (xG)</Text>

          {/* Posse de bola */}
          <View style={styles.statLinha}>
            <Text style={styles.statValor}>{stats.posseCasa ?? "-"}</Text>
            <View style={styles.statBarWrapper}>
              <View
                style={[
                  styles.statBarCasa,
                  { flex: (stats.posseCasa || 0.01) },
                ]}
              />
              <View
                style={[
                  styles.statBarFora,
                  { flex: (stats.posseFora || 0.01) },
                ]}
              />
            </View>
            <Text style={styles.statValor}>{stats.posseFora ?? "-"}</Text>
          </View>
          <Text style={styles.statLabel}>Posse de bola (%)</Text>

          {/* Remates */}
          <View style={styles.statLinha}>
            <Text style={styles.statValor}>{stats.rematesCasa ?? "-"}</Text>
            <View style={styles.statBarWrapper}>
              <View
                style={[
                  styles.statBarCasa,
                  { flex: (stats.rematesCasa || 0.01) },
                ]}
              />
              <View
                style={[
                  styles.statBarFora,
                  { flex: (stats.rematesFora || 0.01) },
                ]}
              />
            </View>
            <Text style={styles.statValor}>{stats.rematesFora ?? "-"}</Text>
          </View>
          <Text style={styles.statLabel}>Total de remates</Text>
        </View>
      )}

      {/* ====================== INFORMAÇÃO DO JOGO ====================== */}
      {info && (
        <View style={styles.caixa}>
          <Text style={styles.caixaTitulo}>Informação do jogo</Text>

          {info.canalTv && (
            <Text style={styles.infoLinha}>
              <Text style={styles.infoLabel}>CANAL TV: </Text>
              {info.canalTv}
            </Text>
          )}

          {info.arbitro && (
            <Text style={styles.infoLinha}>
              <Text style={styles.infoLabel}>ÁRBITRO: </Text>
              {info.arbitro}
            </Text>
          )}

          {info.local && (
            <Text style={styles.infoLinha}>
              <Text style={styles.infoLabel}>LOCAL: </Text>
              {info.local}
            </Text>
          )}

          {info.capacidade && (
            <Text style={styles.infoLinha}>
              <Text style={styles.infoLabel}>CAPACIDADE: </Text>
              {info.capacidade}
            </Text>
          )}

          {info.espectadores && (
            <Text style={styles.infoLinha}>
              <Text style={styles.infoLabel}>ESPECTADORES: </Text>
              {info.espectadores}
            </Text>
          )}
        </View>
      )}
    </ScrollView>
  );
}
