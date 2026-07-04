import { useState } from "react";

interface Props {
  onLogin: () => void;
}

export function LoginScreen({ onLogin }: Props) {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  const submit = () => {
    const value = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setError("Saisissez une adresse électronique valide.");
      return;
    }
    if (!/@(assemblee-nationale\.fr|clb-an\.fr)$/i.test(value)) {
      setError(
        "Cette adresse n'est pas rattachée à l'Assemblée nationale. Utilisez votre adresse professionnelle (@assemblee-nationale.fr ou @clb-an.fr).",
      );
      return;
    }
    setError("");
    setSent(true);
    setTimeout(onLogin, 1800);
  };

  const sso = () => {
    setSent(true);
    setTimeout(onLogin, 1600);
  };

  return (
    <div className="flex-1 flex flex-col items-center overflow-y-auto p-6">
      <div className="w-full max-w-[400px] m-auto flex flex-col items-center anim-fade-up">
        <div className="logo-tile w-16 h-16 rounded-2xl" style={{ boxShadow: "var(--logo-shadow)" }}>
          <img src="/logo-an.svg" alt="Assemblée nationale" className="w-[46px] h-[46px] object-contain" />
        </div>
        <h1 className="font-serif-plex text-[26px] font-semibold mt-[22px] tracking-[.05em]">LASSAY</h1>
        <p className="text-[13px] text-[var(--text-2)] mt-2 text-center leading-relaxed">
          Espace numérique souverain de l'Assemblée nationale
        </p>

        <div className="w-full mt-7 p-6 card rounded-[14px] flex flex-col gap-3.5">
          {!sent ? (
            <>
              <label htmlFor="lassay-email" className="text-[12px] font-semibold text-[var(--text-soft)]">
                Adresse électronique professionnelle
              </label>
              <input
                id="lassay-email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setError("");
                }}
                onKeyDown={(e) => e.key === "Enter" && submit()}
                placeholder="prenom.nom@assemblee-nationale.fr"
                className="w-full px-[13px] py-[11px] bg-[var(--surface-2)] rounded-[9px] text-[13.5px] text-[var(--text)] outline-none"
                style={{
                  border: error ? "1px solid rgba(226,0,26,.55)" : "1px solid var(--border-2)",
                }}
              />
              {error && (
                <div className="flex gap-2 items-start text-[12px] text-[var(--danger-text)] leading-normal">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E2001A] flex-none mt-[5px]" />
                  {error}
                </div>
              )}
              <button onClick={submit} className="btn-primary w-full py-[11px] text-[13.5px]">
                Recevoir le lien de connexion
              </button>
              <div className="flex items-center gap-2.5">
                <span className="flex-1 h-px bg-[var(--border)]" />
                <span className="text-[11px] text-[var(--text-3)]">ou</span>
                <span className="flex-1 h-px bg-[var(--border)]" />
              </div>
              <button onClick={sso} className="btn-ghost w-full py-[11px] text-[13px] text-[var(--text-soft)]">
                Connexion via le portail interne (SSO)
              </button>
              <p className="mt-0.5 text-[11px] text-[var(--text-3)] leading-relaxed">
                Accès réservé aux députés, collaborateurs et services de l'Assemblée (adresses
                @assemblee-nationale.fr et @clb-an.fr).
              </p>
            </>
          ) : (
            <div className="flex flex-col items-center gap-3 py-2.5">
              <span className="inline-flex items-center gap-[5px]">
                <span className="w-[7px] h-[7px] rounded-full bg-[var(--accent-soft)] anim-dot" />
                <span className="w-[7px] h-[7px] rounded-full bg-[var(--accent-soft)] anim-dot [animation-delay:.2s]" />
                <span className="w-[7px] h-[7px] rounded-full bg-[var(--accent-soft)] anim-dot [animation-delay:.4s]" />
              </span>
              <div className="text-[14px] font-medium text-[var(--text)]">Lien envoyé</div>
              <p className="m-0 text-[12.5px] text-[var(--text-2)] text-center leading-relaxed">
                Vérifiez votre messagerie professionnelle.
                <br />
                Connexion automatique pour la démonstration…
              </p>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 mt-[18px]">
          <span className="w-[7px] h-[7px] rounded-full bg-[#4CAF7D] flex-none" />
          <span className="text-[11px] text-[var(--text-3)]">
            Modèle souverain auto-hébergé — aucune donnée ne quitte l'Assemblée
          </span>
        </div>
      </div>
    </div>
  );
}
