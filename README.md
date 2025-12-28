# Frontend Framework: TSS

- Naam: Tim Noelmans
- Klasgroep: IAO3

TSS is a react-like frontend framework with syntax that looks like CSS.

## Supported Features

| Category | Feature | Syntax Example | Description |
|----------|---------|----------------|-------------|
| **Component System** | Component Declaration | `@component MyComponent { }` | Define reusable components |
| | Component Composition | `Counter { }` | Nest components as children |
| | Props Access | `props.text` | Access component properties |
| **State Management** | State Variables | `state count = 0;` | Reactive state with automatic re-rendering |
| | State Updates | `count = count + 1;` | Automatically calls `.set()` internally |
| | State Access | `count` | Automatically calls `.get()` in expressions |
| **Variables** | Regular Variables | `var name = "value";` | Mutable variables |
| | Constants | `const MAX = 10;` | Immutable constants |
| **Functions** | Function Declaration | `function increment() { }` | Define component methods |
| | Function Calls | `increment()` | Call functions with arguments |
| | Return Statements | `return value;` | Return values from functions |
| **Control Flow** | If Statements | `if (condition) { }` | Conditional execution |
| | Else-If | `else if (condition) { }` | Multiple conditions |
| | Else | `else { }` | Default branch |
| | Conditional Rendering | `@if (showDetails) { }` | Show/hide elements based on state |
| **Expressions** | Binary Operators | `a + b`, `x == y` | Math and comparison operators |
| | Logical Operators | `a && b`, `x \|\| y` | Boolean logic |
| | Unary Operators | `!value`, `-number` | Negation and minus |
| | Ternary Operator | `x ? y : z` | Conditional expressions |
| | Assignment | `count = 5` | Variable assignment |
| | Compound Assignment | `count += 1` | `+=`, `-=`, `*=`, `/=` |
| | Member Access | `obj.property` | Access object properties |
| **Elements** | HTML Elements | `div { }`, `button { }` | Create DOM elements |
| | ID Selectors | `div#main { }` | Set element ID |
| | Class Selectors | `div.container { }` | Set CSS classes |
| | Nested Elements | `div { p { } }` | Element hierarchy |
| **Properties** | Content | `content: "Hello";` | Set text content |
| | String Interpolation | `content: "Count: " count;` | Mix strings and variables |
| | JS Expressions | `content: { count + 1 };` | JavaScript expressions in properties |
| | Event Handlers | `onClick: { increment() };` | Attach event listeners |
| | Attributes | `type: "text";` | Set HTML attributes |
| **Imports** | Named Imports | `@import { Counter } from "./Counter.tss";` | Import components |
| | Multiple Imports | `@import { A, B } from "./file.tss";` | Import multiple items |
| **Literals** | Strings | `"Hello World"` | String literals |
| | Numbers | `42`, `3.14` | Integer and decimal numbers |
| | Booleans | `true`, `false` | Boolean values |
| | Null | `null` | Null value |
| **Comments** | Line Comments | `// comment` | Single-line comments |
| | Block Comments | `/* comment */` | Multi-line comments |


## Code Example

```

```

## Compilation Output

The TSS code specified above will be compiled to the following JavaScript code:

```js

```

## EBNF Description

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
    : ID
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
LET         : 'var';
STATE       : 'state';
FUNCTION    : 'function';
RETURN      : 'return';
ELSE        : 'else';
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