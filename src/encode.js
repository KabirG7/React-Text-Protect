export function encodeText(input) {
  if (typeof window !== "undefined" && window.btoa) {
    return window.btoa(unescape(encodeURIComponent(String(input))));
  }
  return Buffer.from(String(input), "utf8").toString("base64");
}

