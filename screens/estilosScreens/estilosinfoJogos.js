// screens/estilosScreens/estilosInfoJogo.js
import { StyleSheet } from "react-native";
import { COLORS, SPACING, RADIUS } from "../../Base";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  scroll: {
    padding: SPACING.md,
    paddingBottom: SPACING.lg,
  },

  msgErro: {
    marginTop: SPACING.lg,
    textAlign: "center",
    color: COLORS.textMuted,
  },

  ligaLinha: {
    textAlign: "center",
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: 4,
  },

  headerScore: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: SPACING.sm,
    marginBottom: SPACING.md,
  },
  teamCol: {
    flex: 1,
  },
  teamNome: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "left",
    color: COLORS.text,
  },
  teamDireita: {
    textAlign: "right",
  },
  scoreCol: {
    width: 120,
    alignItems: "center",
  },
  scoreText: {
    fontSize: 28,
    fontWeight: "800",
    color: COLORS.text,
  },
  estadoText: {
    fontSize: 12,
    marginTop: 2,
    color: COLORS.textMuted,
  },

  // Caixas genéricas
  caixa: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    padding: SPACING.md,
    marginBottom: SPACING.md,
    elevation: 2,
  },
  caixaTitulo: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
    color: COLORS.text,
  },

  // Partes / eventos
  parteBloco: {
    marginBottom: SPACING.sm,
  },
  parteHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 4,
  },
  parteTitulo: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.text,
  },
  parteResultado: {
    fontSize: 13,
    fontWeight: "600",
    color: COLORS.textMuted,
  },
  parteEvento: {
    fontSize: 12,
    color: COLORS.text,
    marginBottom: 2,
  },

  // Estatísticas
  statLinha: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 8,
  },
  statValor: {
    width: 40,
    fontSize: 12,
    textAlign: "center",
    color: COLORS.text,
  },
  statBarWrapper: {
    flex: 1,
    flexDirection: "row",
    height: 10,
    borderRadius: 5,
    overflow: "hidden",
    backgroundColor: COLORS.subtle,
  },
  statBarCasa: {
    backgroundColor: "#e74c3c", // barra esquerda
  },
  statBarFora: {
    backgroundColor: "#3498db", // barra direita
  },
  statLabel: {
    fontSize: 11,
    textAlign: "center",
    marginTop: 2,
    color: COLORS.textMuted,
  },

  // Info do jogo
  infoLinha: {
    fontSize: 12,
    color: COLORS.text,
    marginTop: 2,
  },
  infoLabel: {
    fontWeight: "700",
  },
});
