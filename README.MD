# GolAço - Aplicação de Futebol em React Native

A **GolAço** é uma aplicação móvel desenvolvida em **React Native** que apresenta resultados de jogos, classificações das principais ligas europeias, notícias desportivas e estatísticas como marcadores e assistências.  
O objetivo é proporcionar uma experiência moderna e rápida de acompanhamento do futebol mundial.

---

## Funcionalidades Principais

-**Jogos Recentes e Futuros**  
  Exibe os jogos mais recentes de várias ligas (Portugal, Inglaterra, Itália e Espanha), com resultados e detalhes completos do jogo (golos, cartões, posse de bola, etc.).

-**Classificações Atualizadas**  
  Mostra a tabela da **Liga Portugal**, **Premier League**, **Serie A** e **La Liga**, com cores por posição:
  - 🟩 Campeão / Champions
  - 🟦 Playoff Champions
  - 🟧 Europa League
  - 🟪 Conference League
  - 🟥 Despromoção

-**Marcadores e Assistências**  
  Abas dinâmicas com os melhores **goleadores** e **assistentes** de cada liga.

-**Notícias de Futebol**  
  Secção de notícias diárias com imagem, data e conteúdo completo sobre as equipas e competições.

-**Interface Intuitiva e Responsiva**  
  Layout limpo, baseado em cartões, ícones e navegação por tabs (Home, Jogos, Ligas, Definições).

---

Tecnologias Utilizadas

- **React Native (Expo CLI)**
- **JavaScript (ES6+)**
- **React Navigation** – Navegação entre ecrãs
- **FlatList** – Renderização otimizada de listas
- **JSON Local** – Fonte de dados simulada (ligas, equipas, jogos)
- **Styled Components / StyleSheet** – Estilização moderna
- **Assets Locais** – Logos das equipas em PNG / imagens noticias

---

 Bibliotecas

 **react-native** - Framework base para aplicações móveis nativas.
 **react** - Biblioteca principal de componentes. 
 **expo**-| Ambiente de desenvolvimento simplificado para React Native. 
 **@react-navigation/native** - Navegação entre ecrãs. 
 **@react-navigation/native-stack** - Sistema de navegação em stack (para InfoJogo, Notícia, etc.). 
 **@react-navigation/material-top-tabs** - Tabs superiores (Home, Jogos, Ligas, Definições). 
 **react-native-safe-area-context** - Gestão das margens seguras do ecrã (iOS/Android). 
 **react-native-screens** - Melhoria de performance nas transições. 
 **@expo/vector-icons (Ionicons)** - Ícones utilizados nas tabs e botões. 