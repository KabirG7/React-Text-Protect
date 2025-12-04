import React, { useMemo, useState, useEffect } from "react";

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

    if (/[a-zA-Z]/.test(text[i])) {
      const isUpper = text[i] === text[i].toUpperCase();
      const base = isUpper ? 65 : 97;

      const shift = cleanKey[j % cleanKey.length].charCodeAt(0) - A;
      const encrypted =
        String.fromCharCode(((c - base + shift) % 26) + base);

      result += encrypted;
      j++;
    } else {
      result += text[i];
    }
  }

  return result;
}

// Detect DevTools
function useDevToolsDetector() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const threshold = 160;
    const check = () => {
      const widthThreshold = window.outerWidth - window.innerWidth > threshold;
      const heightThreshold = window.outerHeight - window.innerHeight > threshold;
      
      if (widthThreshold || heightThreshold) {
        setIsOpen(true);
      } else {
        setIsOpen(false);
      }
    };

    check();
    window.addEventListener('resize', check);
    
    const interval = setInterval(check, 500);

    return () => {
      window.removeEventListener('resize', check);
      clearInterval(interval);
    };
  }, []);

  return isOpen;
}

export default function ProtectedText({ children, userId = "USER", showWatermark = true }) {
  const raw =
    typeof children === "string"
      ? children
      : React.Children.toArray(children).join("");

  const key = useMemo(() => generateRandomKey(), []);
  const encrypted = useMemo(() => vigenereEncrypt(raw, key), [raw, key]);
  const devToolsOpen = useDevToolsDetector();

  const timestamp = useMemo(() => new Date().toLocaleString(), []);

  return (
    <span
      style={{
        position: "relative",
        userSelect: "text",
        display: "inline-block"
      }}
      onCopy={(e) => {
        e.preventDefault();
        e.clipboardData.setData("text/plain", encrypted);
      }}
    >
      <span data-content={btoa(raw).split('').reverse().join('')}>
        {raw}
      </span>
      
      {showWatermark && (
        <span
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%) rotate(-45deg)",
            fontSize: "12px",
            color: "rgba(0, 0, 0, 0.08)",
            pointerEvents: "none",
            whiteSpace: "nowrap",
            userSelect: "none",
            fontWeight: "bold",
            letterSpacing: "2px"
          }}
        >
          {userId} • {timestamp}
        </span>
      )}

      {devToolsOpen && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.95)",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 999999,
            fontSize: "24px",
            fontWeight: "bold"
          }}
        >
          ⚠️ Developer Tools Detected - Content Hidden
        </div>
      )}
    </span>
  );
}