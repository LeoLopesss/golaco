// screens/estilosScreens/estilosJogos.js
// Estilos do ecrã de Jogos

import { StyleSheet } from "react-native";
import { COLORS, SPACING, RADIUS } from "../../Base";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    padding: SPACING.md,
  },

  titulo: {
    fontSize: 24,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: SPACING.md,
    color: COLORS.text,
  },

  listaConteudo: {
    paddingBottom: SPACING.lg,
  },

  // Header com o nome da Liga (Liga Portugal, Premier League, ...)
  ligaHeader: {
    marginTop: SPACING.md,
    marginBottom: SPACING.xs,
    fontSize: 16,
    fontWeight: "700",
    color: COLORS.text,
  },

  // Cartão de jogo
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    paddingVertical: SPACING.sm,
    paddingHorizontal: SPACING.md,
    marginBottom: SPACING.sm,
    // sombra suave (se tiveres alguma constante de SHADOW podes usar)
    elevation: 2,
  },

  estadio: {
    fontSize: 13,
    color: COLORS.textMuted,
    marginBottom: 4,
  },

  linhaEquipas: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  equipaCasa: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    color: COLORS.text,
  },

  resultado: {
    fontSize: 18,
    fontWeight: "800",
    textAlign: "center",
    width: 70,
    color: COLORS.text,
  },

  equipaFora: {
    flex: 1,
    fontSize: 18,
    fontWeight: "700",
    textAlign: "right",
    color: COLORS.text,
  },

  semJogos: {
    marginTop: SPACING.lg,
    textAlign: "center",
    color: COLORS.textMuted,
    fontSize: 14,
  },
});
