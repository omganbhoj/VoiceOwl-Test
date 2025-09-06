"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const cors_1 = __importDefault(require("cors"));
const transcription_1 = __importDefault(require("./routes/transcription"));
const app = (0, express_1.default)();
app.use((0, cors_1.default)());
app.use(express_1.default.json());
app.use("/transcription", transcription_1.default);
app.use("/transcriptions", transcription_1.default); // same router handles GET /transcriptions
// basic health check
app.get("/health", (_req, res) => res.json({ ok: true }));
// error handler
app.use((err, _req, res, _next) => {
    console.error(err);
    res.status(err.status || 500).json({ error: err.message || "Internal Server Error" });
});
exports.default = app;
