import { compress } from './lib/compression.js';
import { decompress } from './lib/decompression.js';

interface ParsedArguments {
    command: 'encode' | 'decode';
    input: string;
    output: string;
}

/**
 * Display help message
 */
function showHelp(): void {
    console.log(`
Huffman Compression Tool
========================

Usage:
  node index.js <command> <input> <output>

Commands:
  encode    Compress a file
  decode    Decompress a file
  help      Show this help message

Examples:
  node index.js encode input.txt compressed.huff
  node index.js decode compressed.huff output.txt

Options:
  -h, --help    Show help message
`);
}

/**
 * Validate command line arguments
 * @param args - Command line arguments
 * @returns Parsed arguments or null if invalid
 */
function parseArguments(args: string[]): ParsedArguments | null {
    if (args.length === 0 || args.includes('-h') || args.includes('--help') || args[0] === 'help') {
        return null;
    }

    const [command, input, output] = args;

    if (!['encode', 'decode'].includes(command)) {
        console.error(`Error: Unknown command '${command}'`);
        console.error('Valid commands are: encode, decode');
        return null;
    }

    if (!input || !output) {
        console.error('Error: Both input and output files must be specified');
        return null;
    }

    return { command: command as 'encode' | 'decode', input, output };
}

/**
 * Execute compression command
 * @param input - Input file path
 * @param output - Output file path
 */
async function executeCompress(input: string, output: string): Promise<void> {
    try {
        console.log(`\nCompressing: ${input}`);
        console.log('Please wait...\n');

        const stats = compress(input, output);

        console.log('✓ Compression successful!\n');
        console.log('Statistics:');
        console.log(`  Original size:    ${stats.originalSizeFormatted}`);
        console.log(`  Compressed size:  ${stats.compressedSizeFormatted}`);
        console.log(`  Space saved:      ${stats.compressionRatio}%`);
        console.log(`\nOutput file: ${output}`);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error(`✗ Compression failed: ${message}`);
        process.exit(1);
    }
}

/**
 * Execute decompression command
 * @param input - Input file path
 * @param output - Output file path
 */
async function executeDecompress(input: string, output: string): Promise<void> {
    try {
        console.log(`\nDecompressing: ${input}`);
        console.log('Please wait...\n');

        const stats = decompress(input, output);

        console.log('✓ Decompression successful!\n');
        console.log('Statistics:');
        console.log(`  Compressed size:    ${stats.compressedSizeFormatted}`);
        console.log(`  Decompressed size:  ${stats.decompressedSizeFormatted}`);
        console.log(`\nOutput file: ${output}`);
    } catch (error) {
        const message = error instanceof Error ? error.message : 'Unknown error';
        console.error(`✗ Decompression failed: ${message}`);
        process.exit(1);
    }
}

/**
 * Main CLI entry point
 */
export async function run(args: string[]): Promise<void> {
    const parsed = parseArguments(args);

    if (!parsed) {
        showHelp();
        process.exit(parsed === null && args.length > 0 ? 1 : 0);
    }

    const { command, input, output } = parsed;

    if (command === 'encode') {
        await executeCompress(input, output);
    } else if (command === 'decode') {
        await executeDecompress(input, output);
    }
}
