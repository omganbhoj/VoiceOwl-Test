
import { Request, Response, NextFunction } from "express";
import { TranscriptionModel } from "../models/transcription.model";
import { mockDownloadWithRetry, mockTranscribe } from "../services/downloadAndTranscribe";

export async function createTranscription(req: Request, res: Response, next: NextFunction) {
  try {
    const { audioUrl } = req.body as { audioUrl?: string };
    if (!audioUrl || typeof audioUrl !== "string") {
      return res.status(400).json({ error: "audioUrl (string) is required in request body" });
    }

    // Download (mocked) and transcribe
    const audioBuffer = await mockDownloadWithRetry(audioUrl);
    const transcription = await mockTranscribe(audioBuffer);

    // Save to DB
    const doc = await TranscriptionModel.create({
      audioUrl,
      transcription,
      createdAt: new Date()
    });

    return res.status(201).json({ id: doc._id });
  } catch (err) {
    next(err);
  }
}

export async function listTranscriptions(_req: Request, res: Response, next: NextFunction) {
  try {
    const docs = await TranscriptionModel.find().sort({ createdAt: -1 }).lean().exec();
    res.json(docs);
  } catch (err) {
    next(err);
  }
}
