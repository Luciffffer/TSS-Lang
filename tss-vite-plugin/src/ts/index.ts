import { TSGenerator, parseTSS } from 'tss-compiler';
import type { Plugin } from 'vite';
import path from 'path';
import fs from 'fs';
import { transformSync } from 'esbuild';

export interface TSSPluginOptions {
    /**
     * Include patterns for TSS files
     * @default [/\.tss$/]
     */
    include?: RegExp | RegExp[];

    /**
     * Exclude patterns
     * @default [/node_modules/]
     */
    exclude?: RegExp | RegExp[];

    /**
     * Enable source maps
     * @default true
     */
    sourceMap?: boolean;
}

export default function tssPlugin(options: TSSPluginOptions = {}): Plugin {
    const {
        include = [/\.tss$/],
        exclude = [/node_modules/],
        sourceMap = true,
    } = options;
    
    const generator = new TSGenerator();
    const includePatterns = Array.isArray(include) ? include : [include];
    const excludePatterns = Array.isArray(exclude) ? exclude : [exclude];

    function shouldProcess(id: string): boolean {
        if (excludePatterns.some(pattern => pattern.test(id))) {
            return false;
        }

        return includePatterns.some(pattern => pattern.test(id));
    }

    return {
        name: 'tss-vite-plugin',

        // Runs during build and serve
        enforce: 'pre',

        /**
         * Resolve .tss imports
         */
        resolveId(source: string, importer: string | undefined) {
            if (source.endsWith('.tss')) {
                // If it's a relative import, resolve the full path
                if (source.startsWith('.') && importer) {
                    const resolved = path.resolve(path.dirname(importer), source);
                    return resolved;
                }
                return source;
            }
            return null;
        },

        /**
         * Load and compile .tss files
         */
        async load(id: string) {
            if (!shouldProcess(id)) {
                return null;
            }

            const filename = path.basename(id);
            
            try {
                console.log(`[tss] Compiling ${filename}...`);
                
                // Read file
                const tssCode = fs.readFileSync(id, 'utf-8');
                console.log(`[tss] Source code length: ${tssCode.length} characters`);
                
                // Parse to AST
                let ast;
                try {
                    ast = parseTSS(tssCode);
                    console.log(`[tss] ✓ Parsed successfully`);
                    console.log(`[tss]   - Imports: ${ast.importStatements.length}`);
                    console.log(`[tss]   - Components: ${ast.components.length}`);
                } catch (error) {
                    // Better error formatting
                    let errorMessage = 'Unknown parsing error';
                    let errorStack = undefined;
                    
                    if (error instanceof Error) {
                        errorMessage = error.message;
                        errorStack = error.stack;
                        
                        // Check for CompilationError with phase info
                        if ('phase' in error) {
                            const compError = error as any;
                            errorMessage = `Failed during ${compError.phase} phase:\n${compError.message}`;
                            if (compError.errors && Array.isArray(compError.errors)) {
                                errorMessage += '\n' + compError.errors.join('\n');
                            }
                        }
                    } else if (typeof error === 'object' && error !== null) {
                        // Handle non-Error objects
                        errorMessage = JSON.stringify(error, null, 2);
                    } else {
                        errorMessage = String(error);
                    }
                    
                    console.error(`[tss] ✗ Parsing failed:\n${errorMessage}`);
                    
                    this.error({
                        id,
                        message: errorMessage,
                        stack: errorStack
                    });
                    return null;
                }
                
                // Generate TypeScript
                let tsCode;
                try {
                    tsCode = generator.generate(ast);
                    console.log(`[tss] ✓ Generated TypeScript (${tsCode.length} chars)`);
                } catch (error) {
                    let errorMessage = 'Unknown generation error';
                    let errorStack = undefined;
                    
                    if (error instanceof Error) {
                        errorMessage = `Code generation failed: ${error.message}`;
                        errorStack = error.stack;
                    } else if (typeof error === 'object' && error !== null) {
                        errorMessage = `Code generation failed: ${JSON.stringify(error, null, 2)}`;
                    } else {
                        errorMessage = `Code generation failed: ${String(error)}`;
                    }
                    
                    console.error(`[tss] ✗ Generation failed:\n${errorMessage}`);
                    
                    this.error({
                        id,
                        message: errorMessage,
                        stack: errorStack
                    });
                    return null;
                }
                
                // Transpile to JavaScript
                let result;
                try {
                    result = transformSync(tsCode, {
                        loader: 'ts',
                        target: 'es2020',
                        format: 'esm',
                        sourcemap: sourceMap,
                        sourcefile: id,
                    });
                    console.log(`[tss] ✓ Transpiled to JavaScript (${result.code.length} chars)`);
                } catch (error) {
                    let errorMessage = 'Unknown transpilation error';
                    let errorStack = undefined;
                    
                    if (error instanceof Error) {
                        errorMessage = `TypeScript transpilation failed: ${error.message}`;
                        errorStack = error.stack;
                    } else if (typeof error === 'object' && error !== null) {
                        errorMessage = `TypeScript transpilation failed: ${JSON.stringify(error, null, 2)}`;
                    } else {
                        errorMessage = `TypeScript transpilation failed: ${String(error)}`;
                    }
                    
                    console.error(`[tss] ✗ Transpilation failed:\n${errorMessage}`);
                    
                    this.error({
                        id,
                        message: errorMessage,
                        stack: errorStack
                    });
                    return null;
                }

                console.log(`[tss] ✓ Successfully compiled ${filename}\n`);

                return {
                    code: result.code,
                    map: sourceMap && result.map ? result.map : null
                };
            } catch (error) {
                // Top-level catch for unexpected errors
                let errorMessage = 'Unexpected compilation error';
                let errorStack = undefined;
                
                if (error instanceof Error) {
                    errorMessage = `Failed to compile TSS file: ${error.message}`;
                    errorStack = error.stack;
                } else if (typeof error === 'object' && error !== null) {
                    errorMessage = `Failed to compile TSS file: ${JSON.stringify(error, null, 2)}`;
                } else {
                    errorMessage = `Failed to compile TSS file: ${String(error)}`;
                }
                
                console.error(`[tss] ✗ Compilation failed:\n${errorMessage}`);
                if (errorStack) {
                    console.error(errorStack);
                }
                
                this.error({
                    id,
                    message: errorMessage,
                    stack: errorStack
                });
                return null;
            }
        },

        /**
         * Handle hot module replacement
         */
        handleHotUpdate({ file, server }) {
            if (shouldProcess(file)) {
                console.log(`[tss] ${path.basename(file)} updated`);
                
                // Invalidate module and trigger reload
                const module = server.moduleGraph.getModuleById(file);
                if (module) {
                    server.moduleGraph.invalidateModule(module);

                    const affectedModules = [module];

                    module.importers.forEach(importer => {
                        affectedModules.push(importer);
                    });

                    return affectedModules;
                }

                return [];
            }
        },

        configureServer(server) {
            server.config.logger.info('[tss] TSS plugin active');
        },

        buildStart() {
            console.log('[tss] Starting TSS compilation...');
        },

        buildEnd() {
            console.log('[tss] TSS compilation complete');
        }
    };
}

/**
 * Generate a simple source map
 */
function generateSourceMap(filename: string, sourceContent: string, generatedContent: string): string | null {
    const map = {
        version: 3,
        file: filename,
        sources: [filename],
        sourcesContent: [sourceContent],
        names: [] as string[],
        mappings: ''
    };

    return JSON.stringify(map);
}
