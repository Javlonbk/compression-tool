import { PriorityQueue } from './priorityQueue.js';
import { Node } from './huffmanTree.js';

/**
 * Create a frequency map from input text
 * @param text - Input text
 * @returns Character frequency map
 */
export function frequencyMap(text: string): Map<string, number> {
    const map = new Map<string, number>();

    for (const char of text) {
        map.set(char, (map.get(char) || 0) + 1);
    }

    return map;
}

/**
 * Build a Huffman tree from frequency map
 * @param freqMap - Character frequency map
 * @returns Root node of Huffman tree
 */
export function buildHuffmanTree(freqMap: Map<string, number>): Node {
    const pq = new PriorityQueue();

    for (const [char, freq] of freqMap) {
        pq.enqueue(new Node(char, freq));
    }

    while (pq.size() > 1) {
        const left = pq.dequeue();
        const right = pq.dequeue();

        const merged = new Node(null, left.freq + right.freq, left, right);
        pq.enqueue(merged);
    }

    return pq.dequeue();
}

/**
 * Generate Huffman codes from tree
 * @param node - Root node of Huffman tree
 * @param prefix - Current code prefix
 * @param map - Code map to populate
 * @returns Map of characters to their codes
 */
export function generateCodes(node: Node | null, prefix: string = "", map: Record<string, string> = {}): Record<string, string> {
    if (!node) return map;

    if (node.isLeaf()) {
        map[node.char!] = prefix || "0";
    }

    if (node.left) generateCodes(node.left, prefix + "0", map);
    if (node.right) generateCodes(node.right, prefix + "1", map);

    return map;
}

/**
 * Encode text using Huffman codes
 * @param text - Text to encode
 * @param codes - Huffman code map
 * @returns Encoded bit string
 */
export function encode(text: string, codes: Record<string, string>): string {
    let encoded = "";

    for (const char of text) {
        encoded += codes[char];
    }

    return encoded;
}

/**
 * Decode bit string using Huffman tree
 * @param bits - Bit string to decode
 * @param tree - Huffman tree root
 * @returns Decoded text
 */
export function decode(bits: string, tree: Node): string {
    let result = "";
    let node = tree;

    for (const bit of bits) {
        node = bit === "0" ? node.left! : node.right!;

        if (node.isLeaf()) {
            result += node.char;
            node = tree;
        }
    }

    return result;
}

/**
 * Convert bit string to buffer
 * @param bits - Bit string
 * @returns Buffer containing packed bits
 */
export function bitsToBuffer(bits: string): Buffer {
    const bytes: number[] = [];

    for (let i = 0; i < bits.length; i += 8) {
        const chunk = bits.slice(i, i + 8).padEnd(8, "0");
        bytes.push(parseInt(chunk, 2));
    }

    return Buffer.from(bytes);
}

/**
 * Convert buffer to bit string
 * @param buffer - Buffer to convert
 * @returns Bit string
 */
export function bufferToBits(buffer: Buffer): string {
    let bits = "";

    for (const byte of buffer) {
        bits += byte.toString(2).padStart(8, "0");
    }

    return bits;
}

/**
 * Format file size for display
 * @param bytes - Size in bytes
 * @returns Formatted size string
 */
export function formatSize(bytes: number): string {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

/**
 * Calculate compression ratio
 * @param originalSize - Original file size
 * @param compressedSize - Compressed file size
 * @returns Compression ratio as percentage
 */
export function calculateCompressionRatio(originalSize: number, compressedSize: number): string {
    const ratio = ((originalSize - compressedSize) / originalSize) * 100;
    return ratio.toFixed(2);
}
