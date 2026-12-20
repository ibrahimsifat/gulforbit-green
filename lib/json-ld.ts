export function jsonLdScriptValue(value: unknown) {
  return JSON.stringify(value)
    .replace(/&/g, "\\u0026")
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * Copy in the data files is written with inline markdown (`**bold**`,
 * `[label](/path)`) because it is also rendered on the page. Structured data
 * has no markdown - passing it through verbatim puts literal
 * `[welder supply](/services/welder-supply)` into the rich result.
 *
 * Stripping here rather than at each call site keeps every page type that
 * emits schema from page copy correct by default.
 */
export function stripInlineMarkdown(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/\*\*([^*]+)\*\*/g, "$1");
}
