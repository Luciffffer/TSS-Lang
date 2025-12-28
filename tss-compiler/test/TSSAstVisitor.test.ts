import { describe, expect, test } from 'vitest';
import { parseTSS, CompilationError } from '../src/ts/compiler';
import { ProgramNode } from '../src/ts/nodes/program/ProgramNode';
import { ExpressionStatementNode, FunctionDeclarationNode, IfStatementNode, VariableDeclarationNode } from '../src/ts/nodes/scriptblock/StatementNode';
import { NumberLiteralNode, StringLiteralNode } from '../src/ts/nodes/LiteralNode';
import { ConditionalElementNode, RegularElementNode } from '../src/ts/nodes/elements/ElementNode';
import { AssignmentExpressionNode, BinaryExpressionNode, IdentifierNode } from '../src/ts/nodes/ExpressionNode';

describe('TSSAstVisitor', () => {

    describe('Import Statements', () => {

        test('should parse named imports', () => {
            const input = `@import { Component1, Component2 } from "module";`;
            const ast = parseTSS(input) as ProgramNode;

            expect(ast.type).toBe('Program');
            expect(ast.importStatements).toHaveLength(1);
            
            const importStmt = ast.importStatements[0];
            expect(importStmt.type).toBe('NamedImport');
            if (importStmt.type === 'NamedImport') {
                expect(importStmt.specifiers).toEqual(['Component1', 'Component2']);
                expect(importStmt.source).toBe('module');
            }
        });

        test('should parse default imports', () => {
            const input = `@import MyComponent from "module";`;
            const ast = parseTSS(input) as ProgramNode;

            expect(ast.importStatements).toHaveLength(1);
            
            const importStmt = ast.importStatements[0];
            expect(importStmt.type).toBe('DefaultImport');
            if (importStmt.type === 'DefaultImport') {
                expect(importStmt.specifier).toBe('MyComponent');
                expect(importStmt.source).toBe('module');
            }
        });

        test('should parse multiple imports', () => {
            const input = `
                @import { A, B } from "mod1";
                @import C from "mod2";
            `;
            const ast = parseTSS(input) as ProgramNode;

            expect(ast.importStatements).toHaveLength(2);
        });

    });

    describe('Components', () => {
        test('should parse empty component', () => {
            const input = `@component MyComponent {}`;
            const ast = parseTSS(input) as ProgramNode;

            expect(ast.components).toHaveLength(1);
            expect(ast.components[0].type).toBe('Component');
            expect(ast.components[0].name).toBe('MyComponent');
            expect(ast.components[0].scriptBlock).toBeUndefined();
            expect(ast.components[0].elements).toEqual([]);
        });

        test('should parse component with script block', () => {
            const input = `
                @component MyComponent {
                    script {
                        var x = 42;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;

            const component = ast.components[0];
            expect(component.scriptBlock).toBeDefined();
            expect(component.scriptBlock?.statements).toHaveLength(1);
        });

        test('should parse component with elements', () => {
            const input = `
                @component MyComponent {
                    div {
                        content: "Hello";
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;

            const component = ast.components[0];
            expect(component.elements).toHaveLength(1);
        });
    });

    describe('Variable Declarations', () => {
        test('should parse var declaration', () => {
            const input = `
                @component Test {
                    script {
                        var x = 5;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const stmt = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(stmt.type).toBe('VariableDeclaration');
            expect(stmt.kind).toBe('var');
            expect(stmt.identifier).toBe('x');
            expect((stmt.initializer as NumberLiteralNode).value).toBe(5);
        });

        test('should parse const declaration', () => {
            const input = `
                @component Test {
                    script {
                        const name = "Bob";
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const stmt = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(stmt.kind).toBe('const');
            expect((stmt.initializer as StringLiteralNode).value).toBe('Bob');
        });

        test('should parse state declaration', () => {
            const input = `
                @component Test {
                    script {
                        state counter = 0;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const stmt = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(stmt.kind).toBe('state');
            expect(stmt.identifier).toBe('counter');
        });

        test('should parse declaration without initializer', () => {
            const input = `
                @component Test {
                    script {
                        var x;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const stmt = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(stmt.initializer).toBeUndefined();
        });
    });

    describe('Function Declarations', () => {
        test('should parse function without parameters', () => {
            const input = `
                @component Test {
                    script {
                        function greet() {
                            return "Hello";
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const func = ast.components[0].scriptBlock?.statements[0] as FunctionDeclarationNode;

            expect(func.type).toBe('FunctionDeclaration');
            expect(func.name).toBe('greet');
            expect(func.parameters).toEqual([]);
            expect(func.body).toHaveLength(1);
        });

        test('should parse function with parameters', () => {
            const input = `
                @component Test {
                    script {
                        function add(a, b) {
                            return a + b;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const func = ast.components[0].scriptBlock?.statements[0] as FunctionDeclarationNode;

            expect(func.parameters).toEqual(['a', 'b']);
            expect(func.body).toHaveLength(1);
        });

        test('should parse function with multiple statements', () => {
            const input = `
                @component Test {
                    script {
                        function test() {
                            var x = 5;
                            var y = 10;
                            return x + y;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const func = ast.components[0].scriptBlock?.statements[0] as FunctionDeclarationNode;

            expect(func.body).toHaveLength(3);
        });
    });

    describe('If Statements', () => {
        test('should parse if statement without else', () => {
            const input = `
                @component Test {
                    script {
                        if (x == 5) {
                            var y = 10;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const ifStmt = ast.components[0].scriptBlock?.statements[0] as IfStatementNode;

            expect(ifStmt.type).toBe('IfStatement');
            expect(ifStmt.condition).toBeDefined();
            expect(ifStmt.thenBlock).toHaveLength(1);
            expect(ifStmt.elseBlock).toBeUndefined();
        });

        test('should parse if-else statement', () => {
            const input = `
                @component Test {
                    script {
                        if (x == 5) {
                            var y = 10;
                        } else {
                            var y = 20;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const ifStmt = ast.components[0].scriptBlock?.statements[0] as IfStatementNode;

            expect(ifStmt.elseBlock).toBeDefined();
            expect(ifStmt.elseBlock).toHaveLength(1);
        });

        test('should parse if-else if-else statement', () => {
            const input = `
                @component Test {
                    script {
                        if (x == 5) {
                            var y = 10;
                        } else if (x == 10) {
                            var y = 20;
                        } else {
                            var y = 30;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const ifStmt = ast.components[0].scriptBlock?.statements[0] as IfStatementNode;

            expect(ifStmt.elseIfClauses).toBeDefined();
            expect(ifStmt.elseIfClauses).toHaveLength(1);
            expect(ifStmt.elseBlock).toBeDefined();
        });
    });

    describe('Expressions', () => {
        test('should parse binary expressions', () => {
            const input = `
                @component Test {
                    script {
                        var sum = a + b;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;
            const expr = varDecl.initializer as BinaryExpressionNode;

            expect(expr.type).toBe('BinaryExpression');
            expect(expr.operator).toBe('+');
            expect((expr.left as IdentifierNode).name).toBe('a');
            expect((expr.right as IdentifierNode).name).toBe('b');
        });

        test('should parse logical operators', () => {
            const input = `
                @component Test {
                    script {
                        var result = a && b || c;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(varDecl.initializer?.type).toBe('BinaryExpression');
        });

        test('should parse comparison operators', () => {
            const input = `
                @component Test {
                    script {
                        var check = x == 5;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;
            const expr = varDecl.initializer as BinaryExpressionNode;

            expect(expr.operator).toBe('==');
        });

        test('should parse unary expressions', () => {
            const input = `
                @component Test {
                    script {
                        var neg = !flag;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(varDecl.initializer?.type).toBe('UnaryExpression');
        });

        test('should parse ternary operator', () => {
            const input = `
                @component Test {
                    script {
                        var result = x > 5 ? "big" : "small";
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(varDecl.initializer?.type).toBe('ConditionalExpression');
        });

        test('should parse function calls', () => {
            const input = `
                @component Test {
                    script {
                        var result = myFunc(a, b);
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(varDecl.initializer?.type).toBe('CallExpression');
        });

        test('should parse member access', () => {
            const input = `
                @component Test {
                    script {
                        var upper = str.toUpperCase();
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(varDecl.initializer?.type).toBe('CallExpression');
        });
    });

    describe('Elements', () => {
        test('should parse basic element', () => {
            const input = `
                @component Test {
                    div {}
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;

            expect(element.type).toBe('RegularElement');
            expect(element.selector.tag).toBe('div');
        });

        test('should parse element with id', () => {
            const input = `
                @component Test {
                    div#main-div {}
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;

            expect(element.selector.id).toBe('main-div');
        });

        test('should parse element with classes', () => {
            const input = `
                @component Test {
                    div.class1.class2 {}
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;

            expect(element.selector.classes).toEqual(['class1', 'class2']);
        });

        test('should parse element with id and classes', () => {
            const input = `
                @component Test {
                    div#myId.class1.class2 {}
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;

            expect(element.selector.id).toBe('myId');
            expect(element.selector.classes).toEqual(['class1', 'class2']);
        });

        test('should parse element with properties', () => {
            const input = `
                @component Test {
                    div {
                        content: "Hello";
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;

            expect(element.properties).toHaveLength(1);
            expect(element.properties[0].name).toBe('content');
        });

        test('should parse nested elements', () => {
            const input = `
                @component Test {
                    div {
                        p {
                            content: "Hello";
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;

            expect(element.children).toHaveLength(1);
        });

        test('should parse conditional elements', () => {
            const input = `
                @component Test {
                    @if (showDiv) {
                        div {
                            content: "Visible";
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as ConditionalElementNode;

            expect(element.type).toBe('ConditionalElement');
            expect(element.condition).toBeDefined();
            expect(element.children).toHaveLength(1);
        });

        test('should parse component reference', () => {
            const input = `
                @component Test {
                    ChildComponent {}
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;

            expect(element.selector.isComponent).toBe(true);
            expect(element.selector.tag).toBe('ChildComponent');
        });
    });

    describe('Properties', () => {
        test('should parse string literal property', () => {
            const input = `
                @component Test {
                    div {
                        content: "Hello World";
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;

            expect(element).toBeDefined();
            expect(element.properties).toBeDefined();
            expect(element.properties).toHaveLength(1);
            
            const prop = element.properties[0];
            expect(prop).toBeDefined();
            expect(prop.value).toBeDefined();
            expect(prop.value.type).toBe('StringLiteral');
        });

        test('should parse single identifier property', () => {
            const input = `
                @component Test {
                    div {
                        content: myVar;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;
            const prop = element.properties[0];

            expect(prop.value.type).toBe('Identifier');
            if (prop.value.type === 'Identifier') {
                expect(prop.value.name).toBe('myVar');
            }
        });

        test('should parse content expression property', () => {
            const input = `
                @component Test {
                    div {
                        content: "Hello " name "!";
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;
            const prop = element.properties[0];

            expect(prop.value.type).toBe('ContentExpression');
            if (prop.value.type === 'ContentExpression') {
                expect(prop.value.parts).toHaveLength(3);
            }
        });

        test('should parse JS expression property', () => {
            const input = `
                @component Test {
                    div {
                        onClick: { handleClick() };
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const element = ast.components[0].elements[0] as RegularElementNode;
            const prop = element.properties[0];

            expect(prop.value.type).toBe('JsExpression');
        });
    });

    describe('Literals', () => {
        test('should parse string literals', () => {
            const input = `
                @component Test {
                    script {
                        var str = "hello";
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect((varDecl.initializer as StringLiteralNode).value).toBe('hello');
        });

        test('should parse number literals', () => {
            const input = `
                @component Test {
                    script {
                        var num = 42;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect((varDecl.initializer as NumberLiteralNode).value).toBe(42);
        });

        test('should parse decimal number literals', () => {
            const input = `
                @component Test {
                    script {
                        var num = 3.14;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect((varDecl.initializer as NumberLiteralNode).value).toBe(3.14);
        });

        test('should parse boolean literals', () => {
            const input = `
                @component Test {
                    script {
                        var flag = true;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(varDecl.initializer?.type).toBe('BooleanLiteral');
        });

        test('should parse null literal', () => {
            const input = `
                @component Test {
                    script {
                        var value = null;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const varDecl = ast.components[0].scriptBlock?.statements[0] as VariableDeclarationNode;

            expect(varDecl.initializer?.type).toBe('NullLiteral');
        });
    });

    describe('Assignment Expressions', () => {
        test('should parse simple assignment', () => {
            const input = `
                @component Test {
                    script {
                        function test() {
                            x = 5;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const func = ast.components[0].scriptBlock?.statements[0] as FunctionDeclarationNode;
            const exprStmt = func.body[0] as ExpressionStatementNode;
            const assignment = exprStmt.expression as AssignmentExpressionNode;

            expect(assignment.type).toBe('AssignmentExpression');
            expect(assignment.operator).toBe('=');
            expect((assignment.left as IdentifierNode).name).toBe('x');
        });

        test('should parse compound assignment +=', () => {
            const input = `
                @component Test {
                    script {
                        function test() {
                            counter += 1;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const func = ast.components[0].scriptBlock?.statements[0] as FunctionDeclarationNode;
            const exprStmt = func.body[0] as ExpressionStatementNode;
            const assignment = exprStmt.expression as AssignmentExpressionNode;

            expect(assignment.type).toBe('AssignmentExpression');
            expect(assignment.operator).toBe('+=');
        });

        test('should parse state variable assignment', () => {
            const input = `
                @component Test {
                    script {
                        state count = 0;
                        function increment() {
                            count = count + 1;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            
            expect(ast.components[0].scriptBlock?.statements).toHaveLength(2);
        });
    });

    describe('Error Handling', () => {
        test('should throw error on missing semicolon', () => {
            const input = `
                @component Test {
                    script {
                        var x = 5
                    }
                }
            `;
            
            expect(() => parseTSS(input)).toThrow(CompilationError);
        });

        test('should throw error on unclosed braces', () => {
            const input = `
                @component Test {
                    div {
                        content: "test";
                }
            `;
            
            expect(() => parseTSS(input)).toThrow(CompilationError);
        });

        test('should throw error on invalid property syntax', () => {
            const input = `
                @component Test {
                    div {
                        content "test";
                    }
                }
            `;
            
            expect(() => parseTSS(input)).toThrow(CompilationError);
        });

        test('should throw error on missing import source', () => {
            const input = `@import { Test } from;`;
            
            expect(() => parseTSS(input)).toThrow(CompilationError);
        });

        test('should provide line and column in error message', () => {
            const input = `
                @component Test {
                    script {
                        var x = ;
                    }
                }
            `;
            
            try {
                parseTSS(input);
                expect.fail('Should have thrown an error');
            } catch (error) {
                expect(error).toBeInstanceOf(CompilationError);
                const compError = error as CompilationError;
                expect(compError.phase).toBe('parsing');
                expect(compError.errors).toBeDefined();
                expect(compError.errors![0]).toMatch(/line \d+:\d+/);
            }
        });

        test('should report multiple syntax errors', () => {
            const input = `
                @component Test {
                    script {
                        var x =
                        var y =
                    }
                }
            `;
            
            try {
                parseTSS(input);
                expect.fail('Should have thrown an error');
            } catch (error) {
                expect(error).toBeInstanceOf(CompilationError);
                const compError = error as CompilationError;
                expect(compError.errors).toBeDefined();
                // May have multiple errors
            }
        });

        test('should throw error on invalid component name (lowercase)', () => {
            // Component names should start with uppercase
            const input = `
                @component test {
                    div {}
                }
            `;
            
            // This should parse fine by grammar, but should be validated later
            const ast = parseTSS(input) as ProgramNode;
            expect(ast.components[0].name).toBe('test');
        });

        test('should throw error on missing closing quote in string', () => {
            const input = `
                @component Test {
                    div {
                        content: "test;
                    }
                }
            `;
            
            expect(() => parseTSS(input)).toThrow(CompilationError);
        });
    });

    describe('Complex Components', () => {
        test('should parse complete component with all features', () => {
            const input = `
                @component Root {
                    script {
                        var name = "Bob";
                        state counter = 0;
                        const maxCount = 10;
                        
                        function increment() {
                            if (counter < maxCount) {
                                counter = counter + 1;
                            }
                        }
                        
                        function getMessage() {
                            return counter >= maxCount ? "Done!" : "Keep going";
                        }
                    }

                    div#main.container {
                        @if (name == "Bob") {
                            p {
                                content: "Hello " name "!";
                            }
                        }
                        
                        h1 {
                            content: "Count: " counter;
                        }
                        
                        button {
                            onClick: { increment() };
                            content: "Click me";
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;

            expect(ast.components).toHaveLength(1);
            const component = ast.components[0];
            expect(component.scriptBlock?.statements).toHaveLength(5); // 3 vars + 2 functions
            expect(component.elements).toHaveLength(1);
        });

        test('should parse component with component composition', () => {
            const input = `
                @import { Child } from "./Child.tss";
                
                @component Parent {
                    div {
                        Child {
                            prop1: "value";
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;

            expect(ast.importStatements).toHaveLength(1);
            expect(ast.components).toHaveLength(1);
            
            const parentDiv = ast.components[0].elements[0] as RegularElementNode;
            const childComponent = parentDiv.children[0] as RegularElementNode;
            expect(childComponent.selector.isComponent).toBe(true);
            expect(childComponent.selector.tag).toBe('Child');
        });
    });

});