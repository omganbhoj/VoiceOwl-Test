"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.connectDB = connectDB;
exports.disconnectDB = disconnectDB;
const mongoose_1 = __importDefault(require("mongoose"));
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/voiceowl";
async function connectDB() {
    mongoose_1.default.set("strictQuery", true);
    await mongoose_1.default.connect(MONGO_URI);
    console.log("Connected to MongoDB");
}
function disconnectDB() {
    return mongoose_1.default.disconnect();
}
