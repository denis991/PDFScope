# PDFScope

> Explore the structure and integrity of PDF documents.

PDFScope is a technical inspection toolkit for examining PDF structure, metadata, embedded resources, annotations, attachments, signatures, and selected archival or accessibility properties.

[Product brief](docs/PRODUCT.md) · [Architecture](docs/ARCHITECTURE.md) · [Development guide](docs/DEVELOPMENT.md)

## Project status

**Early development — documentation and project boundaries are being established.**

The capabilities described here define the intended direction and initial MVP. They are not claims that those features are already implemented.

## Why PDFScope exists

PDF problems can be difficult to diagnose because visible pages do not reveal embedded fonts, object structure, metadata inconsistencies, attachments, or signature details.

## Planned capabilities

- Read document metadata and page-level properties.
- Inventory embedded fonts and image resources.
- List annotations, form fields, and embedded files.
- Inspect signature presence and expose verifiable signature metadata.
- Generate structured JSON and readable inspection reports.

## Design principles

- Local-first processing: documents remain on the user's machine by default.
- Safe parsing: treat every input as untrusted and enforce resource limits.
- Evidence over assumptions: distinguish extracted facts from validation conclusions.
- Honest compliance reporting: identify checks that require dedicated validators.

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
    └── (implementation)
```

The repository starts documentation-first. Source modules and runnable commands will be added with the first implementation milestone.

## Getting started

There is no runnable application yet. See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for the planned toolchain and implementation workflow. Verified install and run commands will be added with the executable baseline.

## License

This project is licensed under the [MIT License](LICENSE).
