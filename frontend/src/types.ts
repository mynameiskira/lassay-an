export type Screen =
  | "login"
  | "welcome"
  | "chat"
  | "recherche"
  | "reunions"
  | "ambiante"
  | "profil";

export type Theme = "sombre" | "clair";

export interface Source {
  label: string;
  url?: string;
}

export interface ChatMessage {
  id: number;
  role: "user" | "assistant";
  text: string;
  sources?: Source[];
  streaming?: boolean;
  degraded?: boolean;
}

export interface Suggestion {
  tag: string;
  text: string;
}

export interface SearchResult {
  type: string;
  ref: string;
  date: string;
  title: string;
  excerpt: string;
  cat: string;
}

export interface MeetingAction {
  text: string;
  qui: string;
}

export interface TranscriptLine {
  time: string;
  qui: string;
  text: string;
}

export interface Meeting {
  id: number;
  badge: string;
  badgeColor: string;
  date: string;
  title: string;
  meta: string;
  duree: string;
  participants: string;
  synthese: string;
  decisions: string[];
  actions: MeetingAction[];
  transcript: TranscriptLine[];
}

export interface Room {
  name: string;
  status: string;
  s: "live" | "ok" | "off";
  detail: string;
}

export interface Conversation {
  id: number;
  title: string;
  date: string;
}
