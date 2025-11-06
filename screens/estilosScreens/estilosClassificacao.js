// screens/EstilosScreens/estilosClassificacao.js
import { StyleSheet } from "react-native";
import { COLORS, SPACING } from "../../Base";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    padding: SPACING.md
  },

  titulo: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: SPACING.md,
    color: COLORS.text,
    textAlign: "center"
  },

  // ---------- TABS NO TOPO ----------

  tabsContainer: {
    flexDirection: "row",
    backgroundColor: COLORS.subtle,
    borderRadius: 999,
    padding: 4,
    marginBottom: SPACING.sm
  },

  tabButton: {
    flex: 1,
    paddingVertical: 6,
    borderRadius: 999,
    alignItems: "center",
    justifyContent: "center"
  },

  tabButtonAtiva: {
    backgroundColor: "#0057b7"
  },

  tabTexto: {
    fontSize: 13,
    fontWeight: "500",
    color: COLORS.text
  },

  tabTextoAtivo: {
    color: "#ffffff",
    fontWeight: "700"
  },

  // ---------- HEADER & LINHAS ----------

  headerRow: {
    flexDirection: "row",
    backgroundColor: COLORS.subtle,
    paddingVertical: 8,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 6,
    alignItems: "center"
  },

  dataRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 6
  },

  // linhas simples (marcadores / assistências)
  dataRowSimple: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 8,
    marginBottom: 6,
    backgroundColor: COLORS.card
  },

  cell: {
    fontSize: 13,
    color: COLORS.text
  },

  colPos: {
    width: 26,
    textAlign: "center",
    fontWeight: "700"
  },

  colTeam: {
    flex: 1,
    marginLeft: 4,
    fontWeight: "600"
  },

  colNum: {
    width: 40,
    textAlign: "center"
  },

  colNumPts: {
    width: 46,
    textAlign: "center",
    fontWeight: "800"
  },

  logoClube: {
    width: 28,
    height: 28,
    marginHorizontal: 4
  },

  // ---------- TEXTO JOGADORES (marcadores / assistências) ----------

  playerInfo: {
    flex: 1,
    marginLeft: 4
  },

  playerName: {
    fontSize: 14,
    fontWeight: "600",
    color: COLORS.text
  },

  playerTeam: {
    fontSize: 12,
    color: COLORS.textMuted
  }
});
