import { CharStream, CommonTokenStream, ErrorListener, Token } from "antlr4";
import TSSLexer from "./generated/TSSLexer.js";
import TSSParser from "./generated/TSSParser.js";
import TSSAstVisitor from "./TSSAstVisitor.js";

class TSSErrorListener extends ErrorListener<Token> {
    errors: string[] = [];

    syntaxError(recognizer: any, offendingSymbol: any, line: number, column: number, msg: string, e: any) {
        this.errors.push(`Syntax error at line ${line}:${column} - ${msg}`);
    }
}

export class CompilationError extends Error {
    constructor(
        message: string,
        public phase: 'lexing' | 'parsing' | 'ast' | 'generation',
        public errors?: string[]
    ) {
        super(message);
        this.name = 'CompilationError';
    }
}

export function parseTSS(input: string) {
    try {
        const chars = new CharStream(input);
        const lexer = new TSSLexer(chars);
        
        const lexerErrorListener = new TSSErrorListener();
        lexer.removeErrorListeners();
        lexer.addErrorListener(lexerErrorListener);

        const tokens = new CommonTokenStream(lexer);
        
        if (lexerErrorListener.errors.length > 0) {
            throw new CompilationError(
                "Lexing errors occurred.",
                'lexing',
                lexerErrorListener.errors
            );
        }

        const parser = new TSSParser(tokens);
        
        const parserErrorListener = new TSSErrorListener();
        parser.removeErrorListeners();
        parser.addErrorListener(parserErrorListener);

        const tree = parser.program();

        if (parserErrorListener.errors.length > 0) {
            throw new CompilationError(
                "Parsing errors occurred.",
                'parsing',
                parserErrorListener.errors
            );
        }

        const visitor = new TSSAstVisitor();
        const ast = visitor.visitProgram(tree);

        if (!ast) {
            throw new CompilationError(
                "Failed to generate AST from parse tree.",
                'ast'
            );
        }

        return ast;
    } catch (error) {
        if (error instanceof CompilationError) {
            throw error;
        }

        throw new CompilationError(
            `Unexpected error during compilation: ${error instanceof Error ? error.message : String(error)}`,
            'parsing',
            error instanceof Error && error.stack ? [error.stack] : undefined
        );
    }
}