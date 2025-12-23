import { ASTNode } from "./ASTNode.js";

export type LiteralNode = 
    | StringLiteralNode
    | NumberLiteralNode
    | BooleanLiteralNode
    | NullLiteralNode;

export interface StringLiteralNode extends ASTNode {
    type: 'StringLiteral';
    value: string;
}

export interface NumberLiteralNode extends ASTNode {
    type: 'NumberLiteral';
    value: number;
}

export interface BooleanLiteralNode extends ASTNode {
    type: 'BooleanLiteral';
    value: boolean;
}

export interface NullLiteralNode extends ASTNode {
    type: 'NullLiteral';
    value: null;
}