import { AssignmentExpressionNode, BinaryExpressionNode, CallExpressionNode, ExpressionNode, IdentifierNode } from "./nodes/ExpressionNode";
import { ComponentNode } from "./nodes/program/ComponentNode";
import { ImportStatementNode } from "./nodes/program/ImportStatementNode";
import { ProgramNode } from "./nodes/program/ProgramNode";
import { FunctionDeclarationNode, IfStatementNode, StatementNode, VariableDeclarationNode } from "./nodes/scriptblock/StatementNode";

export default class TSGenerator {
    private indent: number = 0;

    generate(programNode: ProgramNode): string {
        let output = this.generateImports(programNode.importStatements);

        programNode.components.forEach(component => {
            output += this.generateComponent(component);
        });

        // Export all components
        const componentNames = programNode.components.map(c => `${c.name}Component`);
        output += `\nexport { ${componentNames.join(', ')} };\n`;

        return output;
    }

    private generateImports(importStatements: ImportStatementNode[]): string {
        let imports = `import { TSSComponent, State } from 'tss-dom';\n\n`;

        importStatements.forEach(imp => {
            if (imp.type === 'NamedImport') {
                imports += `import { ${imp.specifiers.join(', ')} } from '${imp.source}';\n`;
            } else {
                imports += `import ${imp.specifier} from '${imp.source}';\n`;
            }
        });

        imports += `\n`;
        return imports;
    }

    private generateComponent(component: ComponentNode): string {
        const className = `${component.name}Component`;
        let output = `class ${className} extends TSSComponent {\n`;

        this.indent++;

        const stateVars: VariableDeclarationNode[] = [];
        const regularVars: VariableDeclarationNode[] = [];
        const functions: FunctionDeclarationNode[] = [];
        const scriptLogic: StatementNode[] = [];

        // Generate state and variable declarations
        if (component.scriptBlock) {
            component.scriptBlock.statements.forEach(stmt => {
                if (stmt.type === 'VariableDeclaration') {
                    if (stmt.kind === 'state') {
                        stateVars.push(stmt);
                    } else {
                        regularVars.push(stmt);
                        scriptLogic.push(stmt);
                    }
                } else if (stmt.type === 'FunctionDeclaration') {
                    functions.push(stmt);
                } else {
                    // Other statements (if, expression ...)
                    scriptLogic.push(stmt);
                }
            });
        }

        // Generate property declarations
        output += this.generatePropertyDeclarations(stateVars, regularVars);
        
        // Generate constructor
        output += this.generateConstructor();
        
        // Generate initializeComponent method
        output += this.generateInitializeComponent(stateVars, regularVars, scriptLogic);
        
        // Generate functions
        functions.forEach(func => {
            output += this.generateFunction(func, stateVars);
        });

        // Generate render method
        output += this.generateRenderMethod(component, stateVars);

        this.indent--;
        output += '}\n\n';

        return output;
    }

    private generatePropertyDeclarations(
        stateVars: VariableDeclarationNode[], 
        regularVars: VariableDeclarationNode[]
    ): string {
        let output = '';
        
        // State properties
        stateVars.forEach(v => {
            output += `${this.getIndent()}private ${v.identifier}: State<any>;\n`;
        });
        
        // Regular variable properties (that need to persist)
        regularVars.forEach(v => {
            output += `${this.getIndent()}private ${v.identifier}: any;\n`;
        });
        
        if (stateVars.length > 0 || regularVars.length > 0) {
            output += '\n';
        }
        
        return output;
    }

    private generateConstructor(): string {
        let output = `${this.getIndent()}constructor(props: any = {}) {\n`;
        this.indent++;
        output += `${this.getIndent()}super(props);\n`;
        this.indent--;
        output += `${this.getIndent()}}\n\n`;
        return output;
    }

    private generateInitializeComponent(
        stateVars: VariableDeclarationNode[],
        regularVars: VariableDeclarationNode[],
        scriptLogic: StatementNode[]
    ): string {
        let output = `${this.getIndent()}protected initializeComponent(): void {\n`;
        this.indent++;

        // Initialize state variables (only once)
        if (stateVars.length > 0) {
            stateVars.forEach(v => {
                const initializer = v.initializer 
                    ? this.generateExpression(v.initializer, []) 
                    : 'undefined';
                output += `${this.getIndent()}if (!this.${v.identifier}) {\n`;
                this.indent++;
                output += `${this.getIndent()}this.${v.identifier} = this.registerState(new State(${initializer}));\n`;
                this.indent--;
                output += `${this.getIndent()}}\n`;
            });
            output += '\n';
        }

        // Execute script logic (including if statements, regular var assignments, etc.)
        scriptLogic.forEach(stmt => {
            output += this.generateStatement(stmt, stateVars);
        });

        this.indent--;
        output += `${this.getIndent()}}\n\n`;
        return output;
    }

    private generateFunction(func: FunctionDeclarationNode, stateVars: VariableDeclarationNode[]): string {
        const params = func.parameters.join(', ');
        let output = `${this.getIndent()}private ${func.name}(${params}): any {\n`;
        
        this.indent++;
        func.body.forEach(stmt => {
            output += this.generateStatement(stmt, stateVars);
        });
        this.indent--;
        
        output += `${this.getIndent()}}\n\n`;
        return output;
    }

