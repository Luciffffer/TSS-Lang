import { StatementNode } from "./StatementNode.js";

export interface ScriptBlockNode {
    type: 'ScriptBlock';
    statements: StatementNode[];
}