import { ASTNode } from "../ASTNode";
import { ElementNode } from "../elements/ElementNode";
import { ScriptBlockNode } from "../scriptblock/ScriptBlockNode";

export interface ComponentNode extends ASTNode {
    type: 'Component';
    name: string;
    scriptBlock?: ScriptBlockNode;
    elements: ElementNode[];
}