#!/usr/bin/env node

/**
 * Huffman Compression Tool
 * Main entry point for the CLI application
 */

import { run } from './cli.js';

const args = process.argv.slice(2);
run(args);
