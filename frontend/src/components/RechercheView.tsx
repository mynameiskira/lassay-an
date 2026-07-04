import { useState } from "react";
import { SEARCH_DATA, SEARCH_FILTERS } from "../data/mock";

interface Props {
  onAsk: (text: string) => void;
}

export function RechercheView({ onAsk }: Props) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("Tous");

  const q = query.trim().toLowerCase();
  const results = SEARCH_DATA.filter((r) => filter === "Tous" || r.cat === filter).filter(
    (r) => !q || (r.title + " " + r.excerpt).toLowerCase().includes(q),
  );

  return (
    <div className="flex-1 overflow-y-auto min-h-0">
      <div className="max-w-[860px] mx-auto px-6 pt-8 pb-10 flex flex-col gap-5">
        <div>
          <h2 className="font-serif-plex text-[22px] font-semibold m-0">Recherche législative</h2>
          <p className="mt-1.5 mb-0 text-[13.5px] text-[var(--text-2)]">
            Textes de loi, rapports, amendements et données ouvertes de l'Assemblée — chaque résultat est sourcé.
          </p>
        </div>

        <div className="flex items-center gap-2.5 bg-[var(--surface)] border border-[var(--border-2)] rounded-xl py-1 pr-1.5 pl-4">
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none" className="flex-none text-[var(--text-3)]">
            <circle cx="6.5" cy="6.5" r="5" stroke="currentColor" strokeWidth="1.4" />
            <path d="M13.5 13.5 10 10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          </svg>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && query.trim() && onAsk(query)}
            placeholder="Rechercher un texte, un rapport, un amendement…"
            className="flex-1 bg-transparent border-none outline-none text-[var(--text)] text-[14px] py-2.5"
          />
          <button
            onClick={() => onAsk(query || "Quel est le rôle du rapporteur d'un texte de loi ?")}
            className="btn-primary flex-none px-3.5 py-[9px]"
          >
            Demander à LASSAY
          </button>
        </div>

        <div className="flex flex-wrap gap-2">
          {SEARCH_FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className="px-[13px] py-1.5 rounded-[10px] cursor-pointer whitespace-nowrap flex-none text-[12px] font-medium transition-all hover:border-[var(--accent-border)]"
              style={{
                border: filter === f ? "1px solid var(--accent-border)" : "1px solid var(--border-2)",
                background: filter === f ? "var(--pill-bg)" : "none",
                color: filter === f ? "var(--pill-text)" : "var(--text-2)",
              }}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="flex flex-col gap-2.5">
          <div className="text-[11.5px] text-[var(--text-3)]">
            {results.length} document{results.length > 1 ? "s" : ""} trouvé{results.length > 1 ? "s" : ""} — indexés
            sur les bases de l'Assemblée nationale
          </div>
          {results.map((r) => (
            <div
              key={r.ref + r.title}
              className="flex flex-col gap-2 px-[18px] py-4 card transition-colors hover:border-[var(--accent-border)]"
            >
              <div className="flex items-center gap-2 flex-wrap">
                <span className="pill px-2 py-[3px] text-[10px] font-semibold tracking-[.08em] uppercase">{r.type}</span>
                <span className="text-[11px] text-[var(--text-3)]">{r.ref}</span>
                <span className="flex-1" />
                <span className="text-[11px] text-[var(--text-3)]">{r.date}</span>
              </div>
              <div className="text-[14.5px] font-medium text-[var(--text)] leading-[1.4]">{r.title}</div>
              <div className="text-[13px] text-[var(--text-2)] leading-relaxed">{r.excerpt}</div>
              <div className="flex flex-wrap gap-2 mt-0.5">
                <button
                  onClick={() => onAsk(`À propos de « ${r.title} » : quels sont les points essentiels ?`)}
                  className="btn-ghost px-3 py-1.5 rounded-[10px] text-[11.5px] whitespace-nowrap flex-none"
                >
                  Interroger ce document
                </button>
                <button className="btn-ghost px-3 py-1.5 rounded-[10px] text-[11.5px] whitespace-nowrap flex-none">
                  Ouvrir la source
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
