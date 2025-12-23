import { AdditiveExpressionContext, AssignmentExpressionContext, ComponentContext, ConditionalElementContext, ContentExpressionContext, ElementContext, EqualityExpressionContext, ExpressionContext, ExpressionStatementContext, FunctionDeclarationContext, IfStatementContext, ImportStatementContext, JsExpressionContext, LiteralContext, LogicalAndExpressionContext, LogicalOrExpressionContext, MultiplicativeExpressionContext, PostfixExpressionContext, PrimaryExpressionContext, ProgramContext, PropertyContext, PropertyValueContext, RegularElementContext, RelationalExpressionContext, ReturnStatementContext, ScriptBlockContext, SelectorContext, StatementContext, UnaryExpressionContext, VariableDeclarationContext } from "./generated/TSSParser.js";
import TSSVisitor from "./generated/TSSVisitor.js";
import { ASTNode } from "./nodes/ASTNode.js";
import { ConditionalElementNode, ElementNode, RegularElementNode } from "./nodes/elements/ElementNode.js";
import { ContentExpressionNode, JsExpressionNode, PropertyNode, PropertyValueNode } from "./nodes/elements/PropertyNode.js";
import { SelectorNode } from "./nodes/elements/SelectorNode.js";
import { AssignmentExpressionNode, BinaryExpressionNode, CallExpressionNode, ExpressionNode, IdentifierNode, MemberExpressionNode, UnaryExpressionNode } from "./nodes/ExpressionNode.js";
import { BooleanLiteralNode, LiteralNode, NullLiteralNode, NumberLiteralNode, StringLiteralNode } from "./nodes/LiteralNode.js";
import { ComponentNode } from "./nodes/program/ComponentNode.js";
import { DefaultImportNode, ImportStatementNode, NamedImportNode } from "./nodes/program/ImportStatementNode.js";
import { ProgramNode } from "./nodes/program/ProgramNode.js";
import { ScriptBlockNode } from "./nodes/scriptblock/ScriptBlockNode.js";
import { ExpressionStatementNode, FunctionDeclarationNode, IfStatementNode, ReturnStatementNode, StatementNode, VariableDeclarationNode } from "./nodes/scriptblock/StatementNode.js";

export default class TSSAstVisitor extends TSSVisitor<ASTNode> {

    // --- PROGRAM ---

    visitProgram = (ctx: ProgramContext): ProgramNode => {
        // Get all import statements
        const imports = ctx.importStatement_list().map(importCtx =>
            this.visitImportStatement(importCtx) as ImportStatementNode
        );

        // Get all components
        const components = ctx.component_list().map(componentCtx =>
            this.visitComponent(componentCtx) as ComponentNode
        );

        return {
            type: 'Program',
            importStatements: imports,
            components: components
        }
    }

    visitImportStatement = (ctx: ImportStatementContext): ImportStatementNode => {
        // Get source string
        const source = ctx.STRING().getText().slice(1, -1); // Remove quotes

        if (ctx.importList()) {
            // Named import import { a, b } from "module";
            const specifiers = ctx.importList().ID_list().map(idCtx => idCtx.getText());

            const namedImport: NamedImportNode = {
                type: 'NamedImport',
                specifiers: specifiers,
                source: source
            };
            return namedImport;
        } else {
            // Default import import defaultExport from "module";
            const specifier = ctx.ID().getText();

            const defaultImport: DefaultImportNode = {
                type: 'DefaultImport',
                specifier: specifier,
                source: source
            };
            return defaultImport;
        }
    }

    visitComponent = (ctx: ComponentContext): ComponentNode => {
        const name = ctx.ID().getText();

        const scriptBlockCtx = ctx.scriptBlock();
        const scriptBlock = scriptBlockCtx 
            ? this.visitScriptBlock(scriptBlockCtx) as ScriptBlockNode 
            : undefined;

        const elements = ctx.element_list().map(el => this.visitElement(el)) as ElementNode[];

        return {
            type: 'Component',
            name: name,
            scriptBlock: scriptBlock,
            elements: elements
        };
    }

