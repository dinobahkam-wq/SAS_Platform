// Isolated, empty, read-only synthetic PostgREST fixture. No real Supabase data.
import { createServer } from "node:http";
const port = 54321;
const server = createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://127.0.0.1");
  res.setHeader("Content-Type", "application/json");
  if (url.pathname === "/health") return res.end('{"fixture":true}');
  const isRead = req.method === "GET" && /^\/rest\/v1\/[a-z_]+$/.test(url.pathname);
  const isPublicRpc = req.method === "POST" && /^\/rest\/v1\/rpc\/get_public_briefing(?:_archive|_audio)?$/.test(url.pathname);
  if (isRead || isPublicRpc) {
    res.setHeader("Content-Range", "*/0");
    return res.end("[]");
  }
  // Never simulate successful authentication or any write.
  res.statusCode = 401;
  res.end('{"message":"Synthetic fixture: unsupported operation","code":"fixture_denied"}');
});
server.listen(port, "127.0.0.1", () => console.log("Read-only empty fixture listening on " + port));
