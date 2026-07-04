import type { Theme } from "../types";

interface Props {
  title: string;
  isMobile: boolean;
  theme: Theme;
  onOpenSidebar: () => void;
  onToggleTheme: () => void;
}

export function Header({ title, isMobile, theme, onOpenSidebar, onToggleTheme }: Props) {
  return (
    <header className="flex items-center gap-3 px-5 py-3 border-b border-[var(--border)] flex-none">
      {isMobile && (
        <button
          onClick={onOpenSidebar}
          aria-label="Ouvrir le menu"
          className="btn-ghost w-9 h-9 rounded-lg flex items-center justify-center"
        >
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
            <path d="M2 4h12M2 8h12M2 12h12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
        </button>
      )}
      <span className="text-[13.5px] font-medium text-[var(--text-soft)] overflow-hidden text-ellipsis whitespace-nowrap">
        {title}
      </span>
      <span className="flex-1" />
      <button
        onClick={onToggleTheme}
        aria-label="Basculer le thème"
        title="Thème sombre / clair"
        className="btn-ghost w-8 h-8 rounded-lg flex items-center justify-center flex-none"
      >
        {theme !== "clair" ? (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M12 8.6A5.4 5.4 0 0 1 5.4 2 5.4 5.4 0 1 0 12 8.6Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
          </svg>
        ) : (
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <circle cx="7" cy="7" r="3" stroke="currentColor" strokeWidth="1.3" />
            <path
              d="M7 .8v1.6M7 11.6v1.6M.8 7h1.6M11.6 7h1.6M2.6 2.6l1.1 1.1M10.3 10.3l1.1 1.1M11.4 2.6l-1.1 1.1M3.7 10.3l-1.1 1.1"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
          </svg>
        )}
      </button>
      <span className="flex items-center gap-[7px] px-[11px] py-[5px] border border-[var(--border-2)] rounded-[10px] text-[11px] text-[var(--text-2)] flex-none">
        <span className="w-1.5 h-1.5 rounded-full bg-[#4CAF7D]" />
        Souverain · hébergé sur site
      </span>
    </header>
  );
}