    // --- SCRIPT BLOCK ---

    visitScriptBlock = (ctx: ScriptBlockContext): ScriptBlockNode => {
        const statements = ctx.statement_list().map(stmtCtx =>
            this.visitStatement(stmtCtx) as StatementNode
        );

        return {
            type: 'ScriptBlock',
            statements: statements
        };
    }

    // --- STATEMENTS ---

    visitStatement = (ctx: StatementContext): StatementNode => {
        if (ctx.variableDeclaration()) {
            return this.visitVariableDeclaration(ctx.variableDeclaration()) as VariableDeclarationNode;
        } else if (ctx.functionDeclaration()) {
            return this.visitFunctionDeclaration(ctx.functionDeclaration()) as FunctionDeclarationNode;
        } else if (ctx.returnStatement()) {
            return this.visitReturnStatement(ctx.returnStatement()) as ReturnStatementNode;
        } else if (ctx.ifStatement()) {
            return this.visitIfStatement(ctx.ifStatement()) as IfStatementNode;
        } else if (ctx.expressionStatement()) {
            return this.visitExpressionStatement(ctx.expressionStatement()) as ExpressionStatementNode;
        }
        throw new Error("Unsupported statement type");
    }

    visitVariableDeclaration = (ctx: VariableDeclarationContext): VariableDeclarationNode => {
        const identifier = ctx.ID().getText();
        let kind: 'var' | 'const' | 'state';

        if (ctx.STATE && ctx.STATE()) {
            kind = 'state';
        } else if (ctx.CONST()) {
            kind = 'const';
        } else {
            kind = 'var';
        }

        const initializer = ctx.expression() 
            ? this.visitExpression(ctx.expression()) as ExpressionNode 
            : undefined;

        return {
            type: 'VariableDeclaration',
            kind: kind,
            identifier: identifier,
            initializer: initializer
        };
    }

    visitFunctionDeclaration = (ctx: FunctionDeclarationContext): FunctionDeclarationNode => {
        const name = ctx.ID().getText();
        const parameters = ctx.parameterList() 
            ? ctx.parameterList().ID_list().map(id => id.getText())
            : [];
        const body = ctx.block().statement_list().map(stmt => 
            this.visitStatement(stmt) as StatementNode
        );

        return {
            type: 'FunctionDeclaration',
            name: name,
            parameters: parameters,
            body: body
        };
    }

    visitReturnStatement = (ctx: ReturnStatementContext): ReturnStatementNode => {
        const expression = ctx.expression() 
            ? this.visitExpression(ctx.expression()) as ExpressionNode 
            : undefined;

        return {
            type: 'ReturnStatement',
            expression: expression
        };
    }

    visitIfStatement = (ctx: IfStatementContext): IfStatementNode => {
        const condition = this.visitExpression(ctx.expression()) as ExpressionNode;
        const blocks = ctx.block_list();
        const thenBlock = blocks[0].statement_list().map(stmt => 
            this.visitStatement(stmt) as StatementNode
        );
        const elseBlock = blocks.length > 1
            ? blocks[1].statement_list().map(stmt => this.visitStatement(stmt) as StatementNode)
            : undefined;

        return {
            type: 'IfStatement',
            condition: condition,
            thenBlock: thenBlock,
            elseBlock: elseBlock
        };
    }

    visitExpressionStatement = (ctx: ExpressionStatementContext): ExpressionStatementNode => {
        return {
            type: 'ExpressionStatement',
            expression: this.visitExpression(ctx.expression()) as ExpressionNode
        };
    }

    // --- ELEMENTS ---

    visitElement = (ctx: ElementContext): ElementNode => {
        if (ctx.conditionalElement()) {
            return this.visitConditionalElement(ctx.conditionalElement()) as ConditionalElementNode;
        } else if (ctx.regularElement()) {
            return this.visitRegularElement(ctx.regularElement()) as RegularElementNode;
        }
        throw new Error("Unknown element type");
    }

