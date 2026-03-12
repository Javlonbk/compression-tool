import { Node } from './huffmanTree.js';

/**
 * Priority Queue implementation for Huffman coding
 * Maintains items sorted by frequency in ascending order
 */
export class PriorityQueue {
    private items: Node[];

    constructor() {
        this.items = [];
    }

    /**
     * Add a node to the queue and maintain sorted order
     * @param node - Node to add
     */
    enqueue(node: Node): void {
        this.items.push(node);
        this.items.sort((a, b) => a.freq - b.freq);
    }

    /**
     * Remove and return the node with lowest frequency
     * @returns Node with lowest frequency
     */
    dequeue(): Node {
        const node = this.items.shift();
        if (!node) {
            throw new Error('Queue is empty');
        }
        return node;
    }

    /**
     * Get the number of items in the queue
     * @returns Queue size
     */
    size(): number {
        return this.items.length;
    }

    /**
     * Check if queue is empty
     * @returns True if empty
     */
    isEmpty(): boolean {
        return this.items.length === 0;
    }
}
