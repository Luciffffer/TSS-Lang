import { StatementNode } from "./StatementNode";

export interface ScriptBlockNode {
    type: 'ScriptBlock';
    statements: StatementNode[];
}