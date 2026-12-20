# Architecture proposal

## Status
Initial proposal. The repository does not yet contain a PDF parsing implementation.

## Proposed baseline
TypeScript and Node.js with a carefully selected PDF parsing library. Keep the parser behind an adapter so domain modules are not coupled to one library's object model.

## Components
- **Input layer:** validates file type, size, and local input path.
- **Parser adapter:** opens the PDF and exposes supported document structures.
- **Inventory modules:** collect metadata, fonts, images, annotations, and attachments.
- **Signature module:** reports signature fields and available cryptographic validation data.
- **Compliance adapters:** integrate dedicated validators where appropriate.
- **Reporters:** export JSON and human-readable summaries.

## Security and integrity requirements
- Treat every PDF as untrusted input.
- Enforce file-size, object-count, memory, and processing-time limits.
- Do not execute embedded scripts or launch external content.
- Avoid writing extracted attachments unless the user explicitly requests it.
- Keep processing local by default and avoid logging document contents.
- Preserve evidence needed to explain inspection results.

## Risks
- PDF is complex and parser support varies; unsupported structures must be reported.
- Signature presence is not equivalent to a valid or trusted signature.
- PDF/A and PDF/UA conformance require dedicated validation; metadata inspection alone is insufficient.
- Malformed files can be resource-intensive or exploit parser defects.

## Decision records
Record parser selection, supported PDF versions, and validation semantics as ADRs in this directory.
