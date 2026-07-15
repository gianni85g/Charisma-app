/* eslint-disable no-var */
declare var __DEV__: boolean;

const AUTHOR_MODE = typeof __DEV__ !== "undefined" && __DEV__ && false;

// §7.9 — shows the "Lesson version (Current / New)" QA toggle in Profile so the
// rebalanced lessons can be compared on device. Defaults to dev builds only; set
// the `&& true` to `|| true` (or force `true`) to expose it on a QA/preview build.
const QA_MODE = typeof __DEV__ !== "undefined" && __DEV__;

export { AUTHOR_MODE, QA_MODE };
