# Huffman Compression Tool

Simple file compression using Huffman coding algorithm. Written in TypeScript with full type safety.

## Installation

```bash
git clone https://github.com/Javlonbk/compression-tool.git
cd compression-tool
npm install
npm run build
```

## Usage

**Compress:**
```bash
node index.js encode test.txt output.huff
```

**Decompress:**
```bash
node index.js decode output.huff restored.txt
```

**Help:**
```bash
node index.js help
```

## Example Output

```
Compressing: test.txt
Please wait...

✓ Compression successful!

Statistics:
  Original size:    3.21 MB
  Compressed size:  1.83 MB
  Space saved:      42.99%

Output file: compressed.huff
```

## Development

```bash
npm run build      # Compile TypeScript
npm run dev        # Watch mode
npm run clean      # Remove build files
```

## How It Works

Huffman coding analyzes character frequency and assigns shorter codes to common characters. More frequent characters get shorter codes, less frequent ones get longer codes.

## Project Structure

```
compression-tool/
├── src/
│   ├── lib/
│   │   ├── huffmanTree.ts      # Tree node types
│   │   ├── priorityQueue.ts    # Priority queue
│   │   ├── utils.ts            # Encoding/decoding utilities
│   │   ├── compression.ts      # Compression logic
│   │   └── decompression.ts    # Decompression logic
│   └── cli.ts                  # CLI interface
├── dist/                       # Compiled JavaScript
├── index.js                    # Entry point
├── tsconfig.json               # TypeScript config
└── package.json
```

## Notes

- Works best on text files
- Typical compression: 30-60% size reduction
- Loads entire file into memory
- For very large files, consider splitting them first

## License

ISC - See LICENSE file