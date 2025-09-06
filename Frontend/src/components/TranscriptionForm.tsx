import React, { useState, useEffect } from "react";
import axios from "axios";

type TranscriptionRecord = {
  _id: string;
  audioUrl: string;
  transcription: string;
  createdAt: string;
};

export default function TranscriptionForm() {
  const [audioUrl, setAudioUrl] = useState("");
  const [status, setStatus] = useState<string | null>(null);
  const [lastId, setLastId] = useState<string | null>(null);
  const [list, setList] = useState<TranscriptionRecord[]>([]);

  const backendBase = import.meta.env.VITE_API_BASE || "http://localhost:4000";

  async function submit() {
    setStatus("Submitting...");
    try {
      const res = await axios.post(`${backendBase}/transcription`, { audioUrl });
      setLastId(res.data.id);
      setStatus("Success");
      fetchList();
    } catch (err: any) {
      setStatus(err?.response?.data?.error || err.message || "Error");
    }
  }

  async function fetchList() {
    try {
      const res = await axios.get(`${backendBase}/transcriptions`);
      setList(res.data);
    } catch (err) {
      console.error("fetch list error", err);
    }
  }

  useEffect(() => {
    fetchList();
  }, []);

  return (
    <div style={{ gap: 12, display: "flex", flexDirection: "column" }}>
      <label>
        Audio URL:
        <input
          value={audioUrl}
          onChange={(e) => setAudioUrl(e.target.value)}
          placeholder="https://example.com/sample.mp3"
          style={{ width: "100%", padding: 8, marginTop: 6 }}
        />
      </label>
      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={submit}>Transcribe</button>
        <button onClick={fetchList}>Refresh List</button>
      </div>
      {status && <div><strong>Status:</strong> {status}</div>}
      {lastId && <div><strong>Transcription ID:</strong> {lastId}</div>}

      <h3>All transcriptions</h3>
      <div>
        {list.length === 0 && <div>No transcriptions yet.</div>}
        {list.map((t) => (
          <div key={t._id} style={{ padding: 8, borderBottom: "1px solid #eee" }}>
            <div><strong>ID:</strong> {t._id}</div>
            <div><strong>URL:</strong> <a href={t.audioUrl} target="_blank" rel="noreferrer">{t.audioUrl}</a></div>
            <div><strong>Text:</strong> {t.transcription}</div>
            <div><small>{new Date(t.createdAt).toLocaleString()}</small></div>
          </div>
        ))}
      </div>
    </div>
  );
}
