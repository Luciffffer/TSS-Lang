import { ASTNode } from "../ASTNode";

export interface SelectorNode extends ASTNode {
    type: 'Selector';
    tag?: string;
    id?: string;
    classes: string[];
    isComponent: boolean;
}