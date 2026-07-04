export interface Block {
  kind: "p" | "li";
  text: string;
}

/** Découpe le texte de l'assistant en paragraphes et puces pour le rendu. */
export function parseBlocks(text: string): Block[] {
  const blocks: Block[] = [];
  for (const rawLine of text.split("\n")) {
    const line = rawLine.trim();
    if (!line) continue;
    const bullet = line.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
    if (bullet) {
      blocks.push({ kind: "li", text: bullet[1] });
    } else {
      blocks.push({ kind: "p", text: line.replace(/\*\*(.+?)\*\*/g, "$1") });
    }
  }
  return blocks;
}
