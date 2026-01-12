import { ConditionalElementNode, ElementNode, RegularElementNode } from "./nodes/elements/ElementNode.js";
import { PropertyNode, PropertyValueNode } from "./nodes/elements/PropertyNode.js";
import { AssignmentExpressionNode, BinaryExpressionNode, CallExpressionNode, ExpressionNode, IdentifierNode } from "./nodes/ExpressionNode.js";
import { ComponentNode } from "./nodes/program/ComponentNode.js";
import { ImportStatementNode } from "./nodes/program/ImportStatementNode.js";
import { ProgramNode } from "./nodes/program/ProgramNode.js";
import { FunctionDeclarationNode, IfStatementNode, StatementNode, VariableDeclarationNode } from "./nodes/scriptblock/StatementNode.js";

export default class TSGenerator {
    private indent: number = 0;
    private currentFunctionParams: string[] = [];

    generate(programNode: ProgramNode): string {
        try {
            // Validate the AST
            this.validateProgram(programNode);

            let output = this.generateImports(programNode.importStatements);

            let hasRootComponent = false;

            programNode.components.forEach(component => {
                try {
                    output += this.generateComponent(component);
                    if (component.name === 'Root') {
                        hasRootComponent = true;
                    }
                } catch (error) {
                    throw new Error(
                        `Error generating component '${component.name}': ${
                            error instanceof Error ? error.message : String(error)
                        }`
                    );
                }
            });

            // Export all components
            const componentNames = programNode.components.map(c => `${c.name}Component`);
            output += `\nexport { ${componentNames.join(', ')} };\n`;

            // Auto-register Root component if exists
            if (hasRootComponent) {
                output += `\n// Auto-register Root component\n`;
                output += `import { TSSDOM } from 'tss-dom';\n`;
                output += `TSSDOM.registerRoot(RootComponent);\n`;
            }

            return output;
        } catch (error) {
            if (error instanceof Error) {
                throw new Error(`Code generation failed: ${error.message}`);
            }
            throw error;
        }
    }

    private validateProgram(programNode: ProgramNode): void {
        if (!programNode) {
            throw new Error('Program node is null or undefined');
        }

        if (!Array.isArray(programNode.components)) {
            throw new Error('Program node has invalid components array');
        }

        if (programNode.components.length === 0) {
            throw new Error('No components found in TSS file');
        }

        // Validate each component
        programNode.components.forEach((component, index) => {
            if (!component.name) {
                throw new Error(`Component at index ${index} has no name`);
            }

            if (!Array.isArray(component.elements)) {
                throw new Error(`Component '${component.name}' has invalid elements array`);
            }
        });

        // Validate imports
        if (!Array.isArray(programNode.importStatements)) {
            throw new Error('Program node has invalid importStatements array');
        }

        programNode.importStatements.forEach((imp, index) => {
            if (!imp.source) {
                throw new Error(`Import statement at index ${index} has no source`);
            }
            
            if (imp.type === 'NamedImport') {
                if (!Array.isArray(imp.specifiers) || imp.specifiers.length === 0) {
                    throw new Error(`Named import from '${imp.source}' has no specifiers`);
                }
            } else if (imp.type === 'DefaultImport') {
                if (!imp.specifier) {
                    throw new Error(`Default import from '${imp.source}' has no specifier`);
                }
            }
        });
    }

    private generateImports(importStatements: ImportStatementNode[]): string {
        let imports = `import { TSSComponent, State } from 'tss-dom';\n\n`;

        importStatements.forEach(imp => {
            if (imp.type === 'NamedImport') {
                imports += `import { ${imp.specifiers.map(s => `${s}Component`).join(', ')} } from '${imp.source}';\n`;
            } else {
                imports += `import ${imp.specifier} from '${imp.source}';\n`;
            }
        });

        imports += `\n`;
        return imports;
    }

