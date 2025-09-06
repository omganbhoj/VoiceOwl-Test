"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.mockDownloadWithRetry = mockDownloadWithRetry;
exports.mockTranscribe = mockTranscribe;
const axios_1 = __importDefault(require("axios"));
const DEFAULT_RETRY = Number(process.env.DOWNLOAD_RETRY || 3);
const RETRY_DELAY = Number(process.env.DOWNLOAD_RETRY_DELAY_MS || 500);
function sleep(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
}
async function mockDownloadWithRetry(url, retries = DEFAULT_RETRY) {
    let lastError = null;
    for (let attempt = 1; attempt <= retries; attempt++) {
        try {
            // In production you'd use axios.get(url, { responseType: 'arraybuffer' })
            // Here we simulate download by requesting and returning a small buffer or mocking behavior.
            const res = await axios_1.default.get(url, { responseType: "arraybuffer", timeout: 5000 });
            return Buffer.from(res.data);
        }
        catch (err) {
            lastError = err;
            if (attempt < retries) {
                await sleep(RETRY_DELAY);
            }
        }
    }
    throw lastError;
}
// Mock transcription function
async function mockTranscribe(_audioBuffer) {
    // In real system you'd call an ASR service. We return a dummy string.
    await new Promise((r) => setTimeout(r, 200)); // simulate latency
    return "transcribed text";
}