    visitConditionalElement = (ctx: ConditionalElementContext): ConditionalElementNode => {
        const condition = this.visitExpression(ctx.expression()) as ExpressionNode;
        const children = ctx.element_list().map(el => this.visitElement(el) as ElementNode);

        return {
            type: 'ConditionalElement',
            condition: condition,
            children: children
        };
    }

    visitRegularElement = (ctx: RegularElementContext): RegularElementNode => {
        const selector = this.visitSelector(ctx.selector()) as SelectorNode;
        const properties = ctx.property_list().map(prop => 
            this.visitProperty(prop) as PropertyNode
        );
        const children = ctx.element_list().map(el => this.visitElement(el) as ElementNode);

        return {
            type: 'RegularElement',
            selector: selector,
            properties: properties,
            children: children
        };
    }

    visitSelector = (ctx: SelectorContext): SelectorNode => {
        const tag = ctx.tagSelector() ? ctx.tagSelector().ID().getText() : undefined;
        const id = ctx.idSelector() ? ctx.idSelector().ID().getText() : undefined;
        const classes = ctx.classSelector_list().map(cls => cls.ID().getText());
        
        // Check if this is a component reference (tag only, starts with uppercase)
        const isComponent = tag !== undefined && 
                        id === undefined && 
                        classes.length === 0 && 
                        tag[0] === tag[0].toUpperCase();

        return {
            type: 'Selector',
            tag: tag,
            id: id,
            classes: classes,
            isComponent: isComponent
        };
    }

    visitProperty = (ctx: PropertyContext): PropertyNode => {
        const name = ctx.ID().getText();
        const value = this.visitPropertyValue(ctx.propertyValue()) as PropertyValueNode;

        return {
            type: 'Property',
            name: name,
            value: value
        };
    }

    visitPropertyValue = (ctx: PropertyValueContext): PropertyValueNode => {
        if (ctx.stringLiteral()) {
            return this.visitStringLiteral(ctx.stringLiteral()) as StringLiteralNode;
        } else if (ctx.contentExpression()) {
            return this.visitContentExpression(ctx.contentExpression()) as ContentExpressionNode;
        } else if (ctx.jsExpression()) {
            return this.visitJsExpression(ctx.jsExpression()) as JsExpressionNode;
        }
        throw new Error("Unknown property value type");
    }

    visitContentExpression = (ctx: ContentExpressionContext): ContentExpressionNode => {
        const parts = ctx.contentPart_list().map(part => {
            if (part.stringLiteral()) {
                return this.visitStringLiteral(part.stringLiteral()) as StringLiteralNode;
            } else if (part.ID()) {
                const identifier: IdentifierNode = {
                    type: 'Identifier',
                    name: part.ID().getText()
                };
                return identifier;
            }
            throw new Error("Unknown content part type");
        });

        return {
            type: 'ContentExpression',
            parts: parts
        };
    }

    visitJsExpression = (ctx: JsExpressionContext): JsExpressionNode => {
        return {
            type: 'JsExpression',
            expression: this.visitExpression(ctx.expression()) as ExpressionNode
        };
    }

    // --- EXPRESSIONS ---

    visitExpression = (ctx: ExpressionContext): ExpressionNode => {
        return this.visitAssignmentExpression(ctx.assignmentExpression()) as ExpressionNode;
    }

    visitAssignmentExpression = (ctx: AssignmentExpressionContext): ExpressionNode => {
        const left = this.visitLogicalOrExpression(ctx.logicalOrExpression()) as ExpressionNode;
    
    if (ctx.assignmentExpression()) {
        // This is an assignment expression
        const right = this.visitAssignmentExpression(ctx.assignmentExpression()) as ExpressionNode;
        
        // Determine the operator from the context
        const text = ctx.getText();
        let operator: '=' | '+=' | '-=' | '*=' | '/=' = '=';
        
        if (text.includes('+=')) {
            operator = '+=';
        } else if (text.includes('-=')) {
            operator = '-=';
        } else if (text.includes('*=')) {
            operator = '*=';
        } else if (text.includes('/=')) {
            operator = '/=';
        }
        
        const assignmentExpr: AssignmentExpressionNode = {
            type: 'AssignmentExpression',
            operator: operator,
            left: left,
            right: right
        };
        
        return assignmentExpr;
    }
    
    return left;
    }

