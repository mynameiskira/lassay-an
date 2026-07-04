import { useState } from "react";
import type { Theme } from "../types";

interface Props {
  theme: Theme;
  onSetTheme: (theme: Theme) => void;
  onClearHistory: () => void;
  historyCleared: boolean;
  onLogout: () => void;
}

const NOTIF_DEFS = [
  { key: "recap", label: "Compte rendu par courriel", desc: "Recevoir le récap de chaque réunion à laquelle vous participez" },
  { key: "seance", label: "Alerte début de séance", desc: "Notification à l'ouverture de la séance publique" },
  { key: "hebdo", label: "Synthèse hebdomadaire", desc: "Résumé des travaux de vos commissions chaque vendredi" },
] as const;

const PREF_DEFS = [
  { key: "langue", label: "Langue des réponses", desc: "Langue utilisée par l'assistant", options: ["Français", "Français (simplifié)", "Anglais"] },
  { key: "voix", label: "Voix de lecture", desc: "Synthèse vocale des réponses, générée localement", options: ["Voix neutre (locale)", "Voix féminine (locale)", "Voix masculine (locale)"] },
  { key: "retention", label: "Conservation de l'historique", desc: "Durée de conservation de vos conversations", options: ["Session uniquement", "30 jours", "90 jours", "1 an"] },
] as const;

