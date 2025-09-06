import express from "express";
import cors from "cors";
import transcriptionRouter from "./routes/transcription";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/transcription", transcriptionRouter);
app.use("/transcriptions", transcriptionRouter); // same router handles GET /transcriptions

// basic health check
app.get("/health", (_req, res) => res.json({ ok: true }));

// error handler
app.use((err: any, _req: express.Request, res: express.Response, _next: any) => {
  console.error(err);
  res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});

export default app;