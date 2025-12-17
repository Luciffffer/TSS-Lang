import { ASTNode } from "../ASTNode";
import { ExpressionNode } from "../ExpressionNode";
import { PropertyNode } from "./PropertyNode";
import { SelectorNode } from "./SelectorNode";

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