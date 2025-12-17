import { ASTNode } from "../ASTNode";
import { ComponentNode } from "./ComponentNode";

export interface ProgramNode extends ASTNode {
    type: 'Program';
    importStatements: String[];
    components: ComponentNode[];
}