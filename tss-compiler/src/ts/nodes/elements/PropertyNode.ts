import { ASTNode } from "../ASTNode";
import { ExpressionNode, IdentifierNode } from "../ExpressionNode";
import { StringLiteralNode } from "../LiteralNode";

export interface PropertyNode extends ASTNode {
    type: 'Property';
    name: string;
    value: PropertyValueNode;
}

export type PropertyValueNode =
    | StringLiteralNode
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