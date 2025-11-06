// screens/estilosScreens/EstilosNoticia.js
import { StyleSheet } from "react-native";
import { COLORS, SPACING } from "../../Base";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.bg,
  },

  imagem: {
    width: "100%",
    height: 220,
  },

  conteudo: {
    padding: SPACING.md,
  },

  titulo: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: SPACING.xs,
    color: COLORS.text,
  },

  data: {
    fontSize: 12,
    color: COLORS.textMuted,
    marginBottom: SPACING.md,
  },

  texto: {
    fontSize: 15,
    lineHeight: 22,
    color: COLORS.text,
    textAlign: "justify",
  },
});
