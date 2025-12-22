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

        test('should handle state initialization guard', () => {
            const input = `
                @component Test {
                    script {
                        state x = 5;
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('if (!this.x)');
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
        });
    });

    describe('Statements', () => {
        test('should generate if statements', () => {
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
            const output = generator.generate(ast);

            expect(output).toContain('if (this.x == 5)');
            expect(output).toContain('this.y = 10');
        });

        test('should generate if-else statements', () => {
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
            const output = generator.generate(ast);

            expect(output).toContain('} else {');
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

    describe('Integration Tests', () => {
        test('should generate complete component', () => {
            const input = `
                @component Counter {
                    script {
                        state count = 0;
                        
                        function increment() {
                            count = count + 1;
                        }
                    }
                }
            `;
            const ast = parseTSS(input) as ProgramNode;
            const output = generator.generate(ast);

            expect(output).toContain('class CounterComponent extends TSSComponent');
            expect(output).toContain('private count: State<any>');
            expect(output).toContain('private increment(): any');
            expect(output).toContain('this.count.set(this.count.get() + 1)');
        });
    });
});