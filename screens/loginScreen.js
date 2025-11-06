// screens/LoginScreen.js
// Ecrã de Login — responsivo ao teclado (KeyboardAvoidingView + ScrollView)

import React, { useRef, useState } from "react";
import {
  View,
  Text,
  Button,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,               // ⚠️ IMPORTA Platform AQUI
  ScrollView,
  TouchableWithoutFeedback,
  Keyboard,
} from "react-native";

// Estilos
import styles from "./estilosScreens/estiloslogin";

// Utilizadores de teste (JSON local)
import USERS from "../data/users.json";

export default function LoginScreen({ onLogin }) {
  // Estados dos inputs
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  // Ref para focar a password quando carregas "next" no teclado do username
  const passwordRef = useRef(null);

  // Validação simples com JSON local
  const handleLogin = () => {
    const u = username.trim(); 
    const p = password;

    if (!u || !p) {
      Alert.alert("Atenção", "Preenche username e password.");
      return;
    }

    const isValid = USERS.some(
      (user) => user.username === u && user.password === p
    );

    if (isValid) {
      Alert.alert("Sucesso", "Login efetuado com sucesso!");
      onLogin(); // chama a função recebida do App.js
    } else {
      Alert.alert("Erro", "Credenciais inválidas. Tenta novamente.");
    }
  };

  return (
    // Empurra o conteúdo quando o teclado abre
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "padding" : "height"} // ⚠️ USO DO Platform
      keyboardVerticalOffset={0}
    >
      {/* Tocar fora fecha o teclado */}
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        {/* Scroll permite caber em ecrãs pequenos e com teclado aberto */}
        <ScrollView
          contentContainerStyle={styles.container}
          keyboardShouldPersistTaps="handled"
        >
          <Text style={styles.titulo}>GOLAÇO</Text>

          {/* Username */}
          <Text style={styles.label}>Username</Text>
          <TextInput
            value={username}
            onChangeText={setUsername}
            placeholder="Escreve o teu username"
            autoCapitalize="none"
            autoCorrect={false}
            style={styles.input}
            returnKeyType="next"
            onSubmitEditing={() => passwordRef.current?.focus()}
            blurOnSubmit={false}
          />

          {/* Password */}
          <Text style={styles.label}>Password</Text>
          <TextInput
            ref={passwordRef}
            value={password}
            onChangeText={setPassword}
            placeholder="Escreve a tua password"
            secureTextEntry
            style={styles.input}
            returnKeyType="go"
            onSubmitEditing={handleLogin}
          />

          {/* Botão Entrar */}
          <View style={styles.btnWrap}>
            <Button title="Entrar" onPress={handleLogin} />
          </View>
        </ScrollView>
      </TouchableWithoutFeedback>
    </KeyboardAvoidingView>
  );
}