    private generateComponent(component: ComponentNode): string {
        const className = `${component.name}Component`;

        // Validate first character is uppercase
        if (className.charAt(0).toLowerCase() === className.charAt(0)) {
            throw new Error(`Component name '${component.name}' must start with an uppercase letter.`);
        }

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
        
        // Regular variable properties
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

        // Initialize state variables (always on first call from constructor)
        if (stateVars.length > 0) {
            stateVars.forEach(v => {
                if (!v.initializer) {
                    throw new Error(`State variable '${v.identifier}' must have an initializer.`);
                }
                const initializer = v.initializer 
                    ? this.generateExpression(v.initializer, []) 
                    : 'undefined';
                output += `${this.getIndent()}this.${v.identifier} = this.registerState(new State(${initializer}));\n`;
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
        if (!func.name) {
            throw new Error('Function declaration has no name');
        }
        
        const params = func.parameters.join(', ');
        let output = `${this.getIndent()}private ${func.name}(${params}): any {\n`;
        
        this.indent++;
        const oldParams = this.currentFunctionParams || [];
        this.currentFunctionParams = func.parameters;

        func.body.forEach(stmt => {
            output += this.generateStatement(stmt, stateVars);
        });

        this.currentFunctionParams = oldParams;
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
                throw new Error('Nested function declarations are not supported.');
            
            default:
                throw new Error(`Unsupported statement type.`);
        }
    }

    private generateVariableDeclaration(
        stmt: VariableDeclarationNode, 
        stateVars: VariableDeclarationNode[]
    ): string {
        if (!stmt.identifier) {
            throw new Error('Variable declaration has no identifier');
        }

        const initializer = stmt.initializer 
            ? this.generateExpression(stmt.initializer, stateVars) 
            : 'undefined';
        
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
        output += `${this.getIndent()}}\n`;

        // Else-if clauses
        if (stmt.elseIfClauses && stmt.elseIfClauses.length > 0) {
            stmt.elseIfClauses.forEach(elseIf => {
                const elseIfCondition = this.generateExpression(elseIf.condition, stateVars);
                output += `${this.getIndent()}else if (${elseIfCondition}) {\n`;
                this.indent++;
                elseIf.thenBlock.forEach(s => {
                    output += this.generateStatement(s, stateVars);
                });
                this.indent--;
                output += `${this.getIndent()}}\n`;
            });
        }
        
        // Else block
        if (stmt.elseBlock && stmt.elseBlock.length > 0) {
            output += `${this.getIndent()}else {\n`;
            this.indent++;
            stmt.elseBlock.forEach(s => {
                output += this.generateStatement(s, stateVars);
            });
            this.indent--;
            output += `${this.getIndent()}}\n`;
        }
        
        return output;
    }

    private generateRenderMethod(component: ComponentNode, stateVars: VariableDeclarationNode[]): string {
        let output = `${this.getIndent()}protected render(): HTMLElement {\n`;
        this.indent++;
        
        // Create root container
        output += `${this.getIndent()}const container = document.createElement('div');\n`;
        output += `${this.getIndent()}container.className = 'tss-component-root';\n\n`;
        
        // Generate each top-level element
        component.elements.forEach((element, index) => {
            output += this.generateElement(element, stateVars, `el${index}`);
            output += `${this.getIndent()}container.appendChild(el${index});\n\n`;
        });
        
        output += `${this.getIndent()}return container;\n`;
        this.indent--;
        output += `${this.getIndent()}}\n`;
        
        return output;
    }

    private generateElement(element: ElementNode, stateVars: VariableDeclarationNode[], varName: string): string {
        let output = '';
        
        if (element.type === 'ConditionalElement') {
            output += this.generateConditionalElement(element, stateVars, varName);
        } else {
            output += this.generateRegularElement(element, stateVars, varName);
        }
        
        return output;
    }

    private generateConditionalElement(element: ConditionalElementNode, stateVars: VariableDeclarationNode[], varName: string): string {
        const condition = this.generateExpression(element.condition, stateVars);
        let output = '';
        
        output += `${this.getIndent()}const ${varName} = document.createElement('div');\n`;
        output += `${this.getIndent()}if (${condition}) {\n`;
        this.indent++;
        
        // Generate children
        element.children.forEach((child, index) => {
            const childVar = `${varName}_child${index}`;
            output += this.generateElement(child, stateVars, childVar);
            output += `${this.getIndent()}${varName}.appendChild(${childVar});\n`;
        });
        
        this.indent--;
        output += `${this.getIndent()}}\n`;
        
        return output;
    }

    private generateRegularElement(element: RegularElementNode, stateVars: VariableDeclarationNode[], varName: string): string {
        let output = '';
        
        // Check if this is a component reference
        if (element.selector.isComponent) {
            output += this.generateComponentReference(element, stateVars, varName);
        } else {
            output += this.generateHTMLElement(element, stateVars, varName);
        }
        
        return output;
    }

    private generateComponentReference(element: RegularElementNode, stateVars: VariableDeclarationNode[], varName: string): string {
        const componentName = `${element.selector.tag}Component`;
        let output = '';
        
        // Create a wrapper div for the child component
        output += `${this.getIndent()}const ${varName} = document.createElement('div');\n`;
        output += `${this.getIndent()}${varName}.className = 'tss-component-wrapper';\n`;

        // Build props object from properties
        output += `${this.getIndent()}const ${varName}_props: any = {};\n`;
        element.properties.forEach(prop => {
            const value = this.generatePropertyValue(prop.value, stateVars);
            output += `${this.getIndent()}${varName}_props.${prop.name} = ${value};\n`;
        });
        
        // Instantiate and mount the component to the wrapper
        output += `${this.getIndent()}const ${varName}_component = this.registerChild(new ${componentName}(${varName}_props));\n`;
        output += `${this.getIndent()}${varName}_component.mount(${varName});\n`;
        
        return output;
    }

    private generateHTMLElement(element: RegularElementNode, stateVars: VariableDeclarationNode[], varName: string): string {
        const tag = element.selector.tag || 'div';
        let output = '';
        
        // Create element
        output += `${this.getIndent()}const ${varName} = document.createElement('${tag}');\n`;
        
        // Set ID if present
        if (element.selector.id) {
            output += `${this.getIndent()}${varName}.id = '${element.selector.id}';\n`;
        }
        
        // Set classes if present
        if (element.selector.classes.length > 0) {
            const classList = element.selector.classes.join(' ');
            output += `${this.getIndent()}${varName}.className = '${classList}';\n`;
        }
        
        // Set properties
        element.properties.forEach(prop => {
            output += this.generatePropertyAssignment(prop, stateVars, varName);
        });
        
        // Add children
        element.children.forEach((child, index) => {
            const childVar = `${varName}_child${index}`;
            output += this.generateElement(child, stateVars, childVar);
            output += `${this.getIndent()}${varName}.appendChild(${childVar});\n`;
        });
        
        return output;
    }

    private generatePropertyAssignment(prop: PropertyNode, stateVars: VariableDeclarationNode[], elementVar: string): string {
        let output = '';
        
        // Check if it's an event handler (starts with on)
        if (prop.name.startsWith('on')) {
            const eventName = prop.name.substring(2).toLowerCase();
            const handler = this.generatePropertyValue(prop.value, stateVars);
            output += `${this.getIndent()}${elementVar}.addEventListener('${eventName}', (e) => ${handler});\n`;
        } else if (prop.name === 'content') {
            // Special handling for content property
            const value = this.generatePropertyValue(prop.value, stateVars);
            output += `${this.getIndent()}${elementVar}.textContent = ${value};\n`;
        } else {
            // Regular attribute
            const value = this.generatePropertyValue(prop.value, stateVars);
            output += `${this.getIndent()}${elementVar}.setAttribute('${prop.name}', ${value});\n`;
        }
        
        return output;
    }

    private generatePropertyValue(value: PropertyValueNode, stateVars: VariableDeclarationNode[]): string {
        if (!value) {
            return '""';
        }
        
        switch (value.type) {
            case 'StringLiteral':
                return `"${value.value}"`;

            case 'Identifier':
                return this.generateIdentifier(value, stateVars);
            
            case 'ContentExpression':
                // Template literal with interpolation
                const parts = value.parts.map(part => {
                    if (part.type === 'StringLiteral') {
                        return part.value;
                    } else {
                        // Identifier - needs interpolation
                        const expr = this.generateIdentifier(part as IdentifierNode, stateVars);
                        return `\${${expr}}`;
                    }
                }).join('');
                return `\`${parts}\``;
            
            case 'JsExpression':
                return this.generateExpression(value.expression, stateVars);
            
            default:
                return '""';
        }
    }

    private generateExpression(expr: ExpressionNode, stateVars: VariableDeclarationNode[]): string {
        switch (expr.type) {
            case 'AssignmentExpression':
                return this.generateAssignmentExpression(expr, stateVars);

            case 'ConditionalExpression':
                const condition = this.generateExpression(expr.condition, stateVars);
                const thenExpr = this.generateExpression(expr.thenExpression, stateVars);
                const elseExpr = this.generateExpression(expr.elseExpression, stateVars);
                return `(${condition} ? ${thenExpr} : ${elseExpr})`;

            case 'BinaryExpression':
                return this.generateBinaryExpression(expr, stateVars);
            
            case 'UnaryExpression':
                const operand = this.generateExpression(expr.operand, stateVars);
                // For readability
                const space = (expr.operator === '-' || expr.operator === '+') ? ' ' : '';
                return `${expr.operator}${space}${operand}`;
            
            case 'CallExpression':
                return this.generateCallExpression(expr, stateVars);
            
            case 'MemberExpression':
                const object = this.generateExpression(expr.object, stateVars);

                if (expr.object.type === 'Identifier' && (expr.object as IdentifierNode).name === 'props') {
                    return `this.props.${expr.property}`;
                }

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
                    // For compound assignments like +=, get the current value first
                    const currentValue = `this.${identifier}.get()`;
                    const operation = expr.operator.slice(0, -1);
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
        if (!expr.name) {
            throw new Error('Identifier has no name');
        }
        
        if (expr.name === 'props') {
            return 'this.props';
        }
        
        if (this.currentFunctionParams.includes(expr.name)) {
            return expr.name;
        }

        const isState = stateVars.some(v => v.identifier === expr.name);
        if (isState) {
            return `this.${expr.name}.get()`;
        }
        
        return `this.${expr.name}`;
    }

    private getIndent(): string {
        return '    '.repeat(this.indent);
    }
}