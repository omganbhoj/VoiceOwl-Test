"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createTranscription = createTranscription;
exports.listTranscriptions = listTranscriptions;
const transcription_model_1 = require("../models/transcription.model");
const downloadAndTranscribe_1 = require("../services/downloadAndTranscribe");
async function createTranscription(req, res, next) {
    try {
        const { audioUrl } = req.body;
        if (!audioUrl || typeof audioUrl !== "string") {
            return res.status(400).json({ error: "audioUrl (string) is required in request body" });
        }
        // Download (mocked) and transcribe
        const audioBuffer = await (0, downloadAndTranscribe_1.mockDownloadWithRetry)(audioUrl);
        const transcription = await (0, downloadAndTranscribe_1.mockTranscribe)(audioBuffer);
        // Save to DB
        const doc = await transcription_model_1.TranscriptionModel.create({
            audioUrl,
            transcription,
            createdAt: new Date()
        });
        return res.status(201).json({ id: doc._id });
    }
    catch (err) {
        next(err);
    }
}
async function listTranscriptions(_req, res, next) {
    try {
        const docs = await transcription_model_1.TranscriptionModel.find().sort({ createdAt: -1 }).lean().exec();
        res.json(docs);
    }
    catch (err) {
        next(err);
    }
}
