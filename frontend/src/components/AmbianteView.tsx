import { ROOMS } from "../data/mock";

interface Props {
  onGoReunions: () => void;
}

const ROOM_COLORS: Record<string, string> = {
  live: "var(--danger-text)",
  ok: "#4CAF7D",
  off: "var(--text-3)",
};

export function AmbianteView({ onGoReunions }: Props) {
  return (
    <div className="flex-1 overflow-y-auto min-h-0">
      <div className="max-w-[860px] mx-auto px-6 pt-8 pb-10 flex flex-col gap-[22px]">
        <div>
          <h2 className="font-serif-plex text-[22px] font-semibold m-0">IA ambiante</h2>
          <p className="mt-1.5 mb-0 text-[13.5px] text-[var(--text-2)] max-w-[560px] leading-relaxed">
            Un point d'accès unique dans les salles de l'Assemblée. Dites{" "}
            <strong className="text-[var(--text)] font-semibold">« LASSAY »</strong> pour poser une question ou
            lancer la prise de notes d'une réunion.
          </p>
        </div>

        <div
          className="flex flex-col gap-3.5 px-[22px] py-5 rounded-[14px] border border-[var(--pill-border)]"
          style={{ background: "var(--hero-bg)" }}
        >
          <div className="flex items-center gap-2.5 flex-wrap">
            <span className="inline-flex items-center gap-[7px] text-[11px] font-semibold tracking-[.06em] uppercase text-[var(--danger-text)]">
              <span className="w-[7px] h-[7px] rounded-full bg-[#E2001A] anim-pulse-red" />
              Session active
            </span>
            <span className="flex-1" />
            <span className="text-[11.5px] text-[var(--text-2)]">Depuis 09 h 32 · 47 min</span>
          </div>
          <div>
            <div className="font-serif-plex text-[17px] font-semibold">Salle Lamartine — Commission des finances</div>
            <div className="text-[12.5px] text-[var(--text-2)] mt-[3px]">
              Transcription en cours · 12 intervenants identifiés · 3 décisions détectées
            </div>
          </div>
          <div className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-[10px]" style={{ background: "var(--quote-bg)" }}>
            <span className="inline-flex items-center gap-[2.5px] h-4 flex-none">
              {[0, 0.15, 0.3, 0.45].map((d) => (
                <span
                  key={d}
                  className="w-[3px] h-4 bg-[var(--accent-soft)] rounded-sm anim-bar"
                  style={{ animationDelay: `${d}s` }}
                />
              ))}
            </span>
            <span className="text-[12.5px] text-[var(--text-soft)] italic leading-normal">
              « …le rapporteur général propose donc de maintenir le plafond adopté en première lecture… »
            </span>
          </div>
          <div className="flex gap-2">
            <button onClick={onGoReunions} className="btn-primary px-3.5 py-2">
              Suivre la transcription
            </button>
            <button className="btn-ghost px-3.5 py-2 text-[var(--text-soft)]">Mettre en pause</button>
          </div>
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="section-label">Points d'accès — Palais Bourbon</div>
          <div className="grid gap-3" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))" }}>
            {ROOMS.map((rm) => (
              <div key={rm.name} className="flex flex-col gap-2 p-4 card">
                <div className="flex items-center gap-2">
                  <span
                    className={`w-[7px] h-[7px] rounded-full flex-none ${rm.s === "live" ? "anim-pulse-red" : ""}`}
                    style={{
                      background: rm.s === "live" ? "#E2001A" : rm.s === "ok" ? "#4CAF7D" : "var(--dot-off)",
                    }}
                  />
                  <span className="text-[11px] font-medium" style={{ color: ROOM_COLORS[rm.s] }}>
                    {rm.status}
                  </span>
                </div>
                <div className="text-[14px] font-medium text-[var(--text)]">{rm.name}</div>
                <div className="text-[11.5px] text-[var(--text-3)] leading-normal">{rm.detail}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-start gap-2.5 px-4 py-3.5 rounded-[10px] border border-[var(--border)] bg-[var(--row-bg)]">
          <span className="w-[7px] h-[7px] rounded-full bg-[#4CAF7D] flex-none mt-[5px]" />
          <span className="text-[12px] text-[var(--text-2)] leading-relaxed">
            Traitement entièrement sur site : la voix est transcrite localement (modèles auto-hébergés via Ollama),
            aucune donnée n'est transmise à l'extérieur. Les enregistrements audio sont supprimés après transcription.
          </span>
        </div>
      </div>
    </div>
  );
}
