function safe(value) {
  return String(value ?? "—").replaceAll("|", "\\|").replaceAll("\r", " ").replaceAll("\n", " ");
}

export function toMarkdownReport(report) {
  const metadata = Object.entries(report.metadata).map(([key, value]) => `- ${key}: ${safe(value)}`);
  if (!metadata.length) metadata.push("- No document info dictionary fields were found in the inspected bytes.");
  return [
    "# PDFScope inspection report",
    "",
    `- File: ${safe(report.input.fileName ?? "in-memory buffer")}`,
    `- Size: ${report.input.byteLength} bytes`,
    `- PDF version: ${report.input.pdfVersion}`,
    `- Literal page count: ${report.document.pageCount}`,
    `- Object count: ${report.document.objectCount}`,
    "",
    "## Metadata",
    ...metadata,
    "",
    "## Resource indicators",
    `- Font objects: ${report.resources.fontObjectCount}`,
    `- Image objects: ${report.resources.imageObjectCount}`,
    `- Annotation dictionaries: ${report.document.annotationDictionaryCount}`,
    "",
    "## Active content and document features",
    `- Encrypted: ${report.document.encrypted}`,
    `- JavaScript indicator: ${report.document.hasJavaScript}`,
    `- Embedded files indicator: ${report.document.hasEmbeddedFiles}`,
    `- Signature field indicator: ${report.document.hasSignatures}`,
    `- AcroForm indicator: ${report.document.hasAcroForm}`,
    "",
    "## Warnings",
    ...(report.warnings.length ? report.warnings.map(item => `- ${item}`) : ["- None from the selected literal checks."]),
    "",
    "## Limitations",
    ...report.limitations.map(item => `- ${item}`),
    ""
  ].join("\n");
}
