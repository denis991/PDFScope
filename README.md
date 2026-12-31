<div align="center">
  <img src="docs/images/pdfscope-mark.svg" width="96" height="96" alt="PDFScope mark">

  # PDFScope

  **Inspect PDF bytes locally. Understand the structure and limitations.**

  A bounded Node.js inspector for basic metadata, page, resource, and document-feature indicators.

  [Product brief](docs/PRODUCT.md) · [Architecture](docs/ARCHITECTURE.md) · [Roadmap](docs/ROADMAP.md)
</div>

## Implemented in the first MVP

- Local-only file inspection with regular-file checks and symlink rejection.
- 20 MiB default size limit, configurable up to 100 MiB, enforced while reading.
- PDF header and version validation.
- Basic Info dictionary extraction for title, author, subject, creator, producer, and dates.
- Literal scans for page objects, object count, MediaBox dimensions, fonts, image XObjects, annotations, AcroForm, embedded-file indicators, JavaScript indicators, signatures, metadata streams, and encryption.
- JSON and Markdown reports with warnings and explicit parsing limitations.
- Unit tests using synthetic PDF fixtures and temporary local files.

## Quick start

Requirements: Node.js 22 or newer. No runtime dependencies are required.

```bash
git clone https://github.com/denis991/PDFScope.git
cd PDFScope
npm test
npm run check
```

Inspect a local file:

```bash
node src/cli.mjs inspect ./sample.pdf
node src/cli.mjs inspect ./sample.pdf --format md --out report.md
node src/cli.mjs inspect ./sample.pdf --max-bytes 52428800
```

## Important parser limitations

This first version performs bounded literal-object inspection, not complete PDF parsing. Compressed object streams can hide pages and resources from literal scans. Page counts and resource totals may therefore be incomplete for modern or object-stream-heavy documents.

PDFScope does not:
- execute embedded JavaScript;
- extract or write attachments;
- decrypt encrypted PDFs;
- verify digital signatures or trust chains;
- establish PDF/A or PDF/UA conformance;
- upload the input document to any service.

The presence of a signature field is not proof of a valid or trusted signature. Use a dedicated parser and validator for deeper analysis.

## Development

See [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md) for runtime, tests, and resource boundaries.

## License

MIT. See [LICENSE](LICENSE).
