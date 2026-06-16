import { serve } from "bun";
import { readFileSync, existsSync } from "fs";
import { join, extname } from "path";

const ROOT = "/Users/eunjeelee/Downloads/claude-figma";

const MIME: Record<string, string> = {
  ".html": "text/html; charset=utf-8",
  ".css":  "text/css; charset=utf-8",
  ".js":   "text/javascript; charset=utf-8",
  ".svg":  "image/svg+xml",
  ".png":  "image/png",
};

serve({
  port: 3030,
  fetch(req) {
    const url = new URL(req.url);
    let path = url.pathname === "/" ? "/tab-preview.html" : url.pathname;
    const filePath = join(ROOT, path);
    if (!existsSync(filePath)) {
      return new Response("Not Found", { status: 404 });
    }
    const ext = extname(filePath);
    const mime = MIME[ext] ?? "application/octet-stream";
    return new Response(readFileSync(filePath), {
      headers: { "Content-Type": mime },
    });
  },
});

console.log("Tab Preview running at http://localhost:3030");
