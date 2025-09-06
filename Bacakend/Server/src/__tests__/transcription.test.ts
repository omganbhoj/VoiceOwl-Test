// This file shows a simple Jest test structure.
import request from "supertest";
import app from "../app";
import mongoose from "mongoose";

describe("transcription endpoints", () => {
  beforeAll(async () => {
    // connect to a test DB; override MONGO_URI for tests if desired
    await mongoose.connect(process.env.MONGO_URI || "mongodb://localhost:27017/voiceowl_test");
  });

  afterAll(async () => {
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
  });

  test("POST /transcription with no body returns 400", async () => {
    const res = await request(app).post("/transcription").send({});
    expect(res.status).toBe(400);
  });

  // you can add more tests by mocking axios
});
