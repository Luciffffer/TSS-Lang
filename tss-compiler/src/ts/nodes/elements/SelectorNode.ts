import { ASTNode } from "../ASTNode.js";

export interface SelectorNode extends ASTNode {
    type: 'Selector';
    tag?: string;
    id?: string;
    classes: string[];
    isComponent: boolean;
}