import base from "./playwright.config.mjs";
export default { ...base, testDir: "./live", retries: 0 };