export function ProfilView({ theme, onSetTheme, onClearHistory, historyCleared, onLogout }: Props) {
  const [notifs, setNotifs] = useState<Record<string, boolean>>({ recap: true, seance: false, hebdo: true });
  const [prefs, setPrefs] = useState<Record<string, string>>({
    langue: "Français",
    voix: "Voix neutre (locale)",
    retention: "90 jours",
  });

  const segBase =
    "px-4 py-1.5 rounded-lg border-none cursor-pointer text-[12px] font-medium transition-all";

  return (
    <div className="flex-1 overflow-y-auto min-h-0">
      <div className="max-w-[720px] mx-auto px-6 pt-8 pb-10 flex flex-col gap-[18px]">
        <div className="flex items-center gap-4 p-[22px] card rounded-[14px] flex-wrap">
          <span className="w-14 h-14 rounded-full bg-[var(--avatar-bg)] text-[var(--accent-soft)] flex items-center justify-center text-[19px] font-semibold flex-none">
            CM
          </span>
          <div className="flex flex-col gap-[3px] min-w-0">
            <span className="font-serif-plex text-[18px] font-semibold">Claire Moreau</span>
            <span className="text-[12.5px] text-[var(--text-2)]">
              Députée · 4ᵉ circonscription de la Loire · Commission des finances
            </span>
            <span className="text-[12px] text-[var(--text-3)]">claire.moreau@assemblee-nationale.fr</span>
          </div>
          <span className="flex-1" />
          <span className="pill px-[11px] py-1 text-[11px] whitespace-nowrap">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
              <path d="M1.5 5.2 3.8 7.5 8.5 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            Compte vérifié — annuaire AN
          </span>
        </div>

        <div className="flex flex-col gap-3 px-[22px] py-5 card rounded-[14px]">
          <div className="section-label">Apparence</div>
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex flex-col gap-0.5">
              <span className="text-[13.5px] font-medium">Thème de l'interface</span>
              <span className="text-[12px] text-[var(--text-3)]">Le mode sombre est recommandé en séance de nuit</span>
            </div>
            <div className="inline-flex p-[3px] bg-[var(--surface-2)] border border-[var(--border)] rounded-[10px] gap-0.5">
              <button
                onClick={() => onSetTheme("sombre")}
                className={segBase}
                style={theme !== "clair" ? { background: "var(--accent)", color: "#fff" } : { background: "none", color: "var(--text-2)" }}
              >
                Sombre
              </button>
              <button
                onClick={() => onSetTheme("clair")}
                className={segBase}
                style={theme === "clair" ? { background: "var(--accent)", color: "#fff" } : { background: "none", color: "var(--text-2)" }}
              >
                Clair
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1 px-[22px] py-5 card rounded-[14px]">
          <div className="section-label mb-2">Notifications</div>
          {NOTIF_DEFS.map((n) => {
            const on = notifs[n.key];
            return (
              <div key={n.key} className="flex items-center gap-3 py-[9px]">
                <div className="flex flex-col gap-0.5 flex-1">
                  <span className="text-[13.5px] font-medium">{n.label}</span>
                  <span className="text-[12px] text-[var(--text-3)]">{n.desc}</span>
                </div>
                <button
                  onClick={() => setNotifs((prev) => ({ ...prev, [n.key]: !prev[n.key] }))}
                  role="switch"
                  aria-checked={on}
                  aria-label={n.label}
                  className="w-[38px] h-[22px] rounded-full border-none cursor-pointer flex-none p-0.5 flex items-center transition-colors"
                  style={{
                    justifyContent: on ? "flex-end" : "flex-start",
                    background: on ? "var(--accent)" : "var(--surface-2)",
                    boxShadow: on ? "none" : "inset 0 0 0 1px var(--border-2)",
                  }}
                >
                  <span className="w-[18px] h-[18px] rounded-full bg-white" style={{ boxShadow: "0 1px 3px rgba(0,0,0,.35)" }} />
                </button>
              </div>
            );
          })}
        </div>

        <div className="flex flex-col gap-1 px-[22px] py-5 card rounded-[14px]">
          <div className="section-label mb-2">Assistant</div>
          {PREF_DEFS.map((p) => (
            <div key={p.key} className="flex items-center gap-3 py-[9px] flex-wrap">
              <div className="flex flex-col gap-0.5 flex-1 min-w-[200px]">
                <span className="text-[13.5px] font-medium">{p.label}</span>
                <span className="text-[12px] text-[var(--text-3)]">{p.desc}</span>
              </div>
              <select
                value={prefs[p.key]}
                onChange={(e) => setPrefs((prev) => ({ ...prev, [p.key]: e.target.value }))}
                className="bg-[var(--surface-2)] border border-[var(--border-2)] rounded-lg text-[var(--text)] text-[12.5px] px-2.5 py-[7px] outline-none cursor-pointer"
              >
                {p.options.map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-3 px-[22px] py-5 card rounded-[14px]">
          <div className="section-label">Confidentialité et session</div>
          <div className="flex items-start gap-2.5 px-3.5 py-3 rounded-[10px] bg-[var(--row-bg)]">
            <span className="w-[7px] h-[7px] rounded-full bg-[#4CAF7D] flex-none mt-[5px]" />
            <span className="text-[12px] text-[var(--text-2)] leading-relaxed">
              Vos conversations sont traitées et stockées sur les serveurs de l'Assemblée nationale (modèles
              auto-hébergés via Ollama). Aucune donnée n'est transmise à un prestataire extérieur.
            </span>
          </div>
          <div className="flex gap-2.5 flex-wrap">
            <button onClick={onClearHistory} className="btn-ghost px-3.5 py-[9px] text-[var(--text-soft)]">
              {historyCleared ? "Historique effacé ✓" : "Effacer l'historique des conversations"}
            </button>
            <button
              onClick={onLogout}
              className="px-3.5 py-[9px] rounded-[9px] cursor-pointer text-[12.5px] font-medium text-[var(--danger-text)] transition-colors bg-transparent hover:bg-[rgba(226,0,26,.08)]"
              style={{ border: "1px solid rgba(226,0,26,.4)" }}
            >
              Se déconnecter
            </button>
          </div>
        </div>

        <p className="m-0 text-[11px] text-[var(--text-3)] text-center">
          LASSAY v0.1 (MVP) · Direction des systèmes d'information de l'Assemblée nationale
        </p>
      </div>
    </div>
  );
}
