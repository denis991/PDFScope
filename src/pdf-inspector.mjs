import { PDFScopeError } from "./errors.mjs";
import { extractMetadata } from "./pdf-metadata.mjs";

const DEFAULT_MAX_BYTES = 20 * 1024 * 1024;

function countMatches(source, expression) {
  return [...source.matchAll(expression)].length;
}

export function inspectPdfBuffer(buffer, { maxBytes = DEFAULT_MAX_BYTES } = {}) {
  if (!Buffer.isBuffer(buffer)) throw new PDFScopeError("PDF input must be a Buffer.", "INVALID_INPUT");
  if (!Number.isSafeInteger(maxBytes) || maxBytes < 1024 || maxBytes > 100 * 1024 * 1024) {
    throw new PDFScopeError("maxBytes must be between 1024 and 104857600.", "INVALID_LIMIT");
  }
  if (buffer.length > maxBytes) throw new PDFScopeError(`PDF exceeds the configured ${maxBytes}-byte limit.`, "FILE_TOO_LARGE");
  const header = buffer.subarray(0, Math.min(buffer.length, 1024)).toString("latin1");
  const versionMatch = /%PDF-(1\.[0-7]|2\.0)/.exec(header);
  if (!versionMatch) throw new PDFScopeError("Input does not contain a supported PDF header.", "INVALID_PDF");

  const source = buffer.toString("latin1");
  const pageCount = countMatches(source, /\/Type\s*\/Page(?!s)\b/g);
  const objectCount = countMatches(source, /\b\d+\s+\d+\s+obj\b/g);
  const metadata = extractMetadata(source);
  const warnings = [];
  if (!source.slice(-2048).includes("%%EOF")) warnings.push("The expected %%EOF marker was not found near the end of the file.");
  if (/\/ObjStm\b/.test(source)) warnings.push("Object streams are present; literal token counts may omit compressed objects.");
  if (pageCount === 0 && objectCount > 0) warnings.push("No uncompressed /Type /Page objects were found; page count may be unavailable for this file.");
  if (/\/Encrypt\b/.test(source)) warnings.push("The document appears to be encrypted; this inspector does not decrypt PDF content.");

  const language = /\/Lang\s*\(((?:\\.|[^)])*)\)/s.exec(source)?.[1] ?? null;
  const pages = [...source.matchAll(/\/MediaBox\s*\[\s*(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s+(-?\d+(?:\.\d+)?)\s*\]/g)]
    .slice(0, 1000)
    .map(match => ({
      widthPoints: Number(match[3]) - Number(match[1]),
      heightPoints: Number(match[4]) - Number(match[2])
    }));

  return {
    format: "pdfscope-report",
    version: 1,
    input: { byteLength: buffer.length, pdfVersion: versionMatch[1] },
    metadata,
    document: {
      pageCount,
      pageCountMethod: "literal /Type /Page object scan; compressed object streams may be omitted",
      objectCount,
      language,
      encrypted: /\/Encrypt\b/.test(source),
      hasMetadataStream: /\/Metadata\b/.test(source),
      hasAcroForm: /\/AcroForm\b/.test(source),
      hasSignatures: /\/Type\s*\/Sig\b|\/FT\s*\/Sig\b/.test(source),
      hasJavaScript: /\/JavaScript\b|\/JS\b/.test(source),
      hasEmbeddedFiles: /\/EmbeddedFiles\b|\/Type\s*\/EmbeddedFile\b/.test(source),
      annotationDictionaryCount: countMatches(source, /\/Annots\b/g)
    },
    resources: {
      fontObjectCount: countMatches(source, /\/Type\s*\/Font\b/g),
      imageObjectCount: countMatches(source, /\/Subtype\s*\/Image\b/g),
      mediaBoxCount: pages.length,
      sampledPageSizes: pages.slice(0, 20)
    },
    warnings,
    limitations: [
      "This first implementation performs bounded literal-object inspection, not full PDF parsing.",
      "Compressed object streams may hide pages, metadata, or resource objects from literal scans.",
      "Signature presence is not signature verification or a trust/legal determination.",
      "Metadata inspection does not establish PDF/A or PDF/UA conformance."
    ]
  };
}
