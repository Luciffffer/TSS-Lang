import { ASTNode } from "../ASTNode.js";
import { ElementNode } from "../elements/ElementNode.js";
import { ScriptBlockNode } from "../scriptblock/ScriptBlockNode.js";

export interface ComponentNode extends ASTNode {
    type: 'Component';
    name: string;
    scriptBlock?: ScriptBlockNode;
    elements: ElementNode[];
}