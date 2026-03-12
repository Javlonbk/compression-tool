/**
 * Huffman Tree Node
 * Represents a node in the Huffman tree structure
 */
export class Node {
    char: string | null;
    freq: number;
    left: Node | null;
    right: Node | null;

    constructor(char: string | null, freq: number, left: Node | null = null, right: Node | null = null) {
        this.char = char;
        this.freq = freq;
        this.left = left;
        this.right = right;
    }
    
    isLeaf(): boolean {
        return this.char !== null;
    }
}
