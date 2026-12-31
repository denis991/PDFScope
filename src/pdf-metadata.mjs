function decodeLiteral(value) {
  return value
    .replace(/\\([nrtbf()\\])/g, (_, char) => ({
      n: "\n", r: "\r", t: "\t", b: "\b", f: "\f",
      "(": "(", ")": ")", "\\": "\\"
    })[char] ?? char)
    .replace(/\\([0-7]{1,3})/g, (_, octal) => String.fromCharCode(parseInt(octal, 8)))
    .replace(/\\\r?\n/g, "");
}

function decodeHex(value) {
  const clean = value.replace(/\s+/g, "");
  const bytes = Buffer.from(clean.length % 2 ? clean + "0" : clean, "hex");
  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    const words = [];
    for (let index = 2; index + 1 < bytes.length; index += 2) words.push(bytes.readUInt16BE(index));
    return words.map(code => String.fromCharCode(code)).join("");
  }
  return bytes.toString("latin1");
}

export function extractPdfString(source, key) {
  const name = String(key);
  const literalPattern = new RegExp("/" + name + "\\s*\\(((?:\\\\.|[^\\\\)])*)\\)", "s");
  const literal = literalPattern.exec(source);
  if (literal) return decodeLiteral(literal[1].slice(0, 16384));
  const hexPattern = new RegExp("/" + name + "\\s*<([0-9A-Fa-f\\s]+)>");
  const hex = hexPattern.exec(source);
  return hex ? decodeHex(hex[1].slice(0, 32768)) : null;
}

export function extractMetadata(source) {
  const fields = ["Title", "Author", "Subject", "Creator", "Producer", "CreationDate", "ModDate"];
  return Object.fromEntries(
    fields.map(field => [field[0].toLowerCase() + field.slice(1), extractPdfString(source, field)])
      .filter(([, value]) => value !== null)
  );
}
