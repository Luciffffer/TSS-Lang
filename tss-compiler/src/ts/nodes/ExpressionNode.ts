import { ASTNode } from "./ASTNode";
import { LiteralNode } from "./LiteralNode";

export type ExpressionNode = 
    | BinaryExpressionNode
    | UnaryExpressionNode
    | CallExpressionNode
    | MemberExpressionNode
    | IdentifierNode
    | LiteralNode;

export interface BinaryExpressionNode extends ASTNode {
    type: 'BinaryExpression';
    operator: '==' | '!=' | '<' | '>' | '<=' | '>=' | '+' | '-' | '*' | '/' | '%' | '&&' | '||';
    left: ExpressionNode;
    right: ExpressionNode;
}

export interface UnaryExpressionNode extends ASTNode {
    type: 'UnaryExpression';
    operator: '!' | '-' | '+';
    operand: ExpressionNode;
}

export interface CallExpressionNode extends ASTNode {
    type: 'CallExpression';
    callee: ExpressionNode;
    arguments: ExpressionNode[];
}

export interface MemberExpressionNode extends ASTNode {
    type: 'MemberExpression';
    object: ExpressionNode;
    property: string;
}

export interface IdentifierNode extends ASTNode {
    type: 'Identifier';
    name: string;
}