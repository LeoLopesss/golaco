// screens/EstilosScreens/EstilosEquipas.js
// Estilos separados para o ecrã de equipas.

import { StyleSheet } from "react-native";

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  listPad: {
    padding: 16, // espaço interno para a lista não colar às margens
  },
  row: {
    paddingVertical: 12,
    paddingHorizontal: 8,
    backgroundColor: "#fafafa",
    borderRadius: 8,
  },
  team: {
    fontSize: 16,
    fontWeight: "700",
    color: "#000",
  },
  country: {
    fontSize: 12,
    color: "#666",
    marginTop: 4,
  },
  sep: {
    height: 10, // espaço entre cartões
  },
});
