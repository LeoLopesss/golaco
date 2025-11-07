// screens/infojogoScreen.js
// Mostra os detalhes de um jogo (resultado, estatísticas, eventos e informação extra)

import React from "react";
import { View, Text, ScrollView } from "react-native";
import styles from "./estilosScreens/estilosinfoJogos";
import jogosDetalhes from "../data/jogosDetalhes.json"; // ficheiro com info detalhada de alguns jogos

export default function InfoJogoScreen({ route }) {
  // O parâmetro "route" vem do React Navigation
  // Quando no outro ecrã (JogosScreen) fazemos:
  // navigation.navigate("InfoJogo", { jogo: item })
  // esse objeto "jogo" chega aqui dentro de route.params
  const { jogo } = route.params || {};

  // Se por algum motivo o jogo não for recebido (erro de navegação)
  // mostramos uma mensagem simples de erro
  if (!jogo) {
    return (
      <View style={styles.container}>
        <Text style={styles.msgErro}>Dados do jogo em falta.</Text>
      </View>
    );
  }

  // Aqui procuramos no ficheiro jogosDetalhes.json o jogo que tenha o mesmo id
  // Exemplo: se jogo.id = 5, procuramos o objeto com "jogoId": 5
  const detalhes = jogosDetalhes.find((j) => j.jogoId === jogo.id);

  // Se o jogo não tiver detalhes no JSON, cria objetos vazios
  // para evitar erros e permitir que o ecrã carregue normalmente
  const d = detalhes || {};
  const partes = d.partes || [];   // partes do jogo (1ª parte, 2ª parte…)
  const stats = d.stats || {};     // estatísticas
  const info = d.infoJogo || {};   // informações extra (árbitro, local, etc.)

  // A partir daqui é só mostrar tudo no ecrã com base nesses dados
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll}>
      
      {/* Título do jogo: Liga + data */}
      <Text style={styles.ligaLinha}>
        {jogo.liga || "Jogo"} • {d.dataHoraTexto || jogo.data} {/* jogo vai buscar os dados do route.params este que vai buscar ao json*/}
      </Text>

      {/*  Cabeçalho com equipas e resultado */}
      <View style={styles.headerScore}>
        {/* Equipa da casa */}
        <View style={styles.teamCol}>
          <Text style={styles.teamNome}>{jogo.equipaCasa}</Text>
        </View>

        {/* Resultado + estado (ex: TERMINADO) */}
        <View style={styles.scoreCol}>
          <Text style={styles.scoreText}>
            {jogo.golosCasa} - {jogo.golosFora}
          </Text>
          <Text style={styles.estadoText}>{d.estado || "TERMINADO"}</Text>
        </View>

        {/* Equipa visitante */}
        <View style={styles.teamCol}>
          <Text style={[styles.teamNome, styles.teamDireita]}>
            {jogo.equipaFora}
          </Text>
        </View>
      </View>

      {/*  PARTES / EVENTOS (ex: 1ª parte, 2ª parte) */}
      {partes.length > 0 && (  //Isto é uma condição visual — o bloco só aparece se o array partes tiver dados
        <View style={styles.caixa}>
          {partes.map((parte, idx) => (//.map() percorre o array partes e cria um bloco por cada uma
            <View key={idx} style={styles.parteBloco}> {/*key={idx} serve para identificar cada item na lista (vai buscar os dados pelo id).*/}
              {/* Cabeçalho da parte */}
              <View style={styles.parteHeader}>
                <Text style={styles.parteTitulo}>{parte.nome}</Text>
                <Text style={styles.parteResultado}>
                  {parte.resultadoParcial}
                </Text>
              </View>

              {/* Lista de eventos dessa parte */}
              {parte.eventos.map((linha, i) => (//Percorre o array eventos e mostra cada linha do que aconteceu
                <Text key={i} style={styles.parteEvento}>
                  {linha}
                </Text>
              ))}
            </View>
          ))}
        </View>
      )}

      {/* ESTATÍSTICAS (xG, posse, remates...) */}
      {stats && ( //condcional visual — só aparece se houver stats
        <View style={styles.caixa}>
          <Text style={styles.caixaTitulo}>Estatísticas</Text>

          {/* Golos esperados (xG) */}
          <View style={styles.statLinha}>
            <Text style={styles.statValor}>{stats.xgCasa ?? "-"}</Text>
            <View style={styles.statBarWrapper}>
              <View style={[styles.statBarCasa, { flex: (stats.xgCasa || 0.01) }]} /> {/*barra dos golos esperados (casa)*/}
              <View style={[styles.statBarFora, { flex: (stats.xgFora || 0.01) }]} /> {/*O || 0.01 impede que o tamanho da barra seja zero (senão desaparecia).*/}
            </View>
            <Text style={styles.statValor}>{stats.xgFora ?? "-"}</Text> {/*O ?? "-" serve para mostrar um traço se o valor for undefined.*/}
          </View>
          <Text style={styles.statLabel}>Golos Esperados (xG)</Text> {/*isto é a etiqueta que aparece abaixo da barra*/}

          {/* Posse de bola */}
          <View style={styles.statLinha}>
            <Text style={styles.statValor}>{stats.posseCasa ?? "-"}</Text>
            <View style={styles.statBarWrapper}>
              <View style={[styles.statBarCasa, { flex: (stats.posseCasa || 0.01) }]} />
              <View style={[styles.statBarFora, { flex: (stats.posseFora || 0.01) }]} /> {/*O || 0.01 impede que o tamanho da barra seja zero (senão desaparecia).*/}
            </View>
            <Text style={styles.statValor}>{stats.posseFora ?? "-"}</Text>  {/*O ?? "-" serve para mostrar um traço se o valor for undefined.*/}
          </View>
          <Text style={styles.statLabel}>Posse de bola (%)</Text> {/*isto é a etiqueta que aparece abaixo da barra*/}

          {/* Remates */}
          <View style={styles.statLinha}>
            <Text style={styles.statValor}>{stats.rematesCasa ?? "-"}</Text>
            <View style={styles.statBarWrapper}>
              <View style={[styles.statBarCasa, { flex: (stats.rematesCasa || 0.01) }]} />
              <View style={[styles.statBarFora, { flex: (stats.rematesFora || 0.01) }]} />
            </View>
            <Text style={styles.statValor}>{stats.rematesFora ?? "-"}</Text>
          </View>
          <Text style={styles.statLabel}>Total de remates</Text>
        </View>
      )}

      {/* INFORMAÇÕES DO JOGO (árbitro, local, TV, etc.) */}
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
