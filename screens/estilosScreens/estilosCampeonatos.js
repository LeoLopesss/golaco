// screens/EstilosScreens/EstilosCampeonatos.js
import { StyleSheet } from "react-native";
import { COLORS, SPACING, RADIUS, SHADOW } from "../../Base";

export default StyleSheet.create({
  container: { flex: 1, backgroundColor: COLORS.bg },
  titulo: {
    fontSize: 20,
    fontWeight: "700",
    textAlign: "center",
    marginTop: SPACING.md,
    marginBottom: 4,
    color: COLORS.text,
  },
  listPad: { padding: SPACING.md },
  sep: { height: SPACING.sm },

  card: {
    backgroundColor: COLORS.card,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.border,
    padding: SPACING.md,
    ...SHADOW.card,
  },
  pais: { fontSize: 12, color: COLORS.textMuted, marginBottom: 4 },
  nome: { fontSize: 18, fontWeight: "700", color: COLORS.text },
  temp: { marginTop: 6, fontSize: 12, color: COLORS.textMuted },
});
