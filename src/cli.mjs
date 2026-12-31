#!/usr/bin/env node
import { writeFile } from "node:fs/promises";
import { inspectPdfFile } from "./pdf-file.mjs";
import { toMarkdownReport } from "./report.mjs";

function usage() {
  console.log(`PDFScope — local bounded PDF inspection

Usage:
  pdfscope inspect <local-file.pdf> [--max-bytes 20971520] [--format json|md] [--out file]

Input is processed locally. The first implementation does not execute PDF scripts,
extract attachments, decrypt documents, or verify digital signatures.
`);
}

async function main(args) {
  if (!args.length || args.includes("--help") || args.includes("-h")) return usage();
  if (args[0] !== "inspect" || !args[1]) throw new Error("Use: pdfscope inspect <local-file.pdf>");
  const maxIndex = args.indexOf("--max-bytes");
  const maxBytes = maxIndex >= 0 ? Number(args[maxIndex + 1]) : 20 * 1024 * 1024;
  const formatIndex = args.indexOf("--format");
  const format = formatIndex >= 0 ? args[formatIndex + 1] : "json";
  if (!["json", "md"].includes(format)) throw new Error("--format must be json or md");
  const report = await inspectPdfFile(args[1], { maxBytes });
  const output = format === "md" ? toMarkdownReport(report) : JSON.stringify(report, null, 2) + "\n";
  const outIndex = args.indexOf("--out");
  if (outIndex >= 0) {
    if (!args[outIndex + 1]) throw new Error("--out needs a file path");
    await writeFile(args[outIndex + 1], output, { encoding: "utf8", mode: "0o600" });
  } else process.stdout.write(output);
}

main(process.argv.slice(2)).catch(error => {
  console.error(`PDFScope: ${error.message}`);
  process.exitCode = 1;
});
