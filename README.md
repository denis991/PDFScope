<div align="center">

# PDFScope

**Look inside a PDF before guessing what is wrong with it.**

A local-first inspection toolkit for PDF metadata, page properties, embedded resources, annotations, attachments, and signature evidence.

[![MIT License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
![Project status](https://img.shields.io/badge/status-documentation--first-lightgrey)

English · Russian (planned) · Spanish (planned) · Korean (planned) · Japanese (planned) · Chinese (planned)

</div>

---

## Why PDFScope?

A PDF can look correct on screen and still contain unexpected metadata, missing fonts, large embedded images, attachments, or signature details that are difficult to inspect. The visible page is only one part of the document.

PDFScope is designed to make those internal properties easier to examine without sending the document to a hosted service.

## What it is designed to inspect

| Area | Planned inspection |
|---|---|
| Document metadata | Title, author, dates, producer, and other available properties |
| Pages | Page count, dimensions, rotation, and related properties |
| Embedded resources | Fonts, images, and supported resource details |
| Interactive content | Annotations, form fields, and embedded files |
| Signatures | Signature fields and available cryptographic validation evidence |
| Reports | Structured JSON and readable inspection summaries |

The first usable release should provide a dependable local workflow for metadata and page-property inspection. Additional inventories can follow once parser support and resource limits are established.

## How an inspection should work

1. **Select a local PDF** and validate the input.
2. **Parse through an isolated adapter** that hides the selected library's internal object model.
3. **Collect supported properties** from the document and its pages.
4. **Report limitations** when the parser encounters unsupported or malformed structures.
5. **Export** a structured result without uploading the document.

## Architecture boundaries

| Component | Responsibility |
|---|---|
| Input validation | Check local input and enforce file/resource limits |
| Parser adapter | Isolate the selected PDF library behind a stable interface |
| Inventory modules | Extract metadata, page properties, fonts, images, annotations, forms, and attachments |
| Signature module | Report signature fields and available cryptographic evidence |
| Compliance adapters | Integrate dedicated PDF/A or PDF/UA validators when selected |
| Reporters | Produce structured and readable inspection results |

The parser adapter should keep library-specific behavior out of the domain model. Unsupported structures should be visible in the report rather than silently omitted.

## Security, signatures, and compliance

PDF files are untrusted input. The implementation must enforce file-size, object-count, memory, and processing-time limits. It must not execute embedded scripts or launch external content. Processing stays local by default, and extracted attachments are not written unless the user explicitly requests them.

A signature field is not proof that a document is trusted or legally valid. Likewise, metadata inspection alone cannot establish PDF/A or PDF/UA conformance; those checks require dedicated validators and clearly stated validation scope.

## Project status

<badge color="warning">Documentation-first</badge>

The repository currently contains product and architecture documentation, but no PDF parser, package manifest, executable command, or automated test suite.

The first implementation milestone is local metadata and page-property inspection with input and resource limits. Installation and usage instructions will be added when a working parser-backed vertical slice is available.

## Repository layout

```text
PDFScope/
├── README.md
├── LICENSE
├── docs/
│   ├── README.md
│   ├── PRODUCT.md
│   ├── ARCHITECTURE.md
│   └── DEVELOPMENT.md
└── src/
    └── .gitkeep
```

See [the architecture proposal](docs/ARCHITECTURE.md) for the parser boundary, inventory modules, and safety requirements.

## Documentation

- [Documentation index](docs/README.md)
- [Product brief and MVP](docs/PRODUCT.md)
- [Architecture proposal](docs/ARCHITECTURE.md)
- [Development workflow](docs/DEVELOPMENT.md)

## Contributing

Useful contributions include representative PDF fixtures, parser-compatibility notes, and reproducible reports. Do not include private documents or sensitive document contents in issues. Explain the file characteristics and the validation performed.

## License

PDFScope is released under the [MIT License](LICENSE).
