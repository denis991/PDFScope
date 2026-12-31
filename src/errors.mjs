export class PDFScopeError extends Error {
  constructor(message, code, options = {}) {
    super(message, options);
    this.name = "PDFScopeError";
    this.code = code;
  }
}
