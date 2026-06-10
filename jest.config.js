// Jest configuration for unit-testing pure logic.
//
// Uses the `jest-expo` preset so test files resolve the project's babel config
// (including the `@/` module-resolver alias) and the Expo/React Native module
// graph. For now we only run the pure-logic suites under `__tests__/`; screens,
// components, and AsyncStorage-backed functions are intentionally out of scope.
module.exports = {
  preset: "jest-expo",
  setupFiles: ["<rootDir>/jest.setup.js"],
  testMatch: ["<rootDir>/__tests__/**/*.test.ts"],
  testPathIgnorePatterns: [
    "/node_modules/",
    "/artifacts/",
    "/static-build/",
  ],
};
