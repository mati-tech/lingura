"use client";

import { useEffect, useState } from "react";

type SpeakButtonProps = { text: string };

export function SpeakButton({ text }: SpeakButtonProps) {
  const [speaking, setSpeaking] = useState(false);
  const [unsupported, setUnsupported] = useState(false);

  useEffect(() => () => {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  }, []);

  function toggleSpeech() {
    if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
      setUnsupported(true);
      return;
    }
    setUnsupported(false);
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "de-DE";
    utterance.rate = 0.88;
    utterance.pitch = 1;
    const germanVoice = window.speechSynthesis
      .getVoices()
      .find((voice) => voice.lang.toLowerCase().startsWith("de"));
    if (germanVoice) utterance.voice = germanVoice;
    utterance.onend = () => setSpeaking(false);
    utterance.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utterance);
  }

  if (unsupported) {
    return <span className="speech-unavailable" role="status">Audio unavailable in this browser</span>;
  }

  return (
    <button
      className={speaking ? "speech-button is-speaking" : "speech-button"}
      type="button"
      onClick={toggleSpeech}
      aria-label={(speaking ? "Stop" : "Play") + " German pronunciation: " + text}
      aria-pressed={speaking}
    >
      <span aria-hidden="true">{speaking ? "Ⅱ" : "▶"}</span>
      {speaking ? "Stop" : "Listen"}
    </button>
  );
}
