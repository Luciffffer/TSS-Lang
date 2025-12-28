# TSS Framework

- **Student**: Tim Noelmans
- **Class**: IAO3

A React-like frontend framework with CSS-inspired syntax.

---

## Table of Contents

- [TSS Framework](#tss-framework)
  - [Table of Contents](#table-of-contents)
  - [Overview](#overview)
  - [Language Features](#language-features)
    - [Component System](#component-system)
    - [State Management](#state-management)
    - [Variables \& Functions](#variables--functions)
    - [Control Flow](#control-flow)
    - [Expressions](#expressions)
    - [Elements \& Properties](#elements--properties)
    - [Imports \& Literals](#imports--literals)
  - [Quick Start](#quick-start)
    - [Building the Framework](#building-the-framework)
      - [1. Build \& Test the Compiler](#1-build--test-the-compiler)
      - [2. Build the DOM Library](#2-build-the-dom-library)
      - [3. Build the Vite Plugin](#3-build-the-vite-plugin)
      - [4. Run the Demo App](#4-run-the-demo-app)
      - [5. Optional: VS Code Syntax Highlighting](#5-optional-vs-code-syntax-highlighting)
    - [Creating a TSS Application](#creating-a-tss-application)
      - [1. Initialize Project](#1-initialize-project)
      - [2. Configure Vite](#2-configure-vite)
      - [3. Create Root Component](#3-create-root-component)
      - [4. Import in Entry Point](#4-import-in-entry-point)
      - [5. Run Development Server](#5-run-development-server)
  - [Code Example](#code-example)
  - [Compilation Output](#compilation-output)
  - [EBNF Description](#ebnf-description)

---

## Overview

TSS features:

- **CSS-like syntax** for defining component structure
- **Reactive state management** with automatic re-rendering
- **Component composition** for building complex UIs
- **Vite integration** for fast development

---

## Language Features

### Component System
| Feature | Syntax | Description |
|---------|--------|-------------|
| Component Declaration | `@component MyComponent { }` | Define reusable components |
| Component Composition | `Counter { }` | Nest components |
| Props Access | `props.text` | Access component properties |

### State Management
| Feature | Syntax | Description |
|---------|--------|-------------|
| State Variables | `state count = 0;` | Reactive state with auto re-rendering |
| State Updates | `count = count + 1;` | Automatically calls `.set()` |
| State Access | `count` | Automatically calls `.get()` |

### Variables & Functions
| Feature | Syntax | Description |
|---------|--------|-------------|
| Variables | `var name = "value";` | Mutable variables |
| Constants | `const MAX = 10;` | Immutable values |
| Functions | `function increment() { }` | Component methods |
| Return Statements | `return value;` | Return values |

### Control Flow
| Feature | Syntax | Description |
|---------|--------|-------------|
| If Statements | `if (condition) { }` | Conditional execution |
| Else-If | `else if (condition) { }` | Multiple conditions |
| Else | `else { }` | Default branch |
| Conditional Rendering | `@if (show) { div { } }` | Show/hide elements |

### Expressions
| Feature | Syntax | Description |
|---------|--------|-------------|
| Binary Operators | `a + b`, `x == y` | Math and comparison |
| Logical Operators | `a && b`, `x \|\| y` | Boolean logic |
| Unary Operators | `!value`, `-number` | Negation |
| Ternary Operator | `x ? y : z` | Conditional expression |
| Assignment | `count = 5` | Variable assignment |
| Compound Assignment | `count += 1` | `+=`, `-=`, `*=`, `/=` |

### Elements & Properties
| Feature | Syntax | Description |
|---------|--------|-------------|
| HTML Elements | `div { }`, `button { }` | Create DOM elements |
| ID Selectors | `div#main { }` | Set element ID |
| Class Selectors | `div.container.card { }` | Set CSS classes |
| Nested Elements | `div { p { } }` | Element hierarchy |
| Content | `content: "Hello";` | Set text content |
| String Interpolation | `content: "Count: " count;` | Mix strings and variables |
| JS Expressions | `content: { count + 1 };` | JavaScript in properties |
| Event Handlers | `onClick: { increment() };` | Event listeners |
| Attributes | `type: "text";` | HTML attributes |

### Imports & Literals
| Feature | Syntax | Description |
|---------|--------|-------------|
| Named Imports | `@import { Counter } from "./Counter.tss";` | Import components |
| Multiple Imports | `@import { A, B } from "./file.tss";` | Import multiple |
| Strings | `"Hello World"` | String literals |
| Numbers | `42`, `3.14` | Numeric values |
| Booleans | `true`, `false` | Boolean values |
| Null | `null` | Null value |
| Comments | `// line` or `/* block */` | Code comments |

---

## Quick Start

### Building the Framework

Follow these steps to build all required packages:

#### 1. Build & Test the Compiler

```bash
cd tss-compiler
npm install
npm run build
npm run test  # Optional: run tests
```

You can also rebuild the antlr Lexer, Listener, Parser, and Visitor with the following command:

```bash
npm run antlr
```

#### 2. Build the DOM Library

```bash
cd tss-dom
npm install
npm run build
```

#### 3. Build the Vite Plugin

```bash
cd tss-vite-plugin
npm install
npm run build
```

#### 4. Run the Demo App

```bash
cd tss-demo-app
npm install
npm run dev
```

#### 5. Optional: VS Code Syntax Highlighting

For a better development experience, install the VS Code extension:

```bash
cd tss-vscode-plugin
```

See the plugin's README for installation instructions.

---

### Creating a TSS Application

#### 1. Initialize Project

Create a new Vite project and add dependencies:

```json
{
  "devDependencies": {
    "typescript": "^5.9.3",
    "vite": "^7.2.2"
  },
  "dependencies": {
    "tss-dom": "file:../tss-dom",
    "tss-vite-plugin": "file:../tss-vite-plugin"
  }
}
```

#### 2. Configure Vite

in `vite.config.js`:

```js
import tssPlugin from 'tss-vite-plugin';

export default {
    plugins: [
        tssPlugin()
    ]
}
```

#### 3. Create Root Component

Create `src/components/Root.tss`:

```tss
@component Root {
    div {
        h1 {
            content: "Hello, TSS!";
        }
    }
}
```

#### 4. Import in Entry Point

In `src/index.ts`:

```ts
import './components/Root.tss';
```

#### 5. Run Development Server

```bash
npm run dev
```

The `Root` component automatically mounts to `#root` in your HTML.

---

## Code Example

It's quite hard to highlight every single feature in one component, but I did my best to cover as many as possible. Please look at the demo app to get a better picture of everything that is possible.

```
// Imports
@import { FeatureShowcase } from "./FeatureShowcase.tss";
@import { TodoView } from "./TodoView.tss";

@component Root {
    script {
        // Constant
        const appName = "TSS Framework Demo";
        
        // Normal variable
        var version = "1.0.0";

        // State variable (causes rerenders)
        state currentView = "showcase";
        state todoCount = 3;
        
        // Functions
        function switchView(view) {
            // Assignment
            currentView = view;
        }
        
        function getViewTitle() {
            // If and else if with return
            if (currentView == "showcase") {
                return "Feature Showcase";
            } else if (currentView == "counter") {
                return "Counter Demo";
            } else if (currentView == "todos") {
                return "Todo List Demo";
            }
            return "Unknown View";
        }
    }

    // Id and class (can be multiple classes)
    div#app.app-container {
        header.app-header {
            div.header-content {
                h1.app-title {
                    // Variable as content
                    content: appName;
                    // Html attributes
                    aria-description: "This is a title";
                }
                
                p.version-badge {
                    // String interpolation
                    content: "v" version;
                }
            }
            
            nav.app-nav {
                h3 {
                    // Normal string
                    content: "Navigation";
                }
                
                div.nav-buttons {
                    button.nav-btn {
                        // Onclick listener with js expression
                        onClick: { switchView("showcase") };
                        content: "Showcase";
                    }
                    
                    button.nav-btn {
                        onClick: { switchView("todos") };
                        content: "Todos";
                    }
                }
            }
        }
        
        main.app-main {
            div.view-header {
                h2.current-view {
                    // Js expression with return
                    content: { getViewTitle() };
                }
            }
            
            // Conditional rendering
            @if (currentView == "showcase") {
                // Child component (imported)
                FeatureShowcase {}
            }
            
            @if (currentView == "counter") {
                section.counter-wrapper {
                    p.intro {
                        content: "Interactive counter component with state management";
                    }
                    
                    Counter {}
                    
                    p.description {
                        content: "This demonstrates reactive state updates and event handling";
                    }
                }
            }
            
            @if (currentView == "todos") {
                TodoView {
                    // Passing props to a child component.
                    todoCount: todoCount;
                }
            }
        }
        
        footer.app-footer {
            div.footer-content {
                p.footer-tagline {
                    content: "Built with TSS";
                }
                
                p.footer-copyright {
                    content: "© 2025 Tim Noelmans";
                }
            }
        }
    }
}
```

---

## Compilation Output

The TSS code specified above will be compiled to the following JavaScript code:

```js
import { TSSComponent, State } from 'tss-dom';

import { FeatureShowcaseComponent } from './FeatureShowcase.tss';
import { TodoViewComponent } from './TodoView.tss';

class RootComponent extends TSSComponent {
    private currentView: State<any>;
    private todoCount: State<any>;
    private appName: any;
    private version: any;

    constructor(props: any = {}) {
        super(props);
    }

    protected initializeComponent(): void {
        this.currentView = this.registerState(new State("showcase"));
        this.todoCount = this.registerState(new State(3));

        this.appName = "TSS Framework Demo";
        this.version = "1.0.0";
    }

    private switchView(view): any {
        this.currentView.set(view);
    }

    private getViewTitle(): any {
        if (this.currentView.get() == "showcase") {
            return "Feature Showcase";
        }
        else if (this.currentView.get() == "counter") {
            return "Counter Demo";
        }
        else if (this.currentView.get() == "todos") {
            return "Todo List Demo";
        }
        return "Unknown View";
    }

    protected render(): HTMLElement {
        const container = document.createElement('div');
        container.className = 'tss-component-root';

        const el0 = document.createElement('div');
        el0.id = 'app';
        el0.className = 'app-container';
        const el0_child0 = document.createElement('header');
        el0_child0.className = 'app-header';
        const el0_child0_child0 = document.createElement('div');
        el0_child0_child0.className = 'header-content';
        const el0_child0_child0_child0 = document.createElement('h1');
        el0_child0_child0_child0.className = 'app-title';
        el0_child0_child0_child0.textContent = this.appName;
        el0_child0_child0_child0.setAttribute('aria-description', "This is a title");
        el0_child0_child0.appendChild(el0_child0_child0_child0);
        const el0_child0_child0_child1 = document.createElement('p');
        el0_child0_child0_child1.className = 'version-badge';
        el0_child0_child0_child1.textContent = `v${this.version}`;
        el0_child0_child0.appendChild(el0_child0_child0_child1);
        el0_child0.appendChild(el0_child0_child0);
        const el0_child0_child1 = document.createElement('nav');
        el0_child0_child1.className = 'app-nav';
        const el0_child0_child1_child0 = document.createElement('h3');
        el0_child0_child1_child0.textContent = "Navigation";
        el0_child0_child1.appendChild(el0_child0_child1_child0);
        const el0_child0_child1_child1 = document.createElement('div');
        el0_child0_child1_child1.className = 'nav-buttons';
        const el0_child0_child1_child1_child0 = document.createElement('button');
        el0_child0_child1_child1_child0.className = 'nav-btn';
        el0_child0_child1_child1_child0.addEventListener('click', (e) => this.switchView("showcase"));
        el0_child0_child1_child1_child0.textContent = "Showcase";
        el0_child0_child1_child1.appendChild(el0_child0_child1_child1_child0);
        const el0_child0_child1_child1_child1 = document.createElement('button');
        el0_child0_child1_child1_child1.className = 'nav-btn';
        el0_child0_child1_child1_child1.addEventListener('click', (e) => this.switchView("todos"));
        el0_child0_child1_child1_child1.textContent = "Todos";
        el0_child0_child1_child1.appendChild(el0_child0_child1_child1_child1);
        el0_child0_child1.appendChild(el0_child0_child1_child1);
        el0_child0.appendChild(el0_child0_child1);
        el0.appendChild(el0_child0);
        const el0_child1 = document.createElement('main');
        el0_child1.className = 'app-main';
        const el0_child1_child0 = document.createElement('div');
        el0_child1_child0.className = 'view-header';
        const el0_child1_child0_child0 = document.createElement('h2');
        el0_child1_child0_child0.className = 'current-view';
        el0_child1_child0_child0.textContent = this.getViewTitle();
        el0_child1_child0.appendChild(el0_child1_child0_child0);
        el0_child1.appendChild(el0_child1_child0);
        const el0_child1_child1 = document.createElement('div');
        if (this.currentView.get() == "showcase") {
            const el0_child1_child1_child0 = document.createElement('div');
            el0_child1_child1_child0.className = 'tss-component-wrapper';
            const el0_child1_child1_child0_props: any = {};
            const el0_child1_child1_child0_component = this.registerChild(new FeatureShowcaseComponent(el0_child1_child1_child0_props));
            el0_child1_child1_child0_component.mount(el0_child1_child1_child0);
            el0_child1_child1.appendChild(el0_child1_child1_child0);
        }
        el0_child1.appendChild(el0_child1_child1);
        const el0_child1_child2 = document.createElement('div');
        if (this.currentView.get() == "counter") {
            const el0_child1_child2_child0 = document.createElement('section');
            el0_child1_child2_child0.className = 'counter-wrapper';
            const el0_child1_child2_child0_child0 = document.createElement('p');
            el0_child1_child2_child0_child0.className = 'intro';
            el0_child1_child2_child0_child0.textContent = "Interactive counter component with state management";
            el0_child1_child2_child0.appendChild(el0_child1_child2_child0_child0);
            const el0_child1_child2_child0_child1 = document.createElement('div');
            el0_child1_child2_child0_child1.className = 'tss-component-wrapper';
            const el0_child1_child2_child0_child1_props: any = {};
            const el0_child1_child2_child0_child1_component = this.registerChild(new CounterComponent(el0_child1_child2_child0_child1_props));
            el0_child1_child2_child0_child1_component.mount(el0_child1_child2_child0_child1);
            el0_child1_child2_child0.appendChild(el0_child1_child2_child0_child1);
            const el0_child1_child2_child0_child2 = document.createElement('p');
            el0_child1_child2_child0_child2.className = 'description';
            el0_child1_child2_child0_child2.textContent = "This demonstrates reactive state updates and event handling";
            el0_child1_child2_child0.appendChild(el0_child1_child2_child0_child2);
            el0_child1_child2.appendChild(el0_child1_child2_child0);
        }
        el0_child1.appendChild(el0_child1_child2);
        const el0_child1_child3 = document.createElement('div');
        if (this.currentView.get() == "todos") {
            const el0_child1_child3_child0 = document.createElement('div');
            el0_child1_child3_child0.className = 'tss-component-wrapper';
            const el0_child1_child3_child0_props: any = {};
            el0_child1_child3_child0_props.todoCount = this.todoCount.get();
            const el0_child1_child3_child0_component = this.registerChild(new TodoViewComponent(el0_child1_child3_child0_props));
            el0_child1_child3_child0_component.mount(el0_child1_child3_child0);
            el0_child1_child3.appendChild(el0_child1_child3_child0);
        }
        el0_child1.appendChild(el0_child1_child3);
        el0.appendChild(el0_child1);
        const el0_child2 = document.createElement('footer');
        el0_child2.className = 'app-footer';
        const el0_child2_child0 = document.createElement('div');
        el0_child2_child0.className = 'footer-content';
        const el0_child2_child0_child0 = document.createElement('p');
        el0_child2_child0_child0.className = 'footer-tagline';
        el0_child2_child0_child0.textContent = "Built with TSS";
        el0_child2_child0.appendChild(el0_child2_child0_child0);
        const el0_child2_child0_child1 = document.createElement('p');
        el0_child2_child0_child1.className = 'footer-copyright';
        el0_child2_child0_child1.textContent = "© 2025 Tim Noelmans";
        el0_child2_child0.appendChild(el0_child2_child0_child1);
        el0_child2.appendChild(el0_child2_child0);
        el0.appendChild(el0_child2);
        container.appendChild(el0);

        return container;
    }
}


export { RootComponent };

// Auto-register Root component
import { TSSDOM } from 'tss-dom';
TSSDOM.registerRoot(RootComponent);
```

---

## EBNF Description

TSS is built with ANTLR 4.13. Here's the complete grammar:

```antlrv4-tool
grammar TSS;

// === PARSER RULES ===

// Program Structure
program
    : importStatement* component*
    ;

importStatement
    : IMPORT '{' importList '}' 'from' STRING ';'
    | IMPORT ID 'from' STRING ';'
    ;

importList
    : ID (',' ID)*
    ;

component
    : '@component' ID '{' scriptBlock? element* '}'
    ;

// Script Block
scriptBlock
    : 'script' '{' statement* '}'
    ;

statement
    : variableDeclaration
    | functionDeclaration
    | expressionStatement
    | returnStatement
    | ifStatement
    ;

variableDeclaration
    : ('var' | 'const' | 'state') ID ('=' expression)? ';'
    ;

functionDeclaration
    : 'function' ID '(' parameterList? ')' block
    ;

parameterList
    : ID (',' ID)*
    ;

block
    : '{' statement* '}'
    ;

returnStatement
    : 'return' expression? ';'
    ;

ifStatement
    : 'if' '(' expression ')' block elseIfClause* elseClause?
    ;

elseIfClause
    : ELSE 'if' '(' expression ')' block
    ;

elseClause
    : ELSE block
    ;

expressionStatement
    : expression ';'
    ;

// Elements
element
    : conditionalElement
    | regularElement
    ;

conditionalElement
    : '@if' '(' expression ')' '{' element* '}'
    ;

regularElement
    : selector '{' (property | element)* '}'
    ;

selector
    : ID idSelector? classSelector*
    ;

idSelector
    : '#' ID
    ;

classSelector
    : '.' ID
    ;

// Properties
property
    : ID ':' propertyValue ';'
    ;

propertyValue
    : stringLiteral
    | contentExpression
    | jsExpression
    | ID
    ;

contentExpression
    : contentPart contentPart+
    ;

contentPart
    : stringLiteral
    | ID
    ;

jsExpression
    : '{' expression '}'
    ;

// Expressions
expression
    : assignmentExpression
    ;

assignmentExpression
    : conditionalExpression (('=' | '+=' | '-=' | '*=' | '/=') assignmentExpression)?
    ;

conditionalExpression
    : logicalOrExpression ('?' expression ':' conditionalExpression)?
    ;

logicalOrExpression
    : logicalAndExpression ('||' logicalAndExpression)*
    ;

logicalAndExpression
    : equalityExpression ('&&' equalityExpression)*
    ;

equalityExpression
    : relationalExpression (('==' | '!=') relationalExpression)*
    ;

relationalExpression
    : additiveExpression (('<' | '>' | '<=' | '>=') additiveExpression)*
    ;

additiveExpression
    : multiplicativeExpression (('+' | '-') multiplicativeExpression)*
    ;

multiplicativeExpression
    : unaryExpression (('*' | '/' | '%') unaryExpression)*
    ;

unaryExpression
    : ('!' | '-' | '+')? postfixExpression
    ;

postfixExpression
    : primaryExpression (callSuffix | memberSuffix)*
    ;

callSuffix
    : '(' argumentList? ')'
    ;

memberSuffix
    : '.' ID
    ;

argumentList
    : expression (',' expression)*
    ;

primaryExpression
    : PROPS
    | ID
    | literal
    | '(' expression ')'
    ;

literal
    : stringLiteral
    | NUMBER
    | BOOLEAN
    | NULL
    ;

stringLiteral
    : STRING
    ;

// === LEXER RULES ===

// Keywords
IMPORT      : '@import';
COMPONENT   : '@component';
IF          : '@if';
SCRIPT      : 'script';
CONST       : 'const';
VAR         : 'var';
STATE       : 'state';
FUNCTION    : 'function';
RETURN      : 'return';
ELSE        : 'else';
PROPS       : 'props';
NULL        : 'null';

// Literals
BOOLEAN     : 'true' | 'false';
NUMBER      : [0-9]+ ('.' [0-9]+)?;
STRING      : '"' (~["\r\n])* '"';

// Whitespace and Comments
WS          : [ \t\r\n]+ -> skip;
LINE_COMMENT: '//' ~[\r\n]* -> skip;
BLOCK_COMMENT: '/*' .*? '*/' -> skip;

// Identifiers
ID          : [a-zA-Z_][a-zA-Z0-9_-]*;
```