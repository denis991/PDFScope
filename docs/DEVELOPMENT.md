# Development guide

## Runtime

PDFScope uses native Node.js 22+ ESM modules and built-in file APIs. The initial local inspector has no external runtime dependencies.

## Validate

```bash
npm test
npm run check
```

## Inspect a local file

```bash
node src/cli.mjs inspect ./sample.pdf
node src/cli.mjs inspect ./sample.pdf --format md --out report.md
node src/cli.mjs inspect ./sample.pdf --max-bytes 52428800
```

## Input and resource limits

- Input is a caller-supplied local path; there is no upload or remote fetch path.
- Symlinks and non-regular files are rejected.
- The default maximum input size is 20 MiB; the configurable limit must remain between 1 KiB and 100 MiB.
- The file is opened without following symlinks where the platform supports O_NOFOLLOW and read in bounded chunks.
- The parser scans at most the accepted input size and caps sampled page dimensions and metadata extraction.
- Embedded scripts are not executed and attachments are not extracted.

## Parsing limitations

The current scanner inspects literal PDF objects and tokens. It is not a full parser; compressed object streams can hide page/resource entries. Signature presence is not signature verification. Metadata inspection does not establish PDF/A or PDF/UA conformance.
