/** @type {import('jest').Config} */
module.exports = {
    preset: "ts-jest/presets/default",
    testEnvironment: "node",
    roots: ["<rootDir>/src"],
    testMatch: ["**/__tests__/**/*.test.ts"],
    transform: {
      "^.+\\.ts$": "ts-jest"
    },
    collectCoverageFrom: [
      "src/**/*.ts",
      "!src/**/*.test.ts",
      "!src/**/*.d.ts"
    ],
    setupFilesAfterEnv: [],
    testTimeout: 10000
  };
  