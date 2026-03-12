import fs from 'fs';
import {
    buildHuffmanTree,
    decode,
    bufferToBits,
    formatSize
} from './utils.js';

export interface DecompressionStats {
    compressedSize: number;
    decompressedSize: number;
    compressedSizeFormatted: string;
    decompressedSizeFormatted: string;
}

interface CompressedHeader {
    freq: Record<string, number>;
    length: number;
}

/**
 * Decompress a Huffman-encoded file
 * @param inputFile - Path to compressed file
 * @param outputFile - Path to output file
 * @returns Decompression statistics
 */
export function decompress(inputFile: string, outputFile: string): DecompressionStats {
    if (!fs.existsSync(inputFile)) {
        throw new Error(`Input file not found: ${inputFile}`);
    }

    const file = fs.readFileSync(inputFile);

    if (file.length < 4) {
        throw new Error("Invalid compressed file: too small");
    }

    try {
        const headerLength = file.readUInt32BE(0);

        if (headerLength + 4 > file.length) {
            throw new Error("Invalid compressed file: corrupted header");
        }

        const headerStart = 4;
        const headerEnd = 4 + headerLength;
        const header: CompressedHeader = JSON.parse(file.slice(headerStart, headerEnd).toString());

        if (!header.freq || !header.length) {
            throw new Error("Invalid compressed file: missing header data");
        }

        const dataBuffer = file.slice(headerEnd);

        const freqMap = new Map(Object.entries(header.freq));
        const tree = buildHuffmanTree(freqMap);

        let bits = bufferToBits(dataBuffer);
        bits = bits.slice(0, header.length);

        const decoded = decode(bits, tree);

        fs.writeFileSync(outputFile, decoded, "utf8");

        const compressedSize = file.length;
        const decompressedSize = Buffer.byteLength(decoded, 'utf8');

        return {
            compressedSize,
            decompressedSize,
            compressedSizeFormatted: formatSize(compressedSize),
            decompressedSizeFormatted: formatSize(decompressedSize)
        };
    } catch (error) {
        if (error instanceof SyntaxError) {
            throw new Error("Invalid compressed file: corrupted header data");
        }
        throw error;
    }
}
