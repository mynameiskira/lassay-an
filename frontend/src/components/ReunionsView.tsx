import { useState } from "react";
import { MEETINGS } from "../data/mock";

interface Props {
  isMobile: boolean;
  onAsk: (text: string) => void;
}

export function ReunionsView({ isMobile, onAsk }: Props) {
  const [activeId, setActiveId] = useState(1);
  const meeting = MEETINGS.find((m) => m.id === activeId) ?? MEETINGS[0];

  return (
    <div className="flex-1 overflow-y-auto min-h-0">
      <div className="max-w-[980px] mx-auto px-6 pt-8 pb-10 flex flex-col gap-5">
        <div>
          <h2 className="font-serif-plex text-[22px] font-semibold m-0">Récap de réunions</h2>
          <p className="mt-1.5 mb-0 text-[13.5px] text-[var(--text-2)]">
            Transcriptions automatiques, décisions et actions à suivre — générées à l'issue de chaque réunion.
          </p>
        </div>

        <div
          style={
            isMobile
              ? { display: "flex", flexDirection: "column", gap: 14 }
              : { display: "grid", gridTemplateColumns: "300px 1fr", gap: 16, alignItems: "start" }
          }
        >
          <div className="flex flex-col gap-2">
            {MEETINGS.map((mt) => (
              <button
                key={mt.id}
                onClick={() => setActiveId(mt.id)}
                className="flex flex-col gap-[5px] w-full px-[15px] py-[13px] rounded-[11px] cursor-pointer text-left transition-colors hover:border-[var(--accent-border)]"
                style={{
                  background: activeId === mt.id ? "var(--surface-2)" : "var(--surface)",
                  border: activeId === mt.id ? "1px solid var(--accent-border)" : "1px solid var(--border)",
                }}
              >
                <span className="flex items-center gap-2">
                  <span
                    className="text-[10px] font-semibold tracking-[.06em] uppercase"
                    style={{ color: mt.badgeColor }}
                  >
                    {mt.badge}
                  </span>
                  <span className="flex-1" />
                  <span className="text-[11px] text-[var(--text-3)]">{mt.date}</span>
                </span>
                <span className="text-[13.5px] font-medium text-[var(--text)] leading-[1.4]">{mt.title}</span>
                <span className="text-[11.5px] text-[var(--text-3)]">{mt.meta}</span>
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-[18px] p-[22px] card rounded-[14px] self-start">
            <div className="flex flex-col gap-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="pill px-2 py-[3px] text-[10px] font-semibold tracking-[.08em] uppercase whitespace-nowrap">
                  Compte rendu généré
                </span>
                <span className="text-[11px] text-[var(--text-3)]">
                  {meeting.date} · {meeting.duree}
                </span>
              </div>
              <h3 className="font-serif-plex text-[17px] font-semibold mt-2 mb-0 leading-[1.35]">{meeting.title}</h3>
              <div className="text-[12px] text-[var(--text-3)]">{meeting.participants}</div>
            </div>

            <div className="flex flex-col gap-2">
              <div className="section-label">Synthèse</div>
              <p className="m-0 text-[13.5px] leading-[1.65] text-[var(--text-body)]">{meeting.synthese}</p>
            </div>

            <div className="flex flex-col gap-2">
              <div className="section-label">Décisions</div>
              {meeting.decisions.map((d) => (
                <div key={d} className="flex gap-2.5 items-start">
                  <span
                    className="w-4 h-4 rounded-full flex items-center justify-center flex-none mt-0.5 text-[#4CAF7D]"
                    style={{ background: "rgba(76,175,125,.15)", border: "1px solid rgba(76,175,125,.4)" }}
                  >
                    <svg width="8" height="8" viewBox="0 0 8 8" fill="none">
                      <path
                        d="M1.5 4.2 3.2 6 6.5 2"
                        stroke="currentColor"
                        strokeWidth="1.3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <span className="text-[13.5px] leading-relaxed text-[var(--text-body)]">{d}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <div className="section-label">Actions à suivre</div>
              {meeting.actions.map((a) => (
                <div key={a.text} className="flex gap-2.5 items-center px-3 py-2 rounded-lg bg-[var(--row-bg)]">
                  <span className="text-[13px] leading-normal text-[var(--text-body)] flex-1">{a.text}</span>
                  <span className="text-[11px] text-[var(--pill-text)] bg-[var(--pill-bg)] px-[9px] py-[3px] rounded-[10px] flex-none">
                    {a.qui}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-2">
              <div className="section-label">Extrait de transcription</div>
              {meeting.transcript.map((t) => (
                <div key={t.time} className="flex gap-2.5">
                  <span className="font-mono text-[10.5px] font-medium text-[var(--text-3)] flex-none mt-[3px]">
                    {t.time}
                  </span>
                  <span className="text-[13px] leading-relaxed text-[var(--text-2)]">
                    <strong className="text-[var(--text-soft)] font-semibold">{t.qui}</strong> — {t.text}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex gap-2 flex-wrap border-t border-[var(--border)] pt-4">
              <button
                onClick={() => onAsk(`Résume la réunion « ${meeting.title} » : décisions et points en suspens.`)}
                className="btn-primary px-3.5 py-2"
              >
                Interroger LASSAY sur cette réunion
              </button>
              <button className="btn-ghost px-3.5 py-2">Exporter le compte rendu</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
