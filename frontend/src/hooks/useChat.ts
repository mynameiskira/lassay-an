import { useCallback, useRef, useState } from "react";
import type { ChatMessage, Source } from "../types";
import { cannedAnswer } from "../data/mock";

const WS_URL = `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/ws/chat`;

interface ServerEvent {
  type: "token" | "done" | "error";
  content?: string;
  sources?: Source[];
}

export function useChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [typing, setTyping] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const nextId = useRef(1);

  const appendAssistant = useCallback((text: string, sources: Source[], degraded = false) => {
    setMessages((prev) => [
      ...prev,
      { id: nextId.current++, role: "assistant", text, sources, degraded },
    ]);
    setTyping(false);
  }, []);

  const connect = useCallback((): Promise<WebSocket> => {
    const existing = wsRef.current;
    if (existing && existing.readyState === WebSocket.OPEN) {
      return Promise.resolve(existing);
    }
    return new Promise((resolve, reject) => {
      const ws = new WebSocket(WS_URL);
      const timer = setTimeout(() => {
        ws.close();
        reject(new Error("timeout"));
      }, 3000);
      ws.onopen = () => {
        clearTimeout(timer);
        wsRef.current = ws;
        resolve(ws);
      };
      ws.onerror = () => {
        clearTimeout(timer);
        reject(new Error("ws error"));
      };
      ws.onmessage = (event) => {
        const data: ServerEvent = JSON.parse(event.data);
        if (data.type === "token" && data.content) {
          setMessages((prev) => {
            const last = prev[prev.length - 1];
            if (last && last.role === "assistant" && last.streaming) {
              return [...prev.slice(0, -1), { ...last, text: last.text + data.content }];
            }
            return [
              ...prev,
              { id: nextId.current++, role: "assistant", text: data.content!, streaming: true },
            ];
          });
        } else if (data.type === "done") {
          setMessages((prev) => {
            const last = prev[prev.length - 1];
            if (last && last.role === "assistant" && last.streaming) {
              return [
                ...prev.slice(0, -1),
                { ...last, streaming: false, sources: data.sources ?? [] },
              ];
            }
            return prev;
          });
          setTyping(false);
        } else if (data.type === "error") {
          setMessages((prev) => [
            ...prev,
            {
              id: nextId.current++,
              role: "assistant",
              text: data.content ?? "Une erreur est survenue.",
              degraded: true,
            },
          ]);
          setTyping(false);
        }
      };
      ws.onclose = () => {
        if (wsRef.current === ws) wsRef.current = null;
      };
    });
  }, []);

  const send = useCallback(
    async (text: string) => {
      const question = text.trim();
      if (!question) return;
      setMessages((prev) => [...prev, { id: nextId.current++, role: "user", text: question }]);
      setTyping(true);
      try {
        const ws = await connect();
        ws.send(JSON.stringify({ type: "message", content: question }));
      } catch {
        // Backend injoignable : réponse simulée pour que la démo reste utilisable
        const { text: answer, sources } = cannedAnswer();
        setTimeout(() => appendAssistant(answer, sources, true), 900);
      }
    },
    [connect, appendAssistant],
  );

  const reset = useCallback(() => {
    setMessages([]);
    setTyping(false);
  }, []);

  return { messages, typing, send, reset };
}
