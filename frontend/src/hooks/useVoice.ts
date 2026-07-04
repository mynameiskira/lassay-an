import { useCallback, useEffect, useRef, useState } from "react";

interface SpeechRecognitionLike {
  lang: string;
  interimResults: boolean;
  continuous: boolean;
  start(): void;
  stop(): void;
  abort(): void;
  onresult: ((event: any) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
}

function getRecognition(): SpeechRecognitionLike | null {
  const Ctor = (window as any).SpeechRecognition ?? (window as any).webkitSpeechRecognition;
  return Ctor ? new Ctor() : null;
}

/** Micro (Web Speech API) : transcription live + envoi auto à la fin de la phrase. */
export function useMic(onFinal: (text: string) => void, onInterim: (text: string) => void) {
  const [micOn, setMicOn] = useState(false);
  const [supported] = useState(() => getRecognition() !== null);
  const recRef = useRef<SpeechRecognitionLike | null>(null);
  const callbacks = useRef({ onFinal, onInterim });
  callbacks.current = { onFinal, onInterim };

  const stop = useCallback(() => {
    recRef.current?.abort();
    recRef.current = null;
    setMicOn(false);
  }, []);

  const start = useCallback(() => {
    const rec = getRecognition();
    if (!rec) return;
    rec.lang = "fr-FR";
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (event: any) => {
      let interim = "";
      let final = "";
      for (const result of event.results) {
        if (result.isFinal) final += result[0].transcript;
        else interim += result[0].transcript;
      }
      if (final) {
        callbacks.current.onFinal(final.trim());
      } else {
        callbacks.current.onInterim(interim);
      }
    };
    rec.onend = () => setMicOn(false);
    rec.onerror = () => setMicOn(false);
    rec.start();
    recRef.current = rec;
    setMicOn(true);
  }, []);

  const toggle = useCallback(() => {
    if (micOn) stop();
    else start();
  }, [micOn, start, stop]);

  return { micOn, supported, toggle, stop };
}

/** Lecture vocale des réponses via SpeechSynthesis. */
export function useSpeech() {
  const [playingId, setPlayingId] = useState<number | null>(null);

  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const toggle = useCallback(
    (id: number, text: string) => {
      const synth = window.speechSynthesis;
      if (!synth) return;
      if (playingId === id) {
        synth.cancel();
        setPlayingId(null);
        return;
      }
      synth.cancel();
      const utterance = new SpeechSynthesisUtterance(text.replace(/[*#_`]/g, ""));
      utterance.lang = "fr-FR";
      const frVoice = synth.getVoices().find((v) => v.lang.startsWith("fr"));
      if (frVoice) utterance.voice = frVoice;
      utterance.onend = () => setPlayingId(null);
      utterance.onerror = () => setPlayingId(null);
      synth.speak(utterance);
      setPlayingId(id);
    },
    [playingId],
  );

  return { playingId, toggle };
}
