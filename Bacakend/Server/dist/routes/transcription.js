"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const transcriptionController_1 = require("../controllers/transcriptionController");
const router = (0, express_1.Router)();
// POST /transcription
router.post("/", transcriptionController_1.createTranscription);
// GET /transcriptions
// note: when mounting router at /transcriptions you can also call GET /
router.get("/", transcriptionController_1.listTranscriptions);
exports.default = router;
