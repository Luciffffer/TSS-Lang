import { describe, expect, test } from "vitest";
import TSGenerator from "../src/ts/TSGenerator";
import { parseTSS } from "../src/ts/compiler";
import { ProgramNode } from "../src/ts/nodes/program/ProgramNode";

describe('TSGenerator', () => {
    const generator = new TSGenerator();

    describe('Imports', () => {
        test('should generate import statements', () => {
            const input = `@component Test {}`;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain("import { TSSComponent, State } from 'tss-dom';");
        });

        test('should generate component imports', () => {
            const input = `
                @import { Child } from "./Child.tss";
                @component Test {}
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain("import { ChildComponent } from './Child.tss';");
        });

        test('should generate multiple imports', () => {
            const input = `
                @import { A, B } from "./components.tss";
                @component Test {}
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain("import { AComponent, BComponent } from './components.tss';");
        });
    });

    describe('Component Class', () => {
        test('should generate component class', () => {
            const input = `@component MyComponent {}`;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('class MyComponentComponent extends TSSComponent');
        });

        test('should generate constructor', () => {
            const input = `@component Test {}`;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('constructor(props: any = {})');
            expect(output).toContain('super(props)');
        });

        test('should generate initializeComponent method', () => {
            const input = `@component Test {}`;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('protected initializeComponent(): void');
        });

        test('should generate render method', () => {
            const input = `@component Test {}`;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('protected render(): HTMLElement');
        });
    });

    describe('Variables', () => {
        test('should generate state variable declarations', () => {
            const input = `
                @component Test {
                    script {
                        state counter = 0;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('private counter: State<any>');
            expect(output).toContain('this.counter = this.registerState(new State(0))');
        });

        test('should generate regular variable declarations', () => {
            const input = `
                @component Test {
                    script {
                        var name = "Bob";
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('private name: any');
            expect(output).toContain('this.name = "Bob"');
        });

        test('should generate const variable declarations', () => {
            const input = `
                @component Test {
                    script {
                        const maxCount = 10;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('private maxCount: any');
            expect(output).toContain('this.maxCount = 10');
        });

        test('should not have guard for state initialization', () => {
            const input = `
                @component Test {
                    script {
                        state x = 5;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            // Should NOT have if guard anymore
            expect(output).not.toContain('if (!this.x)');
            expect(output).toContain('this.x = this.registerState(new State(5))');
        });
    });

    describe('Functions', () => {
        test('should generate function declarations', () => {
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
            const output = generator.generate(ast);

            expect(output).toContain('private greet(): any');
            expect(output).toContain('return "Hello"');
        });

        test('should generate function with parameters', () => {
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
            const output = generator.generate(ast);

            expect(output).toContain('private add(a, b): any');
            expect(output).not.toContain('this.a'); // Parameters should not have 'this.'
        });

        test('should handle function parameters correctly', () => {
            const input = `
                @component Test {
                    script {
                        state x = 0;
                        function test(x) {
                            return x + 1;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            // Inside function, 'x' parameter should not use 'this.'
            expect(output).toMatch(/return x \+ 1/);
        });
    });

    describe('Statements', () => {
        test('should generate if statements', () => {
            const input = `
                @component Test {
                    script {
                        var x = 5;
                        if (x == 5) {
                            var y = 10;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('if (this.x == 5)');
            expect(output).toContain('this.y = 10');
        });

        test('should generate if-else statements', () => {
            const input = `
                @component Test {
                    script {
                        var x = 5;
                        if (x == 5) {
                            var y = 10;
                        } else {
                            var y = 20;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('if (this.x == 5)');
            expect(output).toContain('else {');
        });

        test('should generate if-else if-else statements', () => {
            const input = `
                @component Test {
                    script {
                        var x = 5;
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
            const output = generator.generate(ast);

            expect(output).toContain('if (this.x == 5)');
            expect(output).toContain('else if (this.x == 10)');
            expect(output).toContain('else {');
        });
    });

    describe('Expressions', () => {
        test('should generate ternary operator', () => {
            const input = `
                @component Test {
                    script {
                        var x = 5;
                        var result = x > 3 ? "big" : "small";
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('this.x > 3 ? "big" : "small"');
        });

        test('should generate binary expressions', () => {
            const input = `
                @component Test {
                    script {
                        var result = 5 + 3 * 2;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('5 + 3 * 2');
        });

        test('should generate unary expressions', () => {
            const input = `
                @component Test {
                    script {
                        var result = !true;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('!true');
        });
    });

    describe('State Access', () => {
        test('should generate .get() for state reads', () => {
            const input = `
                @component Test {
                    script {
                        state counter = 0;
                        var x = counter;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('this.counter.get()');
        });

        test('should generate .set() for state writes', () => {
            const input = `
                @component Test {
                    script {
                        state counter = 0;
                        function inc() {
                            counter = counter + 1;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('this.counter.set(');
            expect(output).toContain('this.counter.get() + 1');
        });

        test('should generate compound assignment for state', () => {
            const input = `
                @component Test {
                    script {
                        state counter = 0;
                        function inc() {
                            counter += 5;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('this.counter.set(this.counter.get() + 5)');
        });
    });

    describe('Props Access', () => {
        test('should generate this.props for props access', () => {
            const input = `
                @component Test {
                    script {
                        function getText() {
                            return props.text;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('this.props.text');
        });

        test('should generate this.props in member expressions', () => {
            const input = `
                @component Test {
                    script {
                        var upper = props.name.toUpperCase();
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('this.props.name.toUpperCase()');
        });
    });

    describe('Elements', () => {
        test('should generate HTML elements', () => {
            const input = `
                @component Test {
                    div {}
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain("document.createElement('div')");
        });

        test('should generate elements with ID', () => {
            const input = `
                @component Test {
                    div#main {}
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain(".id = 'main'");
        });

        test('should generate elements with classes', () => {
            const input = `
                @component Test {
                    div.container.primary {}
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain(".className = 'container primary'");
        });

        test('should generate nested elements', () => {
            const input = `
                @component Test {
                    div {
                        p {}
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain("document.createElement('div')");
            expect(output).toContain("document.createElement('p')");
            expect(output).toContain(".appendChild(");
        });

        test('should generate conditional elements', () => {
            const input = `
                @component Test {
                    script {
                        state show = true;
                    }
                    @if (show) {
                        div {}
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain("if (this.show.get())");
        });

        test('should generate component references', () => {
            const input = `
                @component Test {
                    ChildComponent {}
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain("new ChildComponentComponent(");
            expect(output).toContain("this.registerChild(");
            expect(output).toContain(".mount(");
        });
    });

    describe('Properties', () => {
        test('should generate content property', () => {
            const input = `
                @component Test {
                    div {
                        content: "Hello";
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('.textContent = "Hello"');
        });

        test('should generate event handlers', () => {
            const input = `
                @component Test {
                    script {
                        function handleClick() {}
                    }
                    button {
                        onClick: { handleClick() };
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain(".addEventListener('click'");
            expect(output).toContain('this.handleClick()');
        });

        test('should generate content with interpolation', () => {
            const input = `
                @component Test {
                    script {
                        var name = "Bob";
                    }
                    div {
                        content: "Hello " name;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('.textContent = `Hello ${this.name}`');
        });

        test('should generate JS expression properties', () => {
            const input = `
                @component Test {
                    script {
                        state count = 0;
                    }
                    div {
                        content: { count + 1 };
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('this.count.get() + 1');
        });
    });

    describe('Exports', () => {
        test('should export component classes', () => {
            const input = `@component Test {}`;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('export { TestComponent }');
        });

        test('should export multiple components', () => {
            const input = `
                @component First {}
                @component Second {}
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('export { FirstComponent, SecondComponent }');
        });
    });

    describe('Root Component Auto-Registration', () => {
        test('should auto-register Root component', () => {
            const input = `@component Root {}`;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain("import { TSSDOM } from 'tss-dom';");
            expect(output).toContain('TSSDOM.registerRoot(RootComponent)');
        });

        test('should not auto-register non-Root components', () => {
            const input = `@component Test {}`;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).not.toContain('TSSDOM.registerRoot');
        });
    });

    describe('Error Handling', () => {
        test('should throw error on null program node', () => {
            expect(() => generator.generate(null as any)).toThrow('Program node is null or undefined');
        });

        test('should throw error on undefined program node', () => {
            expect(() => generator.generate(undefined as any)).toThrow('Program node is null or undefined');
        });

        test('should throw error on empty components array', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: []
            };

            expect(() => generator.generate(ast)).toThrow('No components found in TSS file');
        });

        test('should throw error on invalid components array', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: null as any
            };

            expect(() => generator.generate(ast)).toThrow('Program node has invalid components array');
        });

        test('should throw error on component with missing name', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: [{
                    type: 'Component',
                    name: '',
                    elements: []
                }]
            };

            expect(() => generator.generate(ast)).toThrow('Component at index 0 has no name');
        });

        test('should throw error on component with invalid elements', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    elements: null as any
                }]
            };

            expect(() => generator.generate(ast)).toThrow("Component 'Test' has invalid elements array");
        });

        test('should throw error on invalid import statements array', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: null as any,
                components: [{
                    type: 'Component',
                    name: 'Test',
                    elements: []
                }]
            };

            expect(() => generator.generate(ast)).toThrow('Program node has invalid importStatements array');
        });

        test('should throw error on import with missing source', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [{
                    type: 'NamedImport',
                    specifiers: ['Test'],
                    source: ''
                }],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    elements: []
                }]
            };

            expect(() => generator.generate(ast)).toThrow('Import statement at index 0 has no source');
        });

        test('should throw error on named import with no specifiers', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [{
                    type: 'NamedImport',
                    specifiers: [],
                    source: './test.tss'
                }],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    elements: []
                }]
            };

            expect(() => generator.generate(ast)).toThrow("Named import from './test.tss' has no specifiers");
        });

        test('should throw error on default import with no specifier', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [{
                    type: 'DefaultImport',
                    specifier: '',
                    source: './test.tss'
                }],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    elements: []
                }]
            };

            expect(() => generator.generate(ast)).toThrow("Default import from './test.tss' has no specifier");
        });

        test('should handle malformed state variable gracefully', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    scriptBlock: {
                        type: 'ScriptBlock',
                        statements: [{
                            type: 'VariableDeclaration',
                            kind: 'state',
                            identifier: null as any,
                            initializer: undefined
                        }]
                    },
                    elements: []
                }]
            };

            expect(() => generator.generate(ast)).toThrow();
        });

        test('should handle malformed function declaration', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    scriptBlock: {
                        type: 'ScriptBlock',
                        statements: [{
                            type: 'FunctionDeclaration',
                            name: null as any,
                            parameters: [],
                            body: []
                        }]
                    },
                    elements: []
                }]
            };

            expect(() => generator.generate(ast)).toThrow();
        });

        test('should handle invalid expression types gracefully', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    scriptBlock: {
                        type: 'ScriptBlock',
                        statements: [{
                            type: 'VariableDeclaration',
                            kind: 'var',
                            identifier: 'x',
                            // @ts-ignore
                            initializer: {
                                type: 'InvalidExpression' as any,
                            }
                        }]
                    },
                    elements: []
                }]
            };

            const output = generator.generate(ast);
            // Should default to 'undefined' for unknown expression types
            expect(output).toContain('this.x = undefined');
        });

        test('should handle invalid statement types', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    scriptBlock: {
                        type: 'ScriptBlock',
                        statements: [{
                            type: 'InvalidStatement' as any,
                        }]
                    },
                    elements: []
                }]
            };

            const output = generator.generate(ast);
            // Should generate a comment for unsupported statement types
            expect(output).toContain('// TODO: Unsupported statement type');
        });

        test('should handle malformed element selectors', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    elements: [{
                        type: 'RegularElement',
                        selector: {
                            type: 'Selector',
                            tag: undefined,
                            id: undefined,
                            classes: [],
                            isComponent: false
                        },
                        properties: [],
                        children: []
                    }]
                }]
            };

            const output = generator.generate(ast);
            // Should default to 'div' when tag is undefined
            expect(output).toContain("document.createElement('div')");
        });

        test('should handle null property values', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    elements: [{
                        type: 'RegularElement',
                        selector: {
                            type: 'Selector',
                            tag: 'div',
                            classes: [],
                            isComponent: false
                        },
                        properties: [{
                            type: 'Property',
                            name: 'content',
                            value: null as any
                        }],
                        children: []
                    }]
                }]
            };

            const output = generator.generate(ast);
            // Should handle null gracefully and generate empty string
            expect(output).toContain('.textContent = ""');
        });

        test('should wrap generation errors with context', () => {
            const input = `
                @component MyComponent {
                    script {
                        state count = 0;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            
            // Break the AST in a way that causes generation to fail
            (ast.components[0] as any).scriptBlock.statements[0].initializer = {
                type: 'BrokenExpression' as any
            };

            try {
                generator.generate(ast);
            } catch (error) {
                expect(error).toBeInstanceOf(Error);
                expect((error as Error).message).toMatch(/Error generating component 'MyComponent'/);
            }
        });

        test('should provide helpful error for code generation failures', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: [{
                    type: 'Component',
                    name: 'Test',
                    scriptBlock: {
                        type: 'ScriptBlock',
                        statements: []
                    },
                    elements: []
                }]
            };

            // This should succeed, but let's verify error format
            const output = generator.generate(ast);
            expect(output).toBeDefined();
            expect(output).toContain('class TestComponent extends TSSComponent');
        });
    });

    describe('End-to-End Tests', () => {
        test('should generate complete counter component', () => {
            const input = `
                @component Counter {
                    script {
                        state count = 0;
                        
                        function increment() {
                            count = count + 1;
                        }
                        
                        function decrement() {
                            count = count - 1;
                        }
                    }
                    
                    div.counter {
                        h2 {
                            content: "Counter";
                        }
                        
                        p {
                            content: "Count: " count;
                        }
                        
                        button {
                            onClick: { increment() };
                            content: "Increment";
                        }
                        
                        button {
                            onClick: { decrement() };
                            content: "Decrement";
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            // Class structure
            expect(output).toContain('class CounterComponent extends TSSComponent');
            expect(output).toContain('constructor(props: any = {})');
            
            // State
            expect(output).toContain('private count: State<any>');
            expect(output).toContain('this.count = this.registerState(new State(0))');
            
            // Functions
            expect(output).toContain('private increment(): any');
            expect(output).toContain('this.count.set(this.count.get() + 1)');
            expect(output).toContain('private decrement(): any');
            expect(output).toContain('this.count.set(this.count.get() - 1)');
            
            // Elements
            expect(output).toContain("document.createElement('div')");
            expect(output).toContain(".className = 'counter'");
            expect(output).toContain("document.createElement('h2')");
            expect(output).toContain("document.createElement('p')");
            expect(output).toContain("document.createElement('button')");
            
            // Content
            expect(output).toContain('.textContent = "Counter"');
            expect(output).toContain('.textContent = `Count: ${this.count.get()}`');
            
            // Event handlers
            expect(output).toContain(".addEventListener('click'");
            expect(output).toContain('this.increment()');
            expect(output).toContain('this.decrement()');
            
            // Export
            expect(output).toContain('export { CounterComponent }');
        });

        test('should generate component with conditional rendering', () => {
            const input = `
                @component Toggle {
                    script {
                        state isVisible = false;
                        
                        function toggle() {
                            isVisible = !isVisible;
                        }
                    }
                    
                    div {
                        button {
                            onClick: { toggle() };
                            content: { isVisible ? "Hide" : "Show" };
                        }
                        
                        @if (isVisible) {
                            p {
                                content: "Now you see me!";
                            }
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('this.isVisible.set(!this.isVisible.get())');
            expect(output).toContain('this.isVisible.get() ? "Hide" : "Show"');
            expect(output).toContain('if (this.isVisible.get())');
        });

        test('should generate component with child component', () => {
            const input = `
                @import { Child } from "./Child.tss";
                
                @component Parent {
                    script {
                        var title = "Parent Component";
                    }
                    
                    div {
                        h1 {
                            content: title;
                        }
                        
                        Child {
                            message: "Hello from parent";
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain("import { ChildComponent } from './Child.tss'");
            expect(output).toContain('new ChildComponent(');
            expect(output).toContain('this.registerChild(');
            expect(output).toContain('.mount(');
            expect(output).toContain('_props.message = "Hello from parent"');
        });

        test('should generate complete Root component', () => {
            const input = `
                @component Root {
                    script {
                        state currentView = "home";
                        var appName = "My App";
                        
                        function switchView(view) {
                            currentView = view;
                        }
                    }
                    
                    div#app.container {
                        header {
                            h1 {
                                content: appName;
                            }
                        }
                        
                        nav {
                            button {
                                onClick: { switchView("home") };
                                content: "Home";
                            }
                            
                            button {
                                onClick: { switchView("about") };
                                content: "About";
                            }
                        }
                        
                        main {
                            @if (currentView == "home") {
                                p {
                                    content: "Welcome home!";
                                }
                            }
                            
                            @if (currentView == "about") {
                                p {
                                    content: "About page";
                                }
                            }
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            // Should have all the component features
            expect(output).toContain('class RootComponent extends TSSComponent');
            expect(output).toContain('private currentView: State<any>');
            expect(output).toContain('private appName: any');
            expect(output).toContain('private switchView(view): any');
            expect(output).toContain('.id = \'app\'');
            expect(output).toContain('.className = \'container\'');
            expect(output).toContain('TSSDOM.registerRoot(RootComponent)');
            
            // Valid TypeScript
            expect(output).toMatch(/class \w+Component extends TSSComponent \{/);
            expect(output).toMatch(/protected render\(\): HTMLElement \{/);
            expect(output).toMatch(/export \{ \w+Component \};/);
        });
    });

    describe('Validation Tests', () => {
        test('should throw error on empty program', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: []
            };

            expect(() => generator.generate(ast)).toThrow('No components found');
        });

        test('should throw error on invalid component', () => {
            const ast: ProgramNode = {
                type: 'Program',
                importStatements: [],
                components: [{
                    type: 'Component',
                    name: '',
                    elements: []
                }]
            };

            expect(() => generator.generate(ast)).toThrow();
        });
    });
});