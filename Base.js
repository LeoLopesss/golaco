// theme.js
// Constantes comuns de estilo para manter consistência na app

export const COLORS = {
  bg: "#ffffff",
  text: "#111111",
  textMuted: "#666666",
  border: "#eeeeee",
  card: "#fafafa",
  primary: "#0057b7",
  subtle: "#f6f8fa",
};

export const SPACING = {
  xs: 6,
  sm: 10,
  md: 16,
  lg: 20,
  xl: 28,
};

export const RADIUS = {
  sm: 8,
  md: 10,
  lg: 14,
};

export const SHADOW = {
  // sombra leve que funciona bem em Android/iOS
  card: {
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
};
