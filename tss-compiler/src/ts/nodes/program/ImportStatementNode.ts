import { ASTNode } from "../ASTNode.js";

export type ImportStatementNode =
    | NamedImportNode
    | DefaultImportNode;

export interface NamedImportNode extends ASTNode {
    type: 'NamedImport';
    specifiers: string[];
    source: string;
}

export interface DefaultImportNode extends ASTNode {
    type: 'DefaultImport';
    specifier: string;
    source: string;
}