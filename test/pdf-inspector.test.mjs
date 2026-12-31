import test from "node:test";
import assert from "node:assert/strict";
import { inspectPdfBuffer } from "../src/pdf-inspector.mjs";

const pdf = Buffer.from(`%PDF-1.7
1 0 obj
<< /Type /Catalog /Lang (en-US) /Metadata 5 0 R /AcroForm 6 0 R >>
endobj
2 0 obj
<< /Type /Page /MediaBox [0 0 612 792] /Annots [] >>
endobj
3 0 obj
<< /Type /Font /Subtype /Type1 >>
endobj
4 0 obj
<< /Type /XObject /Subtype /Image /Width 10 /Height 10 >>
endobj
5 0 obj
<< /Title (Sample \\(report\\)) /Author <FEFF004100640061> /Producer (PDFScope Test) >>
endobj
6 0 obj
<< /JavaScript 7 0 R /EmbeddedFiles 8 0 R /FT /Sig >>
endobj
%%EOF
`, "latin1");

test("extracts PDF version, metadata, page and resource indicators", () => {
  const report = inspectPdfBuffer(pdf);
  assert.equal(report.input.pdfVersion, "1.7");
  assert.equal(report.metadata.title, "Sample (report)");
  assert.equal(report.metadata.author, "Ada");
  assert.equal(report.document.pageCount, 1);
  assert.equal(report.document.hasJavaScript, true);
  assert.equal(report.document.hasEmbeddedFiles, true);
  assert.equal(report.document.hasAcroForm, true);
  assert.equal(report.document.hasSignatures, true);
  assert.equal(report.resources.fontObjectCount, 1);
  assert.equal(report.resources.imageObjectCount, 1);
});

test("rejects malformed, non-PDF and oversized buffers", () => {
  assert.throws(() => inspectPdfBuffer(Buffer.from("not a pdf")), /PDF header/);
  assert.throws(() => inspectPdfBuffer(Buffer.concat([pdf, Buffer.alloc(1024)]), { maxBytes: 1024 }), /exceeds the configured/);
  assert.throws(() => inspectPdfBuffer("text"), /Buffer/);
});

test("reports missing EOF and compressed object-stream limitations", () => {
  const input = Buffer.from("%PDF-1.5\n1 0 obj << /Type /ObjStm >> endobj", "latin1");
  const report = inspectPdfBuffer(input);
  assert.ok(report.warnings.some(item => item.includes("EOF")));
  assert.ok(report.warnings.some(item => item.includes("Object streams")));
});

test("does not claim signature verification or PDF conformance", () => {
  const report = inspectPdfBuffer(pdf);
  assert.ok(report.limitations.some(item => item.includes("not signature verification")));
  assert.ok(report.limitations.some(item => item.includes("does not establish PDF/A")));
});
