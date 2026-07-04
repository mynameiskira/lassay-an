import { useCallback, useEffect, useState } from "react";
import type { Conversation, Screen, Theme } from "./types";
import { INITIAL_CONVERSATIONS } from "./data/mock";
import { useChat } from "./hooks/useChat";
import { useSpeech } from "./hooks/useVoice";
import { useIsMobile } from "./hooks/useIsMobile";
import { LoginScreen } from "./components/LoginScreen";
import { Sidebar } from "./components/Sidebar";
import { Header } from "./components/Header";
import { WelcomeScreen } from "./components/WelcomeScreen";
import { ChatView } from "./components/ChatView";
import { Composer } from "./components/Composer";
import { RechercheView } from "./components/RechercheView";
import { ReunionsView } from "./components/ReunionsView";
import { AmbianteView } from "./components/AmbianteView";
import { ProfilView } from "./components/ProfilView";

const TITLES: Partial<Record<Screen, string>> = {
  welcome: "Accueil",
  recherche: "Recherche législative",
  reunions: "Récap de réunions",
  ambiante: "IA ambiante",
  profil: "Profil et paramètres",
};

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [theme, setTheme] = useState<Theme>("sombre");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [chatTitle, setChatTitle] = useState("Nouvelle conversation");
  const [activeConv, setActiveConv] = useState<number | null>(null);
  const [historyCleared, setHistoryCleared] = useState(false);
  const isMobile = useIsMobile();

  const { messages, typing, send, reset } = useChat();
  const { playingId, toggle: togglePlay } = useSpeech();

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  const conversations: Conversation[] = historyCleared ? [] : INITIAL_CONVERSATIONS;

  const ask = useCallback(
    (text: string) => {
      if (messages.length === 0) setChatTitle(text);
      setScreen("chat");
      setSidebarOpen(false);
      void send(text);
    },
    [messages.length, send],
  );

  const newChat = useCallback(() => {
    reset();
    setChatTitle("Nouvelle conversation");
    setActiveConv(null);
    setScreen("welcome");
    setSidebarOpen(false);
    window.speechSynthesis?.cancel();
  }, [reset]);

  const navigate = useCallback((target: Screen) => {
    setScreen(target);
    setSidebarOpen(false);
  }, []);

  const openConversation = useCallback(
    (conv: Conversation) => {
      setActiveConv(conv.id);
      setChatTitle(conv.title);
      setScreen("chat");
      setSidebarOpen(false);
      if (messages.length === 0) void send(conv.title);
    },
    [messages.length, send],
  );

  const logout = useCallback(() => {
    reset();
    setScreen("login");
    setChatTitle("Nouvelle conversation");
    setActiveConv(null);
    setSidebarOpen(false);
  }, [reset]);

  if (screen === "login") {
    return (
      <div className="flex h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]">
        <LoginScreen onLogin={() => setScreen("welcome")} />
      </div>
    );
  }

  const headerTitle = TITLES[screen] ?? chatTitle;
  const showComposer = screen === "welcome" || screen === "chat";

  return (
    <div className="flex h-screen overflow-hidden bg-[var(--bg)] text-[var(--text)]">
      <Sidebar
        screen={screen}
        isMobile={isMobile}
        open={sidebarOpen}
        conversations={conversations}
        activeConv={activeConv}
        onNewChat={newChat}
        onNavigate={navigate}
        onOpenConversation={openConversation}
        onClose={() => setSidebarOpen(false)}
      />
      <main className="flex-1 flex flex-col min-w-0 h-screen">
        <Header
          title={headerTitle}
          isMobile={isMobile}
          theme={theme}
          onOpenSidebar={() => setSidebarOpen(true)}
          onToggleTheme={() => setTheme((t) => (t === "clair" ? "sombre" : "clair"))}
        />
        {screen === "welcome" && <WelcomeScreen onAsk={ask} />}
        {screen === "chat" && (
          <ChatView messages={messages} typing={typing} playingId={playingId} onTogglePlay={togglePlay} />
        )}
        {screen === "recherche" && <RechercheView onAsk={ask} />}
        {screen === "reunions" && <ReunionsView isMobile={isMobile} onAsk={ask} />}
        {screen === "ambiante" && <AmbianteView onGoReunions={() => navigate("reunions")} />}
        {screen === "profil" && (
          <ProfilView
            theme={theme}
            onSetTheme={setTheme}
            onClearHistory={() => {
              setHistoryCleared(true);
              setActiveConv(null);
            }}
            historyCleared={historyCleared}
            onLogout={logout}
          />
        )}
        {showComposer && <Composer onSend={ask} />}
      </main>
    </div>
  );
}
