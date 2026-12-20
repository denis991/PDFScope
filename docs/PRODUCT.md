# Product brief

## Summary
PDFScope is a technical inspection toolkit for examining PDF structure, metadata, embedded resources, annotations, attachments, signatures, and selected archival or accessibility properties.

## Problem
PDF problems can be difficult to diagnose because visible pages do not reveal embedded fonts, object structure, metadata inconsistencies, attachments, or signature details.

## Intended users
- Developers building document workflows
- Document engineering and QA teams
- Digital preservation and compliance practitioners

## MVP
- Read document metadata and page-level properties.
- Inventory embedded fonts and image resources.
- List annotations, form fields, and embedded files.
- Inspect signature presence and expose verifiable signature metadata.
- Generate structured JSON and readable inspection reports.

## Non-goals
- A PDF editor or converter.
- A legal determination of signature validity.
- A guarantee of PDF/A or PDF/UA conformance without dedicated validators.
- Uploading documents to a third-party service.

## Acceptance criteria
- Process documents locally by default.
- Validate file type and enforce configurable size/resource limits.
- Clearly distinguish extracted facts, unsupported structures, and validation results.
- Signature reporting does not imply trust or legal validity.
- Include realistic fixtures and reproducible inspection output.
