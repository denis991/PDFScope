# Project roadmap — PDFScope

**Repository:** [denis991/PDFScope](https://github.com/denis991/PDFScope)  
**Current stage:** Documentation-first design. No PDF parser or inspection command is committed.

## Product goal

Help developers and document teams understand PDF internals through local inspection of metadata, pages, resources, annotations, attachments, and verifiable signature data.

## Roadmap

### P0 — Select a safe parser boundary

- Compare maintained PDF parsers for license, security track record, supported versions, metadata coverage, object access, and signature data.
- Isolate the chosen library behind an adapter.
- Define supported file sizes, object counts, memory use, processing time, and cancellation behavior.
- Keep document contents local by default.

**Exit criteria:** parser choice and supported PDF baseline are documented; untrusted-file and resource policies have tests or explicit implementation tasks.

### P1 — Build local metadata and page inspection

- Validate file input and size before parsing.
- Extract document metadata, page count, dimensions, and rotation.
- Preserve the difference between absent, empty, unsupported, and malformed properties.
- Emit stable structured JSON and readable output.

**Exit criteria:** fixtures cover normal files, missing metadata, multi-page documents, malformed inputs, and enforced resource limits.

### P1 — Inventory embedded resources

- Add fonts, images, annotations, form fields, and attachment inventories behind separate modules.
- Never execute embedded scripts or launch external content.
- Do not write extracted attachments unless the user explicitly requests an export operation.
- Identify encrypted or unsupported structures clearly.

**Exit criteria:** each inventory module has representative fixtures and resource limits.

### P1 — Report signatures and compliance evidence honestly

- Detect signature fields and collect verifiable cryptographic metadata.
- Distinguish signature presence, cryptographic verification, certificate trust, and legal validity.
- Integrate dedicated PDF/A or PDF/UA validators only after selecting and documenting their exact scope.
- Do not infer compliance from metadata alone.

**Exit criteria:** reports clearly separate extracted facts, cryptographic check results, and checks not performed.

### P2 — Package and maintain

- Add a CLI and stable JSON schema.
- Add security regression fixtures for malformed and resource-heavy PDFs.
- Add CI and release packaging after the parser-backed workflow is stable.
- Document supported PDF versions and compatibility.

## Non-goals

- No PDF editor or converter.
- No legal determination of signature validity.
- No PDF/A or PDF/UA guarantee from metadata inspection alone.
- No automatic upload of documents to a third-party service.

## Next execution milestone

Deliver local metadata and page-property inspection with input validation and strict resource limits.