    visitLogicalOrExpression = (ctx: LogicalOrExpressionContext): ExpressionNode => {
        const operands = ctx.logicalAndExpression_list().map(expr => 
            this.visitLogicalAndExpression(expr) as ExpressionNode
        );

        if (operands.length === 1) {
            return operands[0];
        }

        // Build left-associative binary expression tree
        return operands.reduce((left, right) => {
            const binaryExpr: BinaryExpressionNode = {
                type: 'BinaryExpression',
                operator: '||',
                left: left,
                right: right
            };
            return binaryExpr;
        });
    }

    visitLogicalAndExpression = (ctx: LogicalAndExpressionContext): ExpressionNode => {
        const operands = ctx.equalityExpression_list().map(expr => 
            this.visitEqualityExpression(expr) as ExpressionNode
        );

        if (operands.length === 1) {
            return operands[0];
        }

        return operands.reduce((left, right) => {
            const binaryExpr: BinaryExpressionNode = {
                type: 'BinaryExpression',
                operator: '&&',
                left: left,
                right: right
            };
            return binaryExpr;
        });
    }

    visitEqualityExpression = (ctx: EqualityExpressionContext): ExpressionNode => {
        const operands = ctx.relationalExpression_list().map(expr => 
            this.visitRelationalExpression(expr) as ExpressionNode
        );

        if (operands.length === 1) {
            return operands[0];
        }

        // Get operator from the context text
        const text = ctx.getText();
        const operator = text.includes('==') ? '==' : '!=';

        return operands.reduce((left, right) => {
            const binaryExpr: BinaryExpressionNode = {
                type: 'BinaryExpression',
                operator: operator as '==' | '!=',
                left: left,
                right: right
            };
            return binaryExpr;
        });
    }

    visitRelationalExpression = (ctx: RelationalExpressionContext): ExpressionNode => {
        const operands = ctx.additiveExpression_list().map(expr => 
            this.visitAdditiveExpression(expr) as ExpressionNode
        );

        if (operands.length === 1) {
            return operands[0];
        }

        // Determine operator from context
        const text = ctx.getText();
        let operator: '<' | '>' | '<=' | '>=' = '<';
        if (text.includes('<=')) operator = '<=';
        else if (text.includes('>=')) operator = '>=';
        else if (text.includes('>')) operator = '>';
        else operator = '<';

        return operands.reduce((left, right) => {
            const binaryExpr: BinaryExpressionNode = {
                type: 'BinaryExpression',
                operator: operator,
                left: left,
                right: right
            };
            return binaryExpr;
        });
    }

    visitAdditiveExpression = (ctx: AdditiveExpressionContext): ExpressionNode => {
        const operands = ctx.multiplicativeExpression_list().map(expr => 
            this.visitMultiplicativeExpression(expr) as ExpressionNode
        );

        if (operands.length === 1) {
            return operands[0];
        }

        // Determine operator
        const text = ctx.getText();
        const operator = text.includes('+') ? '+' : '-';

        return operands.reduce((left, right) => {
            const binaryExpr: BinaryExpressionNode = {
                type: 'BinaryExpression',
                operator: operator as '+' | '-',
                left: left,
                right: right
            };
            return binaryExpr;
        });
    }

