import { existsSync, statSync } from "node:fs";
import { join, resolve } from "node:path";

const outDir = resolve(process.cwd(), "out");
const port = Number(process.env.PORT || 4178);

function resolveFile(pathname) {
  const clean = decodeURIComponent(pathname).replace(/^\/+/, "");
  const candidates = [
    join(outDir, clean),
    join(outDir, clean, "index.html"),
    join(outDir, `${clean}.html`),
  ];
  for (const candidate of candidates) {
    if (!candidate.startsWith(outDir)) continue;
    if (existsSync(candidate) && statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

const server = Bun.serve({
  port,
  hostname: "127.0.0.1",
  fetch(req) {
    const url = new URL(req.url);
    const filePath = resolveFile(url.pathname);
    if (!filePath) {
      return new Response("Not Found", { status: 404 });
    }
    return new Response(Bun.file(filePath));
  },
});

console.log(`Serving out/ on http://127.0.0.1:${server.port}/`);
