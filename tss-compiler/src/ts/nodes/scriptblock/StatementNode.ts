import { ASTNode } from "../ASTNode.js";
import { ExpressionNode } from "../ExpressionNode.js";

export type StatementNode =
    | VariableDeclarationNode
    | FunctionDeclarationNode
    | ExpressionStatementNode
    | ReturnStatementNode
    | IfStatementNode;

export interface VariableDeclarationNode extends ASTNode {
    type: 'VariableDeclaration';
    kind: 'var' | 'const' | 'state';
    identifier: string;
    initializer?: ExpressionNode;
}

export interface FunctionDeclarationNode extends ASTNode {
    type: 'FunctionDeclaration';
    name: string;
    parameters: string[];
    body: StatementNode[];
}

export interface ExpressionStatementNode extends ASTNode {
    type: 'ExpressionStatement';
    expression: ExpressionNode;
}

export interface ReturnStatementNode extends ASTNode {
    type: 'ReturnStatement';
    expression?: ExpressionNode;
}

export interface IfStatementNode extends ASTNode {
    type: 'IfStatement';
    condition: ExpressionNode;
    thenBlock: StatementNode[];
    elseIfClauses?: ElseIfClauseNode[];
    elseBlock?: StatementNode[];
}

export interface ElseIfClauseNode extends ASTNode {
    type: 'ElseIfClause';
    condition: ExpressionNode;
    thenBlock: StatementNode[];
}