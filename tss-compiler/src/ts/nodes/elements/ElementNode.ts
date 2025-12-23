import { ASTNode } from "../ASTNode.js";
import { ExpressionNode } from "../ExpressionNode.js";
import { PropertyNode } from "./PropertyNode.js";
import { SelectorNode } from "./SelectorNode.js";

export type ElementNode = RegularElementNode | ConditionalElementNode;

export interface RegularElementNode extends ASTNode {
    type: 'RegularElement';
    selector: SelectorNode;
    properties: PropertyNode[];
    children: ElementNode[];
}

export interface ConditionalElementNode extends ASTNode {
    type: 'ConditionalElement';
    condition: ExpressionNode;
    children: ElementNode[];
}