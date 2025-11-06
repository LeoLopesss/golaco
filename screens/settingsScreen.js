// screens/SettingsScreen.js
import React from "react";
import { View, Text, Button } from "react-native";
import styles from "./estilosScreens/estilosSettings";
import { COLORS } from "../Base";

export default function SettingsScreen({ onLogout }) {
  const handleLogout = () => {
    onLogout(); // volta ao login
  };

  return (
    <View style={styles.container}>
      <Text
        style={{
          fontSize: 20,
          fontWeight: "700",
          textAlign: "center",
          marginBottom: 10,
          color: COLORS.text,
        }}
      >
        Definições
      </Text>
      <Button
        title="Terminar sessão"
        color={COLORS.primary}
        onPress={handleLogout}
      />
    </View>
  );
}
