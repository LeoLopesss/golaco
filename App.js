// App.js
// Golasso — Tabs no TOPO + Ícones (Ionicons) + SafeArea apenas nas Tabs
// -> As subpáginas do Stack (InfoJogo, Classificacao, Noticia) ficam sem espaço extra no topo
//    porque já têm o header próprio, gerido pelo Stack Navigator.

import React, { useState } from "react";

// Componentes principais de navegação do React Navigation
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createMaterialTopTabNavigator } from "@react-navigation/material-top-tabs";

// SafeAreaView: garante que o conteúdo não fica por baixo da barra de estado / notch
import { SafeAreaView } from "react-native-safe-area-context";

// Ionicons: conjunto de ícones fornecido pelo Expo (casinha, bola, roda dentada, etc.)
import { Ionicons } from "@expo/vector-icons";

// ------------------------------------------------------
// Importação das screens (ecrãs) da aplicação
// Cada um destes ficheiros representa um "ecrã" diferente
// ------------------------------------------------------
import LoginScreen from "./screens/loginScreen";
import HomeScreen from "./screens/homeScreen";
import JogosScreen from "./screens/jogosScreen";
import InfoJogoScreen from "./screens/infojogoScreen";
import CampeonatosScreen from "./screens/campeonatosScreen";
import ClassificacaoScreen from "./screens/classificacaoScreen";
import SettingsScreen from "./screens/settingsScreen";
import NoticiasScreen from "./screens/noticiasScreen";

// ------------------------------------------------------
// Criação dos navegadores
// Stack  -> navegação em "pilha" (push/pop),  páginas empilhadas
// TopTabs -> tabs no topo, tipo separadores (Home, Jogos, Ligas, Definições)
// ------------------------------------------------------
const Stack = createNativeStackNavigator();
const TopTabs = createMaterialTopTabNavigator();

// ------------------------------------------------------
// Componente principal da aplicação
// É o primeiro componente que é renderizado quando a app arranca.
// ------------------------------------------------------
export default function App() {
  // Estado simples que controla se o utilizador está ou não autenticado.
  // false -> mostra o ecrã de Login
  // true  -> mostra as tabs principais
  const [isLogged, setIsLogged] = useState(false);

  // ----------------------------------------------------
  // SettingsTab
  // ----------------------------------------------------
  // Este "wrapper" é um componente pequeno que serve para
  // injetar a função onLogout dentro do SettingsScreen.
  //
  // O App é quem sabe como fazer logout (setIsLogged(false)),
  // por isso é aqui que essa função é definida e passada ao filho.
  // ----------------------------------------------------
  const SettingsTab = (props) => (
    <SettingsScreen
      {...props}                 // repassa todas as props normais de navegação
      onLogout={() => setIsLogged(false)} // função a executar quando o utilizador faz logout
    />
  );

  // ----------------------------------------------------
  // MainTabs
  // ----------------------------------------------------
  // Este componente define as tabs principais que aparecem no TOPO
  // depois de o utilizador fazer login:
  //   - Home
  //   - Jogos
  //   - Ligas
  //   - Definições
  // ----------------------------------------------------
  function MainTabs() {
    return (
      <TopTabs.Navigator
        initialRouteName="Home" // primeira tab aberta por defeito
        screenOptions={{
          // Estilo visual das tabs
          tabBarShowLabel: true,           // mostra o texto (nome da tab)
          tabBarShowIcon: true,            // mostra o ícone
          tabBarLabelStyle: { fontSize: 11, fontWeight: "600" },
          tabBarActiveTintColor: "#0057b7",   // cor do ícone/texto quando a tab está ativa
          tabBarInactiveTintColor: "#666",    // cor quando está inativa
          tabBarIndicatorStyle: { backgroundColor: "#0057b7", height: 3 }, // barra por baixo da tab ativa
          tabBarStyle: { backgroundColor: "#fff", height: 64 },            // estilo da barra das tabs
        }}
      >
        {/*TAB: HOME  */}
        <TopTabs.Screen
          name="Home"            // nome da rota (usado pelo navigator)
          component={HomeScreen} // componente a renderizar nesta tab
          options={{
            // Ícone da tab Home
            tabBarIcon: ({ color }) => (
              <Ionicons name="home" size={20} color={color} />
            ),
          }}
        />

        {/*  TAB: JOGOS  */}
        <TopTabs.Screen
          name="Jogos"
          component={JogosScreen}
          options={{
            tabBarIcon: ({ color }) => (
              <Ionicons name="football" size={20} color={color} />
            ),
          }}
        />

        {/* TAB: LIGAS / CAMPEONATOS*/}
        <TopTabs.Screen
          name="Ligas"
          component={CampeonatosScreen}
          options={{
            tabBarIcon: ({ color }) => (
              <Ionicons name="trophy" size={20} color={color} />
            ),
          }}
        />

        {/* TAB: DEFINIÇÕES  */}
        {/* Usa o wrapper SettingsTab para conseguir fazer logout */}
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

  // ----------------------------------------------------
  // MainTabsWithSafeArea
  // ----------------------------------------------------
  // Este componente apenas embrulha as tabs num SafeAreaView,
  // para garantir que no topo (em telemóveis com notch/barra de estado alta)
  // o conteúdo não fica tapado.
  //
  // edges={["top"]} -> apenas aplica área segura no topo.
  // ----------------------------------------------------
  function MainTabsWithSafeArea() {
    return (
      <SafeAreaView style={{ flex: 1 }} edges={["top"]}>
        <MainTabs />
      </SafeAreaView>
    );
  }

  // ----------------------------------------------------
  // Estrutura principal da app (JSX)
  // ----------------------------------------------------
  // NavigationContainer -> componente que “envolve” toda a navegação.
  // Stack.Navigator     -> gere ecrãs em modo pilha (Login, Main, InfoJogo, etc.).
  // ----------------------------------------------------
  return (
    <NavigationContainer>
      <Stack.Navigator
        // Define uma cor de fundo branca para todos os ecrãs, por defeito.
        screenOptions={{ contentStyle: { backgroundColor: "#fff" } }}
      >
        {/*  SE NÃO ESTÁ LOGADO -> ECRÃ DE LOGIN  */}
        {!isLogged ? (
          <Stack.Screen
            name="Login"
            options={{ headerShown: false }} // esconde o header por cima do ecrã de login
          >
            {(props) => (
              // Renderização via função, para podermos passar props extra
              <LoginScreen
                {...props}                  // props normais de navegação
                onLogin={() => setIsLogged(true)} // função que o LoginScreen vai chamar quando o login estiver OK
              />
            )}
          </Stack.Screen>
        ) : (
          
          // SE JÁ ESTÁ LOGADO -> MOSTRA AS TABS + SUBPÁGINAS
          
          <>
            {/* Ecrã principal com as tabs no topo (Home, Jogos, Ligas, Definições) */}
            <Stack.Screen
              name="Main"
              component={MainTabsWithSafeArea}
              options={{ headerShown: false }} // esconde header por cima das tabs
            />

            {/* Ecrã de detalhes de um jogo (aberto a partir de JogosScreen) */}
            <Stack.Screen
              name="InfoJogo"
              component={InfoJogoScreen}
              options={{ title: "Detalhes do Jogo" }} // texto do header
            />

            {/* Ecrã de classificação de uma liga (aberto a partir de CampeonatosScreen) */}
            <Stack.Screen
              name="Classificacao"
              component={ClassificacaoScreen}
              options={{ title: "Classificação" }}
            />

            {/* Ecrã que mostra uma notícia completa (aberto a partir da Home) */}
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
