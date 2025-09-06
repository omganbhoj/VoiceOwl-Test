
import React from "react";
import TranscriptionForm from "./components/TranscriptionForm";

export default function App() {
  return (
    <div style={{ fontFamily: "system-ui, sans-serif", padding: 24, maxWidth: 800, margin: "0 auto" }}>
      <h1>VoiceOwl — Transcription Demo</h1>
      <TranscriptionForm />
    </div>
  );
}
