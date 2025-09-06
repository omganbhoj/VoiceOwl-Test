import axios from "axios";

const DEFAULT_RETRY = Number(process.env.DOWNLOAD_RETRY || 3);
const RETRY_DELAY = Number(process.env.DOWNLOAD_RETRY_DELAY_MS || 500);

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function mockDownloadWithRetry(url: string, retries = DEFAULT_RETRY): Promise<Buffer> {
  let lastError: any = null;
  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const res = await axios.get(url, { responseType: "arraybuffer", timeout: 5000 });
      return Buffer.from(res.data);
    } catch (err) {
      lastError = err;
      if (attempt < retries) {
        await sleep(RETRY_DELAY);
      }
    }
  }
  throw lastError;
}

// Mock transcription function
export async function mockTranscribe(_audioBuffer: Buffer): Promise<string> {
  // In real system you'd call an ASR service. We return a dummy string.
  await new Promise((r) => setTimeout(r, 200)); // simulate latency
  return "transcribed text";
}
