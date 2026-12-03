// Re-encodes the prism's 6-second film loops (public/films/loop/*.mp4) to a light size:
// H.264 main profile, 30 fps at most, no audio, fast start, CRF 31 (about half the weight, same look at
// the 26 rem the prism shows them). A file is replaced only when the new one is smaller.
//   node scripts/reencode-loops.mjs [slug ...]     (needs ffmpeg on the PATH)
import { execFileSync } from "node:child_process";
import { mkdtempSync, readdirSync, renameSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const dir = fileURLToPath(new URL("../public/films/loop/", import.meta.url));
const only = process.argv.slice(2);
const tmp = mkdtempSync(join(tmpdir(), "loops-"));
const CRF = process.env.CRF ?? "31";
let before = 0;
let after = 0;
for (const file of readdirSync(dir).filter((f) => f.endsWith(".mp4") && (only.length === 0 || only.includes(f.replace(".mp4", ""))))) {
  const src = join(dir, file);
  const out = join(tmp, file);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-i", src, "-an", "-r", "30", "-c:v", "libx264", "-preset", "slow", "-crf", CRF, "-profile:v", "main", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]);
  const a = statSync(src).size;
  const b = statSync(out).size;
  before += a;
  if (b < a) {
    renameSync(out, src);
    after += b;
    console.log(`${file}: ${(a / 1024).toFixed(0)} KB -> ${(b / 1024).toFixed(0)} KB`);
  } else {
    after += a;
    console.log(`${file}: kept (${(a / 1024).toFixed(0)} KB, the new one was ${(b / 1024).toFixed(0)} KB)`);
  }
}
console.log(`Total: ${(before / 1048576).toFixed(1)} MB -> ${(after / 1048576).toFixed(1)} MB`);
