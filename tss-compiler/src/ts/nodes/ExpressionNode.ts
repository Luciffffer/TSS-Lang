import { ASTNode } from "./ASTNode.js";
import { LiteralNode } from "./LiteralNode.js";

export type ExpressionNode = 
    | AssignmentExpressionNode
    | ConditionalExpressionNode
    | BinaryExpressionNode
    | UnaryExpressionNode
    | CallExpressionNode
    | MemberExpressionNode
    | IdentifierNode
    | LiteralNode;

export interface AssignmentExpressionNode extends ASTNode {
    type: 'AssignmentExpression';
    operator: '=' | '+=' | '-=' | '*=' | '/=';
    left: ExpressionNode;
    right: ExpressionNode;
}

export interface ConditionalExpressionNode extends ASTNode {
    type: 'ConditionalExpression';
    condition: ExpressionNode;
    thenExpression: ExpressionNode;
    elseExpression: ExpressionNode;
}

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