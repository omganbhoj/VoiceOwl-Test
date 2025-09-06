import { Router } from "express";
import { createTranscription, listTranscriptions } from "../controllers/transcriptionController";

const router = Router();

// POST /transcription
router.post("/", createTranscription);

// GET /transcriptions
router.get("/", listTranscriptions);

export default router;
