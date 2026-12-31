import test from "node:test";
import assert from "node:assert/strict";
import { mkdtemp, writeFile, symlink, rm } from "node:fs/promises";
import { join } from "node:path";
import { tmpdir } from "node:os";
import { inspectPdfFile } from "../src/pdf-file.mjs";

test("inspects regular local files and rejects symlinks", async () => {
  const dir = await mkdtemp(join(tmpdir(), "pdfscope-"));
  const file = join(dir, "sample.pdf");
  const link = join(dir, "linked.pdf");
  try {
    await writeFile(file, "%PDF-1.4\n%%EOF");
    const report = await inspectPdfFile(file);
    assert.equal(report.input.fileName, "sample.pdf");
    await symlink(file, link);
    await assert.rejects(() => inspectPdfFile(link), /regular local file/);
  } finally {
    await rm(dir, { recursive: true, force: true });
  }
});