    visitMultiplicativeExpression = (ctx: MultiplicativeExpressionContext): ExpressionNode => {
        const operands = ctx.unaryExpression_list().map(expr => 
            this.visitUnaryExpression(expr) as ExpressionNode
        );

        if (operands.length === 1) {
            return operands[0];
        }

        // Determine operator
        const text = ctx.getText();
        let operator: '*' | '/' | '%' = '*';
        if (text.includes('%')) operator = '%';
        else if (text.includes('/')) operator = '/';
        else operator = '*';

        return operands.reduce((left, right) => {
            const binaryExpr: BinaryExpressionNode = {
                type: 'BinaryExpression',
                operator: operator,
                left: left,
                right: right
            };
            return binaryExpr;
        });
    }

    visitUnaryExpression = (ctx: UnaryExpressionContext): ExpressionNode => {
        // Check if there's a unary operator
        const text = ctx.getText();
        const postfix = this.visitPostfixExpression(ctx.postfixExpression()) as ExpressionNode;

        // If the text starts with !, -, or +, it's a unary expression
        if (text.startsWith('!') || text.startsWith('-') || text.startsWith('+')) {
            const operator = text[0] as '!' | '-' | '+';
            const unaryExpr: UnaryExpressionNode = {
                type: 'UnaryExpression',
                operator: operator,
                operand: postfix
            };
            return unaryExpr;
        }

        return postfix;
    }

    visitPostfixExpression = (ctx: PostfixExpressionContext): ExpressionNode => {
        let expr = this.visitPrimaryExpression(ctx.primaryExpression()) as ExpressionNode;

        // Process call and member suffixes in order
        const callSuffixes = ctx.callSuffix_list();
        const memberSuffixes = ctx.memberSuffix_list();
        
        // We need to process them in the order they appear
        // For simplicity, we'll process all member accesses then all calls
        // A more robust solution would interleave them based on position
        
        for (const memberSuffix of memberSuffixes) {
            const memberExpr: MemberExpressionNode = {
                type: 'MemberExpression',
                object: expr,
                property: memberSuffix.ID().getText()
            };
            expr = memberExpr;
        }

        for (const callSuffix of callSuffixes) {
            const args = callSuffix.argumentList() 
                ? callSuffix.argumentList().expression_list().map(e => 
                    this.visitExpression(e) as ExpressionNode
                )
                : [];
            
            const callExpr: CallExpressionNode = {
                type: 'CallExpression',
                callee: expr,
                arguments: args
            };
            expr = callExpr;
        }

        return expr;
    }

    visitPrimaryExpression = (ctx: PrimaryExpressionContext): ExpressionNode => {
        if (ctx.ID()) {
            const identifier: IdentifierNode = {
                type: 'Identifier',
                name: ctx.ID().getText()
            };
            return identifier;
        } else if (ctx.literal()) {
            return this.visitLiteral(ctx.literal()) as LiteralNode;
        } else if (ctx.expression()) {
            // Parenthesized expression
            return this.visitExpression(ctx.expression()) as ExpressionNode;
        }
        throw new Error("Unknown primary expression type");
    }

    visitLiteral = (ctx: LiteralContext): LiteralNode => {
        if (ctx.stringLiteral()) {
            return this.visitStringLiteral(ctx.stringLiteral()) as StringLiteralNode;
        } else if (ctx.NUMBER()) {
            const numberLiteral: NumberLiteralNode = {
                type: 'NumberLiteral',
                value: parseFloat(ctx.NUMBER().getText())
            };
            return numberLiteral;
        } else if (ctx.BOOLEAN()) {
            const booleanLiteral: BooleanLiteralNode = {
                type: 'BooleanLiteral',
                value: ctx.BOOLEAN().getText() === 'true'
            };
            return booleanLiteral;
        } else if (ctx.NULL()) {
            const nullLiteral: NullLiteralNode = {
                type: 'NullLiteral',
                value: null
            };
            return nullLiteral;
        }
        throw new Error("Unknown literal type");
    }

    visitStringLiteral = (ctx: any): StringLiteralNode => {
        // Remove quotes from string
        const text = ctx.STRING().getText();
        return {
            type: 'StringLiteral',
            value: text.slice(1, -1) // Remove surrounding quotes
        };
    }

}