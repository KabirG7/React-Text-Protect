// src/ProtectedText.jsx
import React, { useMemo } from "react";
import { jsx } from "react/jsx-runtime";
function generateRandomKey(length = 16) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let key = "";
  for (let i = 0; i < length; i++) {
    key += chars[Math.floor(Math.random() * chars.length)];
  }
  return key;
}
function vigenereEncrypt(text, key) {
  const A = "A".charCodeAt(0);
  const cleanKey = key.toUpperCase();
  let result = "";
  for (let i = 0, j = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (/[a-zA-Z]/.test(text[i])) {
      const isUpper = text[i] === text[i].toUpperCase();
      const base = isUpper ? 65 : 97;
      const shift = cleanKey[j % cleanKey.length].charCodeAt(0) - A;
      const encrypted = String.fromCharCode((c - base + shift) % 26 + base);
      result += encrypted;
      j++;
    } else {
      result += text[i];
    }
  }
  return result;
}
function ProtectedText({ children }) {
  const raw = typeof children === "string" ? children : React.Children.toArray(children).join("");
  const key = useMemo(() => generateRandomKey(), []);
  const encrypted = useMemo(() => vigenereEncrypt(raw, key), [raw, key]);
  return /* @__PURE__ */ jsx(
    "span",
    {
      style: { userSelect: "text" },
      onCopy: (e) => {
        e.preventDefault();
        e.clipboardData.setData("text/plain", encrypted);
      },
      children: raw
    }
  );
}

// src/encode.js
function encodeText(input) {
  if (typeof window !== "undefined" && window.btoa) {
    return window.btoa(unescape(encodeURIComponent(String(input))));
  }
  return Buffer.from(String(input), "utf8").toString("base64");
}

// src/decode.js
function decodeText(encoded) {
  if (typeof window !== "undefined" && window.atob) {
    return decodeURIComponent(escape(window.atob(String(encoded))));
  }
  return Buffer.from(String(encoded), "base64").toString("utf8");
}
export {
  ProtectedText,
  decodeText,
  encodeText
};
