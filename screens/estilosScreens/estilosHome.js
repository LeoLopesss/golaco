// screens/estilosScreens/EstilosHome.js
// Estilos usados no ecrã HomeScreen.

import { StyleSheet } from "react-native";
import { COLORS, SPACING, RADIUS } from "../../Base";

export default StyleSheet.create({
  // Container principal
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
    padding: SPACING.md,
  },

  // Bloco de boas-vindas (texto inicial)
  hero: {
    alignItems: "center",
    marginBottom: SPACING.lg,
  },
  heroTitulo: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginBottom: SPACING.xs,
    color: COLORS.text,
  },
  heroSubtitulo: {
    fontSize: 14,
    textAlign: "center",
    color: COLORS.textMuted,
    marginHorizontal: SPACING.md,
    lineHeight: 20,
  },

  // Título da secção de notícias
  sectionTitulo: {
    fontSize: 18,
    fontWeight: "700",
    marginBottom: SPACING.sm,
    color: COLORS.text,
  },

  // Padding extra no fim da lista
  listaConteudo: {
    paddingBottom: SPACING.lg,
  },

  // Cartão de cada notícia
  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    marginBottom: SPACING.md,
    overflow: "hidden", // imagem respeitar bordas
    elevation: 3, // sombra Android
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
  },

  cardImagem: {
    width: "100%",
    height: 180,
  },

  cardConteudo: {
    padding: SPACING.sm,
  },

  cardTitulo: {
    fontSize: 16,
    fontWeight: "700",
    marginBottom: 4,
    color: COLORS.text,
  },

  cardDescricao: {
    fontSize: 14,
    color: COLORS.textMuted,
    marginBottom: 6,
  },

  cardData: {
    fontSize: 12,
    color: COLORS.textMuted,
    textAlign: "right",
  },

  semNoticias: {
    fontSize: 14,
    color: COLORS.textMuted,
    textAlign: "center",
    marginTop: SPACING.md,
  },
});
