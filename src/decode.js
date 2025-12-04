
export function decodeText(encoded) {
  if (typeof window !== "undefined" && window.atob) {
    return decodeURIComponent(escape(window.atob(String(encoded))));
  }
  return Buffer.from(String(encoded), "base64").toString("utf8");
}
