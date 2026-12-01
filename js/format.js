const ENTITIES = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function esc(text) {
  return String(text).replace(/[&<>"']/g, (char) => ENTITIES[char]);
}

export function fmt(text) {
  return esc(text)
    .replace(/`([^`]+)`/g, "<code>$1</code>")
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

const KEYWORDS = new Set([
  "abstract", "as", "async", "await", "break", "case", "catch", "class",
  "const", "continue", "default", "else", "enum", "extends", "factory",
  "false", "final", "for", "get", "if", "implements", "import", "in", "is",
  "late", "new", "null", "on", "required", "return", "sealed", "show",
  "static", "super", "switch", "this", "throw", "true", "try", "var", "void",
  "while", "with",
]);

const TOKEN =
  /(\/\/.*$)|('(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*")|(@\w+)|(\b\d+(?:\.\d+)?\b)|(\b[A-Za-z_]\w*\b)/gm;

export function highlight(code) {
  let out = "";
  let last = 0;

  for (const match of code.matchAll(TOKEN)) {
    out += esc(code.slice(last, match.index));
    const [text, comment, string, annotation, number, word] = match;
    const safe = esc(text);

    if (comment) {
      out += `<span class="t-com">${safe}</span>`;
    } else if (string) {
      out += `<span class="t-str">${safe}</span>`;
    } else if (annotation) {
      out += `<span class="t-ann">${safe}</span>`;
    } else if (number) {
      out += `<span class="t-num">${safe}</span>`;
    } else if (word && KEYWORDS.has(word)) {
      out += `<span class="t-kw">${safe}</span>`;
    } else if (word && /^[A-Z]/.test(word)) {
      out += `<span class="t-type">${safe}</span>`;
    } else {
      out += safe;
    }

    last = match.index + text.length;
  }

  return out + esc(code.slice(last));
}
