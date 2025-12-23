import { ASTNode } from "../ASTNode.js";
import { ComponentNode } from "./ComponentNode.js";
import { ImportStatementNode } from "./ImportStatementNode.js";

export interface ProgramNode extends ASTNode {
    type: 'Program';
    importStatements: ImportStatementNode[];
    components: ComponentNode[];
}