import { ASTNode } from "../ASTNode.js";
import { ExpressionNode, IdentifierNode } from "../ExpressionNode.js";
import { StringLiteralNode } from "../LiteralNode.js";

export interface PropertyNode extends ASTNode {
    type: 'Property';
    name: string;
    value: PropertyValueNode;
}

export type PropertyValueNode =
    | StringLiteralNode
    | IdentifierNode
    | ContentExpressionNode
    | JsExpressionNode;

export interface ContentExpressionNode extends ASTNode {
    type: 'ContentExpression';
    parts: (StringLiteralNode | IdentifierNode)[];
}

export interface JsExpressionNode extends ASTNode {
    type: 'JsExpression';
    expression: ExpressionNode;
}