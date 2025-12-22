import { CharStream, CommonTokenStream } from "antlr4";
import TSSLexer from "./generated/TSSLexer";
import TSSParser from "./generated/TSSParser";
import TSSAstVisitor from "./TSSAstVisitor";

export function parseTSS(input: string) {
    const chars = new CharStream(input);
    const lexer = new TSSLexer(chars);
    const tokens = new CommonTokenStream(lexer);
    const parser = new TSSParser(tokens);
    const visitor = new TSSAstVisitor();
    // Program is our top level
    return visitor.visitProgram(parser.program());
}