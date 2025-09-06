import dotenv from "dotenv";
dotenv.config();

import { connectDB, disconnectDB } from "./utils/db";
import { TranscriptionModel } from "./models/transcription.model";

async function seed() {
  await connectDB();

  // Wipe old records
  await TranscriptionModel.deleteMany({});

  const data = [
    {
      audioUrl: "https://www.youtube.com/shorts/tJg3GAbFSbo",
      transcription: "Hello team, welcome to the weekly meeting.",
      createdAt: new Date("2025-09-01T09:00:00Z")
    },
    {
      audioUrl: "https://www.youtube.com/shorts/OatNkSaB5mE",
      transcription: "Can you tell me about your experience with React?",
      createdAt: new Date("2025-09-02T14:20:00Z")
    }
    
  ];

  await TranscriptionModel.insertMany(data);
  console.log("✅ Seeded transcriptions collection with sample records");

  await disconnectDB();
}

seed().catch((err) => {
  console.error("❌ Error seeding data:", err);
  process.exit(1);
});
