import { useEffect, useRef } from "react";
import type { ChatMessage } from "../types";
import { parseBlocks } from "../lib/blocks";

interface Props {
  messages: ChatMessage[];
  typing: boolean;
  playingId: number | null;
  onTogglePlay: (id: number, text: string) => void;
}

function AssistantAvatar() {
  return (
    <span className="logo-tile w-[30px] h-[30px] rounded-lg flex-none mt-0.5">
      <img src="/logo-an.svg" alt="" className="w-[21px] h-[21px] object-contain" />
    </span>
  );
}

export function ChatView({ messages, typing, playingId, onTogglePlay }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, typing]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto min-h-0">
      <div className="max-w-[760px] mx-auto px-5 pt-7 pb-3 flex flex-col gap-[22px]">
        {messages.map((m) =>
          m.role === "user" ? (
            <div key={m.id} className="flex justify-end anim-fade-up">
              <div className="max-w-[78%] bg-[var(--accent)] text-white px-[15px] py-[11px] text-[14px] leading-relaxed rounded-[14px_14px_4px_14px]">
                {m.text}
              </div>
            </div>
          ) : (
            <div key={m.id} className="flex gap-3 anim-fade-up">
              <AssistantAvatar />
              <div className="flex-1 min-w-0 flex flex-col gap-2.5">
                {parseBlocks(m.text).map((b, i) =>
                  b.kind === "p" ? (
                    <p key={i} className="m-0 text-[14px] leading-[1.65] text-[var(--text-body)]">
                      {b.text}
                    </p>
                  ) : (
                    <div key={i} className="flex gap-2.5 pl-1">
                      <span className="w-[5px] h-[5px] rounded-full bg-[var(--accent-soft)] flex-none mt-2" />
                      <span className="text-[14px] leading-[1.6] text-[var(--text-body)]">{b.text}</span>
                    </div>
                  ),
                )}

                {m.sources && m.sources.length > 0 && (
                  <div className="flex flex-wrap gap-[7px] items-center mt-0.5">
                    <span className="section-label !tracking-[.08em]">Sources</span>
                    {m.sources.map((src) => (
                      <a
                        key={src.label}
                        href={src.url || "#"}
                        target={src.url ? "_blank" : undefined}
                        rel="noreferrer"
                        onClick={(e) => !src.url && e.preventDefault()}
                        className="pill px-2.5 py-1 text-[11.5px] no-underline transition-colors hover:border-[var(--accent-border)]"
                      >
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                          <path
                            d="M4 1H2a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V6M6 1h3v3M9 1 4.5 5.5"
                            stroke="currentColor"
                            strokeWidth="1.1"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {src.label}
                      </a>
                    ))}
                  </div>
                )}

                {!m.streaming && (
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onTogglePlay(m.id, m.text)}
                      aria-label="Écouter la réponse"
                      className="btn-ghost inline-flex items-center gap-[7px] px-3 py-[5px] rounded-[10px] text-[11.5px]"
                    >
                      {playingId === m.id ? (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                          <rect x="1.5" y="1" width="2.4" height="8" rx="0.8" />
                          <rect x="6.1" y="1" width="2.4" height="8" rx="0.8" />
                        </svg>
                      ) : (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                          <path d="M2 1.2v7.6a.5.5 0 0 0 .76.43l6.1-3.8a.5.5 0 0 0 0-.86l-6.1-3.8A.5.5 0 0 0 2 1.2Z" />
                        </svg>
                      )}
                      {playingId === m.id ? "Pause" : "Écouter"}
                    </button>
                    {playingId === m.id && (
                      <span className="inline-flex items-center gap-[2.5px] h-3.5">
                        {[0, 0.15, 0.3, 0.45].map((d) => (
                          <span
                            key={d}
                            className="w-[2.5px] h-3.5 bg-[var(--accent-soft)] rounded-sm anim-bar"
                            style={{ animationDelay: `${d}s` }}
                          />
                        ))}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ),
        )}

        {typing && (
          <div className="flex gap-3 anim-fade-up">
            <AssistantAvatar />
            <span className="inline-flex items-center gap-[5px] px-4 py-3 card rounded-[14px_14px_14px_4px] self-start">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-2)] anim-dot" />
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-2)] anim-dot [animation-delay:.2s]" />
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--text-2)] anim-dot [animation-delay:.4s]" />
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