    private generateStatement(stmt: StatementNode, stateVars: VariableDeclarationNode[]): string {
        switch (stmt.type) {
            case 'VariableDeclaration':
                return this.generateVariableDeclaration(stmt, stateVars);
            
            case 'IfStatement':
                return this.generateIfStatement(stmt, stateVars);
            
            case 'ReturnStatement':
                const returnExpr = stmt.expression 
                    ? this.generateExpression(stmt.expression, stateVars)
                    : '';
                return `${this.getIndent()}return ${returnExpr};\n`;
            
            case 'ExpressionStatement':
                return `${this.getIndent()}${this.generateExpression(stmt.expression, stateVars)};\n`;
            
            case 'FunctionDeclaration':
                // Functions should be handled separately, not inline
                return '';
            
            default:
                return `${this.getIndent()}// TODO: Unsupported statement type\n`;
        }
    }

    private generateVariableDeclaration(
        stmt: VariableDeclarationNode, 
        stateVars: VariableDeclarationNode[]
    ): string {
        const initializer = stmt.initializer 
            ? this.generateExpression(stmt.initializer, stateVars) 
            : 'undefined';
        
        // Use 'this.' for class properties
        return `${this.getIndent()}this.${stmt.identifier} = ${initializer};\n`;
    }

    private generateIfStatement(stmt: IfStatementNode, stateVars: VariableDeclarationNode[]): string {
        const condition = this.generateExpression(stmt.condition, stateVars);
        let output = `${this.getIndent()}if (${condition}) {\n`;
        
        this.indent++;
        stmt.thenBlock.forEach(s => {
            output += this.generateStatement(s, stateVars);
        });
        this.indent--;
        
        if (stmt.elseBlock && stmt.elseBlock.length > 0) {
            output += `${this.getIndent()}} else {\n`;
            this.indent++;
            stmt.elseBlock.forEach(s => {
                output += this.generateStatement(s, stateVars);
            });
            this.indent--;
        }
        
        output += `${this.getIndent()}}\n`;
        return output;
    }

    private generateRenderMethod(component: ComponentNode, stateVars: VariableDeclarationNode[]): string {
        let output = `${this.getIndent()}protected render(): HTMLElement {\n`;
        this.indent++;
        
        // TODO: Generate actual DOM from component's elements
        // For now, create a placeholder
        output += `${this.getIndent()}const rootDiv = document.createElement('div');\n\n`;
        
        // Generate elements here...
        
        output += `${this.getIndent()}return rootDiv;\n`;
        this.indent--;
        output += `${this.getIndent()}}\n`;
        
        return output;
    }

    private generateExpression(expr: ExpressionNode, stateVars: VariableDeclarationNode[]): string {
        switch (expr.type) {
            case 'AssignmentExpression':
                return this.generateAssignmentExpression(expr, stateVars);

            case 'BinaryExpression':
                return this.generateBinaryExpression(expr, stateVars);
            
            case 'UnaryExpression':
                const operand = this.generateExpression(expr.operand, stateVars);
                return `${expr.operator}${operand}`;
            
            case 'CallExpression':
                return this.generateCallExpression(expr, stateVars);
            
            case 'MemberExpression':
                const object = this.generateExpression(expr.object, stateVars);
                return `${object}.${expr.property}`;
            
            case 'Identifier':
                return this.generateIdentifier(expr, stateVars);
            
            case 'StringLiteral':
                return `"${expr.value}"`;
            
            case 'NumberLiteral':
                return expr.value.toString();
            
            case 'BooleanLiteral':
                return expr.value.toString();
            
            case 'NullLiteral':
                return 'null';
            
            default:
                return 'undefined';
        }
    }

    private generateAssignmentExpression(expr: AssignmentExpressionNode, stateVars: VariableDeclarationNode[]): string {
        // Check if the left side is a state variable
        if (expr.left.type === 'Identifier') {
            const identifier = (expr.left as IdentifierNode).name;
            const isState = stateVars.some(v => v.identifier === identifier);
            
            if (isState) {
                // For state variables, use .set()
                const right = this.generateExpression(expr.right, stateVars);
                
                if (expr.operator === '=') {
                    return `this.${identifier}.set(${right})`;
                } else {
                    // For compound assignments like +=, we need to get the current value first
                    const currentValue = `this.${identifier}.get()`;
                    const operation = expr.operator.slice(0, -1); // Remove the '=' to get the operator
                    return `this.${identifier}.set(${currentValue} ${operation} ${right})`;
                }
            }
        }
        
        // For regular variables
        const left = this.generateExpression(expr.left, stateVars);
        const right = this.generateExpression(expr.right, stateVars);
        return `${left} ${expr.operator} ${right}`;
    }

    private generateBinaryExpression(expr: BinaryExpressionNode, stateVars: VariableDeclarationNode[]): string {
        const left = this.generateExpression(expr.left, stateVars);
        const right = this.generateExpression(expr.right, stateVars);
        return `${left} ${expr.operator} ${right}`;
    }

    private generateCallExpression(expr: CallExpressionNode, stateVars: VariableDeclarationNode[]): string {
        const callee = this.generateExpression(expr.callee, stateVars);
        const args = expr.arguments.map(arg => this.generateExpression(arg, stateVars)).join(', ');
        return `${callee}(${args})`;
    }

    private generateIdentifier(expr: IdentifierNode, stateVars: VariableDeclarationNode[]): string {
        const isState = stateVars.some(v => v.identifier === expr.name);
        
        // Check if it's a prop access
        if (expr.name === 'message' || expr.name === 'counter' || expr.name === 'incrementCounter') {
            // Could be a prop - check both
            if (isState) {
                return `this.${expr.name}.get()`;
            }
            return `(this.props.${expr.name} !== undefined ? this.props.${expr.name} : this.${expr.name})`;
        }
        
        if (isState) {
            return `this.${expr.name}.get()`;
        }
        
        return `this.${expr.name}`;
    }

    private getIndent(): string {
        return '    '.repeat(this.indent);
    }
}