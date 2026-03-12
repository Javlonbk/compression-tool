import fs from 'fs';
import {
    frequencyMap,
    buildHuffmanTree,
    generateCodes,
    encode,
    bitsToBuffer,
    formatSize,
    calculateCompressionRatio
} from './utils.js';

export interface CompressionStats {
    originalSize: number;
    compressedSize: number;
    compressionRatio: string;
    originalSizeFormatted: string;
    compressedSizeFormatted: string;
}

/**
 * Compress a file using Huffman coding
 * @param inputFile - Path to input file
 * @param outputFile - Path to output file
 * @returns Compression statistics
 * @throws Error if file operations fail
 */
export function compress(inputFile: string, outputFile: string): CompressionStats {
    if (!fs.existsSync(inputFile)) {
        throw new Error(`Input file not found: ${inputFile}`);
    }

    const text = fs.readFileSync(inputFile, "utf8");

    if (text.length === 0) {
        throw new Error("Cannot compress empty file");
    }

    const freqMap = frequencyMap(text);
    const tree = buildHuffmanTree(freqMap);
    const codes = generateCodes(tree);

    const bits = encode(text, codes);
    const dataBuffer = bitsToBuffer(bits);

    const header = JSON.stringify({
        freq: Object.fromEntries(freqMap),
        length: bits.length
    });

    const headerBuffer = Buffer.from(header);

    const headerLengthBuffer = Buffer.alloc(4);
    headerLengthBuffer.writeUInt32BE(headerBuffer.length);

    const finalBuffer = Buffer.concat([
        headerLengthBuffer,
        headerBuffer,
        dataBuffer
    ]);

    fs.writeFileSync(outputFile, finalBuffer);

    const originalSize = Buffer.byteLength(text, 'utf8');
    const compressedSize = finalBuffer.length;

    return {
        originalSize,
        compressedSize,
        compressionRatio: calculateCompressionRatio(originalSize, compressedSize),
        originalSizeFormatted: formatSize(originalSize),
        compressedSizeFormatted: formatSize(compressedSize)
    };
}
