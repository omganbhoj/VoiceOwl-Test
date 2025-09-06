"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TranscriptionModel = void 0;
const mongoose_1 = require("mongoose");
const TranscriptionSchema = new mongoose_1.Schema({
    audioUrl: { type: String, required: true },
    transcription: { type: String, required: true },
    createdAt: { type: Date, default: () => new Date() }
});
exports.TranscriptionModel = (0, mongoose_1.model)("Transcription", TranscriptionSchema);
