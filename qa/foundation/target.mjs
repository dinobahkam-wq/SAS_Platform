export function getQaBaseUrl(value = process.env.SAS_QA_BASE_URL) {
  if (!value) throw new Error("Set SAS_QA_BASE_URL explicitly to a local or authorized preview origin.");
  const url = new URL(value);
  const local = ["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
  if ((url.protocol !== "https:" && !(local && url.protocol === "http:")) ||
      url.username || url.password || url.pathname !== "/" || url.search || url.hash) {
    throw new Error("QA target must be an HTTPS origin or HTTP localhost, without credentials or path.");
  }
  return url.origin;
}
