// Global test setup.
//
// `logic/charismaPoints.ts` imports AsyncStorage at module scope, so even tests
// that only exercise its pure functions need AsyncStorage to resolve. We swap in
// the library's official in-memory mock. No runtime code depends on this file.
jest.mock("@react-native-async-storage/async-storage", () =>
  require("@react-native-async-storage/async-storage/jest/async-storage-mock"),
);
