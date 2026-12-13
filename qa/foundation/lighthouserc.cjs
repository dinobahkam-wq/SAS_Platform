const value = process.env.SAS_QA_BASE_URL;
if (!value) throw new Error("Set SAS_QA_BASE_URL to an authorized preview or local origin.");
const url = new URL(value);
const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
if ((url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
    url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
  throw new Error("Invalid QA origin.");
}
module.exports = {
  ci: {
    collect: {
      url: ["/", "/briefings", "/insights", "/visual-knowledge", "/programs"].map(path => new URL(path, url.origin).href),
      numberOfRuns: 3,
      settings: { chromeFlags: '--no-sandbox' },
    },
    assert: {
      assertions: {
        "categories:performance": ["warn", { minScore: 0.9 }],
        "categories:seo": ["warn", { minScore: 0.95 }],
        "categories:accessibility": ["warn", { minScore: 0.95 }],
      },
    },
  },
};
