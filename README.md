# react-text-protect

A React component that displays normal text but outputs Vigenère-encrypted gibberish when copied to clipboard.

## Installation
```bash
npm install react-text-protect
```

## Usage
```jsx
import ProtectedText from "react-text-protect";

function ExamQuestion() {
  return (
    <ProtectedText>
      What is the capital of France?
    </ProtectedText>
  );
}
```

When users copy the text above and paste it, they'll get:
```
Xibw lv wkh fdsxwdo ri Iudqfh?
```

## How It Works

- Displays readable text normally in the browser
- Intercepts `onCopy` events and replaces clipboard content with encrypted text
- Uses Vigenère cipher with a randomly generated key
- The encryption key is generated on component mount and never exposed

## Limitations

**This is a UX deterrent, not a security solution.**

- ❌ Can be bypassed via browser DevTools (copy from DOM inspector)
- ❌ Can be bypassed via screenshots + OCR
- ❌ Does not prevent web scrapers (they read the DOM directly)
- ❌ Only encrypts alphabetic characters (A-Z, a-z)

**Good for:**
- Discouraging casual copying during timed exams
- Adding friction to copy-paste workflows
- Making quick content sharing slightly harder

**Not good for:**
- Preventing determined users
- Stopping automated scrapers
- Actual security requirements

## Accessibility

✅ **Fully accessible** - Screen readers read the original text from the DOM, not the clipboard. Text remains selectable and navigable.

## API
```jsx
<ProtectedText>
  {children} // string or React nodes
</ProtectedText>
```

## License

MIT

## Contributing

Issues and pull requests welcome at [GitHub](https://github.com/KabirG7/React-Text-Protect).