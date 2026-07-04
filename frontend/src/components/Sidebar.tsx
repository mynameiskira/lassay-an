import type { Conversation, Screen } from "../types";

interface Props {
  screen: Screen;
  isMobile: boolean;
  open: boolean;
  conversations: Conversation[];
  activeConv: number | null;
  onNewChat: () => void;
  onNavigate: (screen: Screen) => void;
  onOpenConversation: (conv: Conversation) => void;
  onClose: () => void;
}

const PILLARS: { name: string; desc: string; icon: string; screen: Screen }[] = [
  { name: "Recherche législative", desc: "Textes, rapports, données AN", icon: "§", screen: "recherche" },
  { name: "Récap de réunions", desc: "Transcriptions et décisions", icon: "✦", screen: "reunions" },
  { name: "IA ambiante", desc: "Accès dans les salles", icon: "◍", screen: "ambiante" },
];

export function Sidebar({
  screen,
  isMobile,
  open,
  conversations,
  activeConv,
  onNewChat,
  onNavigate,
  onOpenConversation,
  onClose,
}: Props) {
  return (
    <>
      {isMobile && open && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40"
          style={{ background: "rgba(4,8,18,.6)", backdropFilter: "blur(2px)" }}
        />
      )}
      <aside
        className="w-[288px] flex-none flex flex-col h-screen border-r border-[var(--border)] bg-[var(--bg-side)]"
        style={
          isMobile
            ? {
                position: "fixed",
                left: 0,
                top: 0,
                zIndex: 50,
                transform: open ? "translateX(0)" : "translateX(-100%)",
                transition: "transform .25s ease",
                boxShadow: open ? "12px 0 40px rgba(0,0,0,.5)" : "none",
              }
            : undefined
        }
      >
        <div className="flex items-center gap-3 px-[18px] pt-5 pb-4">
          <div className="logo-tile w-11 h-11 rounded-[10px] flex-none">
            <img src="/logo-an.svg" alt="Assemblée nationale" className="w-8 h-8 object-contain" />
          </div>
          <div className="flex flex-col gap-px">
            <span className="font-serif-plex text-[17px] font-semibold tracking-[.06em]">LASSAY</span>
            <span className="text-[10.5px] text-[var(--text-2)] tracking-[.04em]">Assemblée nationale</span>
          </div>
        </div>

        <div className="px-3.5 pt-1 pb-3.5">
          <button
            onClick={onNewChat}
            className="btn-primary flex items-center justify-center gap-2 w-full px-3 py-2.5 rounded-lg text-[13.5px]"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 1v12M1 7h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
            Nouvelle conversation
          </button>
        </div>

        <div className="px-3.5 pb-1.5">
          <div className="section-label px-1.5 py-1.5">Services</div>
          {PILLARS.map((p) => (
            <button
              key={p.screen}
              onClick={() => onNavigate(p.screen)}
              className="flex items-center gap-2.5 w-full px-1.5 py-2 rounded-lg cursor-pointer border-none transition-colors hover:bg-[var(--hover-bg)]"
              style={{ background: screen === p.screen ? "var(--pill-bg)" : "none" }}
            >
              <span className="w-7 h-7 rounded-[7px] flex items-center justify-center flex-none text-[var(--accent-soft)] border border-[var(--pill-border)]" style={{ background: "rgba(0,68,148,.35)" }}>
                {p.icon}
              </span>
              <span className="flex flex-col gap-px text-left">
                <span className="text-[13px] font-medium text-[var(--text)]">{p.name}</span>
                <span className="text-[11px] text-[var(--text-3)]">{p.desc}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="flex-1 overflow-y-auto px-3.5 py-2 min-h-0">
          <div className="section-label px-1.5 py-1.5">Conversations</div>
          <div className="flex flex-col gap-0.5">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => onOpenConversation(c)}
                className="flex items-center justify-between gap-2 w-full px-2.5 py-2 rounded-[7px] border-none cursor-pointer text-[12.5px] text-left transition-colors hover:bg-[var(--hover-bg)]"
                style={{
                  background: activeConv === c.id ? "var(--pill-bg)" : "none",
                  color: activeConv === c.id ? "var(--text)" : "var(--text-mid)",
                }}
              >
                <span className="overflow-hidden text-ellipsis whitespace-nowrap">{c.title}</span>
                <span className="text-[10.5px] text-[var(--text-3)] flex-none">{c.date}</span>
              </button>
            ))}
            {conversations.length === 0 && (
              <div className="px-2 py-2.5 text-[12px] text-[var(--text-3)] leading-normal">
                Aucune conversation — l'historique a été effacé.
              </div>
            )}
          </div>
        </div>

        <div className="px-3.5 pt-3 pb-4 border-t border-[var(--border)] flex flex-col gap-2.5">
          <div className="pill items-center gap-2 px-2.5 py-2 rounded-lg">
            <span className="w-[7px] h-[7px] rounded-full bg-[#4CAF7D] flex-none" />
            <span className="text-[11px] text-[var(--text-2)] leading-[1.35]">
              Modèle souverain auto-hébergé — aucune donnée ne quitte l'Assemblée
            </span>
          </div>
          <button
            onClick={() => onNavigate("profil")}
            className="flex items-center gap-2.5 px-2 py-1.5 w-full rounded-[9px] cursor-pointer border-none transition-colors hover:bg-[var(--hover-bg)]"
            style={{ background: screen === "profil" ? "var(--pill-bg)" : "none" }}
          >
            <span className="w-8 h-8 rounded-full bg-[var(--avatar-bg)] text-[var(--accent-soft)] flex items-center justify-center text-[12px] font-semibold flex-none">
              CM
            </span>
            <span className="flex flex-col gap-px text-left">
              <span className="text-[12.5px] font-medium text-[var(--text)]">Claire Moreau</span>
              <span className="text-[11px] text-[var(--text-3)]">Députée · 4ᵉ circ. Loire</span>
            </span>
            <span className="flex-1" />
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none" className="text-[var(--text-3)] flex-none">
              <path
                d="M6.5 1.5a2.2 2.2 0 1 1 0 4.4 2.2 2.2 0 0 1 0-4.4ZM2 11.5c.5-2.6 2.3-4 4.5-4s4 1.4 4.5 4"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </aside>
    </>
  );
}
