import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import path from "node:path";
import { craftVideos } from "@/lib/videos";

// Browsers abort range requests constantly (seeking, pausing). Destroy the file stream when that happens,
// otherwise Node pushes into a closed controller and throws an uncaught ERR_INVALID_STATE.
function toWeb(filePath: string, signal: AbortSignal, opts?: { start: number; end: number }) {
  const file = createReadStream(filePath, opts);
  signal.addEventListener("abort", () => file.destroy(), { once: true });
  return new ReadableStream({
    start(controller) {
      file.on("data", (chunk) => {
        try {
          controller.enqueue(new Uint8Array(chunk as Buffer));
        } catch {
          file.destroy();
        }
      });
      file.on("end", () => {
        try {
          controller.close();
        } catch {}
      });
      file.on("error", () => {
        try {
          controller.error(new Error("read failed"));
        } catch {}
      });
    },
    cancel() {
      file.destroy();
    },
  });
}

const VIDEOS_DIR = path.join(process.cwd(), "src", "assets", "Vertical Videos");
const VIDEO_MAP = new Map(craftVideos.map((v) => [v.id, v.file]));

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const file = VIDEO_MAP.get(id);
  if (!file) return new Response("Not found", { status: 404 });

  const filePath = path.join(VIDEOS_DIR, file);
  let size: number;
  try {
    size = (await stat(filePath)).size;
  } catch {
    return new Response("Not found", { status: 404 });
  }

  const range = req.headers.get("range");
  if (range) {
    const match = /^bytes=(\d*)-(\d*)$/.exec(range.trim());
    if (!match) return new Response("Range Not Satisfiable", { status: 416 });

    const start = match[1] ? Number(match[1]) : 0;
    const end = match[2] ? Math.min(Number(match[2]), size - 1) : size - 1;
    if (start >= size || start > end) {
      return new Response("Range Not Satisfiable", {
        status: 416,
        headers: { "Content-Range": `bytes */${size}` },
      });
    }

    const stream = toWeb(filePath, req.signal, { start, end });
    return new Response(stream, {
      status: 206,
      headers: {
        "Content-Type": "video/mp4",
        "Content-Range": `bytes ${start}-${end}/${size}`,
        "Content-Length": String(end - start + 1),
        "Accept-Ranges": "bytes",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  }

  const stream = toWeb(filePath, req.signal);
  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "video/mp4",
      "Content-Length": String(size),
      "Accept-Ranges": "bytes",
      "Cache-Control": "public, max-age=31536000, immutable",
    },
  });
}
