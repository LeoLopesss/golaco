// App.js
// Golasso — Tabs no TOPO + Ícones (Ionicons) + SafeArea apenas nas Tabs
// -> As subpáginas do Stack (InfoJogo, Classificacao) ficam sem espaço extra no topo.

import React, { useState } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";
import { SafeAreaView } from "react-native-safe-area-context"; // SafeArea apenas nas Tabs
import { Ionicons } from "@expo/vector-icons"; // Ícones incluídos no Expo

// Screens (todas dentro da pasta ./screens)
import LoginScreen from "./screens/loginScreen";
import HomeScreen from "./screens/homeScreen";
import JogosScreen from "./screens/jogosScreen";
import InfoJogoScreen from "./screens/infojogoScreen";
import CampeonatosScreen from "./screens/campeonatosScreen";
import ClassificacaoScreen from "./screens/classificacaoScreen";
import SettingsScreen from "./screens/settingsScreen";
import NoticiasScreen from "./screens/noticiasScreen";

// Criação dos navegadores
const Stack = createNativeStackNavigator();
const TopTabs = createMaterialTopTabNavigator();

export default function App() {
  // Estado simples que controla se o utilizador está logado
  const [isLogged, setIsLogged] = useState(false);

  // Wrapper que injeta a função de logout na tab "Definições"
  const SettingsTab = (props) => (
    <SettingsScreen {...props} onLogout={() => setIsLogged(false)} />
  );

  // --- Tabs principais (no TOPO) ---
  function MainTabs() {
    return (
      <TopTabs.Navigator
        initialRouteName="Home"
        screenOptions={{
          // Estilo visual das tabs
          tabBarShowLabel: true, // mostrar o texto abaixo do ícone
          tabBarShowIcon: true, // mostrar os ícones
          tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
          tabBarActiveTintColor: "#0057b7", // cor ativa (azul)
          tabBarInactiveTintColor: "#666", // cor inativa (cinzento)
          tabBarIndicatorStyle: { backgroundColor: "#0057b7", height: 3 },
          tabBarStyle: { backgroundColor: "#fff", height: 64 },
        }}
      >
        {/* Home */}
        <TopTabs.Screen
          name="Home"
          component={HomeScreen}
          options={{
            tabBarIcon: ({ color }) => (
              <Ionicons name="home" size={20} color={color} />
            ),
          }}
        />

        {/* Jogos */}
        <TopTabs.Screen
          name="Jogos"
          component={JogosScreen}
          options={{
            tabBarIcon: ({ color }) => (
              <Ionicons name="football" size={20} color={color} />
            ),
          }}
        />

        {/* Campeonatos */}
        <TopTabs.Screen
          name="Ligas"
          component={CampeonatosScreen}
          options={{
            tabBarIcon: ({ color }) => (
              <Ionicons name="trophy" size={20} color={color} />
            ),
          }}
        />

        {/* Definições (usa o wrapper para permitir logout) */}
        <TopTabs.Screen
          name="Definições"
          component={SettingsTab}
          options={{
            tabBarIcon: ({ color }) => (
              <Ionicons name="settings" size={20} color={color} />
            ),
          }}
        />
      </TopTabs.Navigator>
    );
  }

  // --- SafeArea apenas para as Tabs ---
  // O SafeArea evita que as tabs fiquem coladas à barra de estado (notch).
  // Só é aplicado aqui, porque as subpáginas já têm header do Stack.
  function MainTabsWithSafeArea() {
    return (
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <MainTabs />
      </SafeAreaView>
    );
  }

  // --- Estrutura principal da app ---
  return (
    <NavigationContainer>
      <Stack.Navigator
        // Define fundo branco em todos os ecrãs
        screenOptions={{ contentStyle: { backgroundColor: "#fff" } }}
      >
        {/* Antes do login -> mostra o ecrã de Login */}
        {!isLogged ? (
          <Stack.Screen name="Login" options={{ headerShown: false }}>
            {(props) => (
              <LoginScreen {...props} onLogin={() => setIsLogged(true)} />
            )}
          </Stack.Screen>
        ) : (
          // Depois do login -> Tabs + Subpáginas
          <>
            {/* Tabs no topo (sem header) */}
            <Stack.Screen
              name="Main"
              component={MainTabsWithSafeArea}
              options={{ headerShown: false }}
            />

            {/* Subpáginas (têm header automático do Stack) */}
            <Stack.Screen
              name="InfoJogo"
              component={InfoJogoScreen}
              options={{ title: "Detalhes do Jogo" }}
            />
            <Stack.Screen
              name="Classificacao"
              component={ClassificacaoScreen}
              options={{ title: "Classificação" }}
            />
            <Stack.Screen
              name="Noticia"
              component={NoticiasScreen}
              options={{ title: "Notícia" }}
            />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}
