import { SUGGESTIONS } from "../data/mock";

interface Props {
  onAsk: (text: string) => void;
}

export function WelcomeScreen({ onAsk }: Props) {
  return (
    <div className="flex-1 overflow-y-auto flex flex-col px-6 py-10">
      <div className="w-full max-w-[640px] m-auto flex flex-col items-center anim-fade-up">
        <div className="logo-tile w-[72px] h-[72px] rounded-[18px]" style={{ boxShadow: "var(--logo-shadow)" }}>
          <img src="/logo-an.svg" alt="Assemblée nationale" className="w-[52px] h-[52px] object-contain" />
        </div>
        <h1 className="font-serif-plex text-[30px] font-semibold mt-[26px] text-center tracking-[.01em]">
          Bonjour, Madame la Députée
        </h1>
        <p className="text-[15px] text-[var(--text-2)] mt-2.5 text-center leading-relaxed max-w-[460px]">
          LASSAY vous assiste dans vos travaux parlementaires : recherche législative sourcée,
          comptes rendus de réunions et accès aux données de l'Assemblée.
        </p>
        <div className="grid gap-3 w-full mt-9" style={{ gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))" }}>
          {SUGGESTIONS.map((s) => (
            <button
              key={s.text}
              onClick={() => onAsk(s.text)}
              className="flex flex-col gap-2 px-4 pt-4 pb-3.5 card text-left cursor-pointer transition-colors hover:bg-[var(--surface-2)] hover:border-[var(--accent-border)]"
            >
              <span className="text-[10.5px] font-semibold tracking-[.08em] uppercase text-[var(--accent-soft)]">
                {s.tag}
              </span>
              <span className="text-[13.5px] leading-[1.45] text-[var(--text-body)]">{s.text}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
