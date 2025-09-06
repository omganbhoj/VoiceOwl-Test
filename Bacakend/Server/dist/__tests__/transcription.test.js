"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
// This file shows a simple Jest test structure.
const supertest_1 = __importDefault(require("supertest"));
const app_1 = __importDefault(require("../app"));
const mongoose_1 = __importDefault(require("mongoose"));
describe("transcription endpoints", () => {
    beforeAll(async () => {
        // connect to a test DB; override MONGO_URI for tests if desired
        await mongoose_1.default.connect(process.env.MONGO_URI || "mongodb://localhost:27017/voiceowl_test");
    });
    afterAll(async () => {
        await mongoose_1.default.connection.db.dropDatabase();
        await mongoose_1.default.disconnect();
    });
    test("POST /transcription with no body returns 400", async () => {
        const res = await (0, supertest_1.default)(app_1.default).post("/transcription").send({});
        expect(res.status).toBe(400);
    });
    // you can add more tests by mocking axios
});
