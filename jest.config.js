/** @type {import('jest').Config} */
module.exports = {
  preset: "ts-jest",
  testEnvironment: "node",

  moduleNameMapper: {
    "^@/(.*)$": "<rootDir>/src/$1",
  },

  testMatch: ["**/src/tests/**/*.test.ts"],
  setupFiles: ["<rootDir>/jest.setup.js"],
};