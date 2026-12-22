<div align="center">
  <img src="docs/images/pdfscope-mark.svg" width="96" height="96" alt="PDFScope mark">

  # PDFScope

  **Look beyond the page. Understand what a PDF contains.**

  A local-first toolkit for inspecting PDF metadata, page properties, embedded resources, annotations, attachments, and signature evidence.

  [English](README.md) · Translations planned: Русский · Español · 한국어 · 日本語 · 中文

  [![Project brief](https://img.shields.io/badge/Explore-Product%20brief-e99aab?style=for-the-badge&labelColor=131619)](docs/PRODUCT.md)
  [![MIT License](https://img.shields.io/badge/License-MIT-4e49ff?style=for-the-badge&labelColor=131619)](LICENSE)
  ![Status](https://img.shields.io/badge/Stage-Design%20phase-687782?style=for-the-badge&labelColor=131619)

  ![PDF inspection](https://img.shields.io/badge/PDF-Inspection-e99aab)
  ![Document structure](https://img.shields.io/badge/Document-Structure-e99aab)
  ![Local first](https://img.shields.io/badge/Processing-Local%20first-e99aab)
</div>

![PDFScope planned workflow](docs/images/pdfscope-workflow.svg)

<p align="center"><sub>Product workflow concept — not a screenshot of a running application.</sub></p>

## What you get

| Document | Resources | Integrity |
| --- | --- | --- |
| Read metadata and page-level properties that are not obvious from the rendered page. | Inventory supported fonts, images, annotations, form fields, and attachments. | Inspect signature fields and report the evidence available for dedicated validation. |

PDFScope is designed for developers and document teams who need to understand a PDF's internal structure without uploading it to a hosted service.

- **Metadata inspection** covers document properties such as title, author, dates, and producer when they are present.
- **Page inspection** reports page count, dimensions, rotation, and other supported properties.
- **Resource inventory** identifies embedded fonts, images, annotations, form fields, and attachments.
- **Signature reporting** exposes signature fields and available cryptographic validation data.
- **Structured output** makes inspection results suitable for later analysis and tooling.

## How it works

1. **Select a local PDF** and validate the input.
2. **Parse the file** through an adapter that isolates the selected PDF library.
3. **Collect supported properties** from the document, pages, and embedded resources.
4. **Report limitations** when the parser encounters unsupported or malformed structures.
5. **Export the result** without uploading the document.

The parser adapter should keep library-specific behavior out of the domain model. This makes it possible to review or replace the parser without rewriting the report logic.

## Quick start

PDFScope is in the design phase. There is no parser-backed executable, package manifest, or inspection command in the repository yet.

To explore the project:

```bash
git clone https://github.com/denis991/PDFScope.git
cd PDFScope
```

| Command | What it does |
| --- | --- |
| `git clone` | Downloads the product and architecture documentation. |
| `cd PDFScope` | Opens the repository locally. |

The first implementation milestone is local metadata and page-property inspection with input and resource limits. A real sample command will be added after the parser and output format are selected.

## Security, signatures, and compliance

PDF files are untrusted input. The implementation must enforce file-size, object-count, memory, and processing-time limits. It must not execute embedded scripts or launch external content. Processing remains local by default, and extracted attachments are not written unless explicitly requested.

A signature field does not prove that a document is trusted or legally valid. Metadata inspection alone also cannot establish PDF/A or PDF/UA conformance; those checks require dedicated validators and a clearly stated validation scope.

## Develop

The proposed architecture separates parsing, inventory, validation, and reporting:

| Component | Responsibility |
| --- | --- |
| Input validation | Check the local input and enforce file and resource limits. |
| Parser adapter | Isolate the selected PDF library behind a stable interface. |
| Inventory modules | Extract metadata, page properties, fonts, images, annotations, forms, and attachments. |
| Signature module | Report signature fields and available cryptographic evidence. |
| Compliance adapters | Integrate dedicated PDF/A or PDF/UA validators when selected. |
| Reporters | Produce structured and readable inspection results. |

Current repository layout:

```text
PDFScope/
├── README.md
├── LICENSE
├── docs/
│   ├── images/
│   │   ├── pdfscope-mark.svg
│   │   └── pdfscope-workflow.svg
│   ├── README.md
│   ├── PRODUCT.md
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT.md
└── src/
    └── .gitkeep
```

Parser selection, supported PDF versions, and validation semantics should be recorded before they become public compatibility promises.

## Project boundaries

PDFScope is an inspection tool, not a PDF editor or converter. It will not claim legal signature validity or PDF/A and PDF/UA conformance from metadata alone, and it will not upload documents by default.

## Documentation

- [Product brief and MVP](docs/PRODUCT.md)
- [Project roadmap](docs/ROADMAP.md)
- [Architecture proposal](docs/ARCHITECTURE.md)
- [Development guide](docs/DEVELOPMENT.md)
- [Documentation index](docs/README.md)

## Contributing

Useful contributions include representative public-domain PDF fixtures, parser-compatibility notes, and reproducible inspection results. Do not attach private documents or sensitive document contents to issues. Describe the document characteristics and the checks you performed instead.

## License

PDFScope is released under the [MIT License](LICENSE).
