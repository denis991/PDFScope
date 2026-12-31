import { constants } from "node:fs";
import { lstat, open } from "node:fs/promises";
import { PDFScopeError } from "./errors.mjs";
import { inspectPdfBuffer } from "./pdf-inspector.mjs";

async function readBounded(handle, maxBytes) {
  const chunks = [];
  let total = 0;
  const chunkSize = 64 * 1024;
  while (true) {
    const chunk = Buffer.allocUnsafe(Math.min(chunkSize, maxBytes + 1 - total));
    if (chunk.length === 0) throw new PDFScopeError("PDF exceeds the configured byte limit.", "FILE_TOO_LARGE");
    const { bytesRead } = await handle.read(chunk, 0, chunk.length, total);
    if (bytesRead === 0) break;
    total += bytesRead;
    if (total > maxBytes) throw new PDFScopeError("PDF exceeds the configured byte limit.", "FILE_TOO_LARGE");
    chunks.push(chunk.subarray(0, bytesRead));
  }
  return Buffer.concat(chunks, total);
}

export async function inspectPdfFile(path, { maxBytes = 20 * 1024 * 1024 } = {}) {
  if (typeof path !== "string" || path.trim() === "") throw new PDFScopeError("A local file path is required.", "PATH_REQUIRED");
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1024 || maxBytes > 100 * 1024 * 1024) {
    throw new PDFScopeError("maxBytes must be between 1024 and 104857600.", "INVALID_LIMIT");
  }
  const info = await lstat(path);
  if (info.isSymbolicLink() || !info.isFile()) throw new PDFScopeError("Input must be a regular local file, not a symlink or directory.", "INVALID_FILE_TYPE");
  if (info.size > maxBytes) throw new PDFScopeError(`PDF exceeds the configured ${maxBytes}-byte limit.`, "FILE_TOO_LARGE");

  let handle;
  try {
    handle = await open(path, constants.O_RDONLY | (constants.O_NOFOLLOW ?? 0));
    const actual = await handle.stat();
    if (!actual.isFile() || actual.size > maxBytes) throw new PDFScopeError("Input changed or exceeds the configured file limit.", "FILE_TOO_LARGE");
    const buffer = await readBounded(handle, maxBytes);
    const report = inspectPdfBuffer(buffer, { maxBytes });
    return { ...report, input: { ...report.input, fileName: path.split(/[\\/]/).pop() } };
  } finally {
    await handle?.close();
  }
}
