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
