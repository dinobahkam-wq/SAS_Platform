import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
const raw = readFileSync("package-lock.json", "utf8");
const compact = JSON.stringify(JSON.parse(raw));
const sha = createHash("sha256").update(compact).digest("hex");
const size = 3000;
for (let offset = 0; offset < compact.length; offset += size) {
  console.log("SAS_QA_LOCK " + offset + " " + JSON.stringify(compact.slice(offset, offset + size)));
}
console.log("SAS_QA_LOCK_END " + compact.length + " " + sha);
