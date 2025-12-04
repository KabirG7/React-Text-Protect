var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// src/index.js
var src_exports = {};
__export(src_exports, {
  ProtectedText: () => ProtectedText,
  decodeText: () => decodeText,
  encodeText: () => encodeText
});
module.exports = __toCommonJS(src_exports);

// src/ProtectedText.jsx
var import_react = __toESM(require("react"));
var import_jsx_runtime = require("react/jsx-runtime");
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
  const raw = typeof children === "string" ? children : import_react.default.Children.toArray(children).join("");
  const key = (0, import_react.useMemo)(() => generateRandomKey(), []);
  const encrypted = (0, import_react.useMemo)(() => vigenereEncrypt(raw, key), [raw, key]);
  return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(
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
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  ProtectedText,
  decodeText,
  encodeText
});
