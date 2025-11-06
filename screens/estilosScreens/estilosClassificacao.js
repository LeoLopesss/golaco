// screens/estilosScreens/estilosClassificacao.js
import { StyleSheet } from "react-native";
import { COLORS, SPACING, RADIUS } from "../../Base";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    padding: SPACING.md,
  },

  // ---------- TÍTULO ----------
  titulo: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: COLORS.text,
    marginBottom: SPACING.md,
  },

  // ---------- TABS (Classificação / Marcadores / Assistências) ----------
  tabsContainer: {
    flexDirection: "row",
    backgroundColor: COLORS.subtle,
    borderRadius: 999,
    padding: 4,
    marginBottom: SPACING.md,
  },
  tabButton: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 8,
    borderRadius: 999,
  },
  tabButtonAtivo: {
    backgroundColor: COLORS.card,
  },
  tabText: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textMuted,
  },
  tabTextAtivo: {
    color: COLORS.text,
  },

  // ---------- CABEÇALHO DA TABELA ----------
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: COLORS.subtle,
    paddingVertical: 6, // <-- ⬇️ Reduzido
    paddingHorizontal: 10,
    borderRadius: RADIUS.md,
    marginBottom: 6,
  },

  // ---------- LINHAS DA CLASSIFICAÇÃO ----------
  dataRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10, 
    paddingHorizontal: 10,
    borderRadius: RADIUS.md,
    marginBottom: 4,
  },

  // célula base
  cell: {
    fontSize: 13,
    color: COLORS.text,
  },

  // coluna da posição
  colPos: {
    width: 26,
    textAlign: "center",
    fontWeight: "700",
  },

  // --- 🌟 MUDANÇAS AQUI 🌟 ---
  // Este é o "espaço" reservado para o logo (existe sempre)
  logoContainer: {
    width: 26,
    height: 26,
    marginHorizontal: 6,
    // Centra a imagem (caso ela seja mais pequena)
    justifyContent: 'center',
    alignItems: 'center',
  },
  // Esta é a imagem (só aparece se existir)
  logo: {
    width: "100%",  // Ocupa o container
    height: "100%", // Ocupa o container
  },
  // --- 🌟 FIM DAS MUDANÇAS 🌟 ---

  // nome da equipa
  colTeam: {
    fontWeight: "600",
  },

  // colunas numéricas (PJ, V, E, D, GM:GS)
  colNum: {
    width: 40,
    textAlign: "center",
  },

  // coluna dos pontos
  colNumPts: {
    width: 44,
    textAlign: "center",
    fontWeight: "800",
  },

  // ---------- LISTAS SIMPLES (Marcadores / Assistências) ----------
  rowSimple: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 10,
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    marginBottom: 4,
  },
  playerName: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text,
  },
  playerClub: {
    fontSize: 12,
    color: COLORS.textMuted,
  },

  // ---------- MENSAGENS ----------
  msg: {
    marginTop: 12,
    textAlign: "center",
    color: COLORS.textMuted,
    fontSize: 13,
  },
});