// screens/estilosScreens/EstilosLogin1.js
import { StyleSheet } from "react-native";
// Se usas base.js, ajusta o caminho correto; se não tens, podes trocar por valores fixos
import { COLORS, SPACING, RADIUS } from "../../Base";

export default StyleSheet.create({
  // IMPORTANTE: flexGrow (não apenas flex:1) porque é usado no ScrollView.contentContainerStyle
  container: {
    flexGrow: 1,
    justifyContent: "center",
    padding: SPACING.md,
    backgroundColor: COLORS.bg,
  },
  titulo: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: SPACING.lg,
    color: COLORS.text,
  },
  label: {
    fontSize: 14,
    marginBottom: 6,
    color: COLORS.text,
  },
  input: {
    borderWidth: 1,
    borderColor: COLORS.border,
    borderRadius: RADIUS.sm,
    padding: 12,
    marginBottom: SPACING.sm,
    fontSize: 16,
    backgroundColor: COLORS.card,
  },
  btnWrap: {
    marginTop: SPACING.md,
  },
});
