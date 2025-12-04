import React, { useMemo } from "react";

// Generate a random Vigenère key
function generateRandomKey(length = 16) {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  let key = "";
  for (let i = 0; i < length; i++) {
    key += chars[Math.floor(Math.random() * chars.length)];
  }
  return key;
}

// Vigenère Encryption
function vigenereEncrypt(text, key) {
  const A = "A".charCodeAt(0);
  const cleanKey = key.toUpperCase();
  let result = "";

  for (let i = 0, j = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);

    // Encrypt only alphabet letters
    if (/[a-zA-Z]/.test(text[i])) {
      const isUpper = text[i] === text[i].toUpperCase();
      const base = isUpper ? 65 : 97;

      const shift = cleanKey[j % cleanKey.length].charCodeAt(0) - A;
      const encrypted =
        String.fromCharCode(((c - base + shift) % 26) + base);

      result += encrypted;
      j++;
    } else {
      result += text[i]; // Keep punctuation & spaces unchanged
    }
  }

  return result;
}

export default function ProtectedText({ children }) {
  const raw =
    typeof children === "string"
      ? children
      : React.Children.toArray(children).join("");

  // Generate random key once
  const key = useMemo(() => generateRandomKey(), []);

  // Encrypt text
  const encrypted = useMemo(() => vigenereEncrypt(raw, key), [raw, key]);

  return (
    <span
      style={{ userSelect: "text" }}
      onCopy={(e) => {
        e.preventDefault();
        // Output ONLY encrypted text — NO key
        e.clipboardData.setData("text/plain", encrypted);
      }}
    >
      {raw}
    </span>
  );
}
