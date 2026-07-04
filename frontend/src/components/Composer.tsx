import { useRef } from "react";
import { useMic } from "../hooks/useVoice";

interface Props {
  onSend: (text: string) => void;
}

export function Composer({ onSend }: Props) {
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const submit = (text?: string) => {
    const el = inputRef.current;
    const value = (text ?? el?.value ?? "").trim();
    if (el) {
      el.value = "";
      el.style.height = "auto";
    }
    if (value) onSend(value);
  };

  const { micOn, supported, toggle } = useMic(
    (finalText) => submit(finalText),
    (interim) => {
      if (inputRef.current) inputRef.current.value = interim;
    },
  );

  return (
    <div className="flex-none px-5 pt-3 pb-[18px]">
      <div className="max-w-[760px] mx-auto">
        {micOn && (
          <div className="flex items-center gap-2 px-1 pb-2 text-[12px] text-[var(--danger-text)]">
            <span className="w-[7px] h-[7px] rounded-full bg-[#E2001A] anim-pulse-red" />
            En écoute — parlez, votre question s'affichera ici
          </div>
        )}
        <div className="flex items-end gap-2 bg-[var(--surface)] border border-[var(--border-2)] rounded-[14px] py-2 pr-2 pl-4">
          <textarea
            ref={inputRef}
            rows={1}
            placeholder="Posez votre question…"
            onInput={(e) => {
              const el = e.currentTarget;
              el.style.height = "auto";
              el.style.height = Math.min(el.scrollHeight, 160) + "px";
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                submit();
              }
            }}
            className="flex-1 bg-transparent border-none outline-none resize-none text-[var(--text)] text-[14px] leading-normal py-2 max-h-40 min-h-[22px]"
          />
          {supported && (
            <button
              onClick={toggle}
              aria-label="Dicter"
              className={`w-[38px] h-[38px] rounded-[10px] flex-none cursor-pointer flex items-center justify-center transition-all ${micOn ? "anim-pulse-red" : ""}`}
              style={{
                border: micOn ? "1px solid #E2001A" : "1px solid var(--border-2)",
                background: micOn ? "rgba(226,0,26,.15)" : "none",
                color: micOn ? "var(--danger-text)" : "var(--text-2)",
              }}
            >
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <rect x="5.5" y="1.5" width="5" height="8" rx="2.5" stroke="currentColor" strokeWidth="1.4" />
                <path d="M3 7.5a5 5 0 0 0 10 0M8 12.5V15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </button>
          )}
          <button
            onClick={() => submit()}
            aria-label="Envoyer"
            className="btn-primary w-[38px] h-[38px] rounded-[10px] flex-none flex items-center justify-center"
          >
            <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
              <path
                d="M7.5 12.5v-10M3.5 6.5l4-4 4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>
        </div>
        <p className="mt-2 mx-1 text-[11px] text-[var(--text-3)] text-center">
          LASSAY peut commettre des erreurs. Vérifiez les informations importantes dans les sources citées.
        </p>
      </div>
    </div>
  );
}
