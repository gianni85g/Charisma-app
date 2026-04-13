/* eslint-disable no-var */
declare var __DEV__: boolean;

const AUTHOR_MODE = typeof __DEV__ !== "undefined" && __DEV__ && true;

export { AUTHOR_MODE };
