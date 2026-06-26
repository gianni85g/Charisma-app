/* eslint-disable no-var */
declare var __DEV__: boolean;

const AUTHOR_MODE = typeof __DEV__ !== "undefined" && __DEV__ && false;

// §15 Phase 1 — Stage Board lesson UI. The board is built incrementally
// (1a: hub + Learn + foundation; Flashcards/Quiz/Watch/Unlock + completion land
// in 1b–1c), so the existing lesson screen stays the default. Flip to `true` to
// preview the board in-app. NOTE: while false the production screen is unchanged;
// while true, in 1a a lesson cannot yet be completed through the board.
const LESSON_BOARD_UI = false;

export { AUTHOR_MODE, LESSON_BOARD_UI };
