// screens/EstilosScreens/EstilosSettings.js
import { StyleSheet } from "react-native";
import { COLORS, SPACING } from "../../Base";

export default StyleSheet.create({
  container: {
    flex: 1,
    padding: SPACING.md,
    backgroundColor: COLORS.bg,
    justifyContent: "center",
  },
  titulo: {
    fontSize: 20,
    fontWeight: "700",
    marginBottom: SPACING.md,
    textAlign: "center",
    color: COLORS.text,
  },
});
