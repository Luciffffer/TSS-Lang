// Generated from src/antlr/TSS.g4 by ANTLR 4.13.2

import {ParseTreeListener} from "antlr4";


import { ProgramContext } from "./TSSParser.js";
import { ImportStatementContext } from "./TSSParser.js";
import { ImportListContext } from "./TSSParser.js";
import { ComponentContext } from "./TSSParser.js";
import { ScriptBlockContext } from "./TSSParser.js";
import { StatementContext } from "./TSSParser.js";
import { VariableDeclarationContext } from "./TSSParser.js";
import { FunctionDeclarationContext } from "./TSSParser.js";
import { ParameterListContext } from "./TSSParser.js";
import { BlockContext } from "./TSSParser.js";
import { ReturnStatementContext } from "./TSSParser.js";
import { IfStatementContext } from "./TSSParser.js";
import { ElseIfClauseContext } from "./TSSParser.js";
import { ElseClauseContext } from "./TSSParser.js";
import { ExpressionStatementContext } from "./TSSParser.js";
import { ElementContext } from "./TSSParser.js";
import { ConditionalElementContext } from "./TSSParser.js";
import { RegularElementContext } from "./TSSParser.js";
import { SelectorContext } from "./TSSParser.js";
import { IdSelectorContext } from "./TSSParser.js";
import { ClassSelectorContext } from "./TSSParser.js";
import { PropertyContext } from "./TSSParser.js";
import { PropertyValueContext } from "./TSSParser.js";
import { ContentExpressionContext } from "./TSSParser.js";
import { ContentPartContext } from "./TSSParser.js";
import { JsExpressionContext } from "./TSSParser.js";
import { ExpressionContext } from "./TSSParser.js";
import { AssignmentExpressionContext } from "./TSSParser.js";
import { ConditionalExpressionContext } from "./TSSParser.js";
import { LogicalOrExpressionContext } from "./TSSParser.js";
import { LogicalAndExpressionContext } from "./TSSParser.js";
import { EqualityExpressionContext } from "./TSSParser.js";
import { RelationalExpressionContext } from "./TSSParser.js";
import { AdditiveExpressionContext } from "./TSSParser.js";
import { MultiplicativeExpressionContext } from "./TSSParser.js";
import { UnaryExpressionContext } from "./TSSParser.js";
import { PostfixExpressionContext } from "./TSSParser.js";
import { CallSuffixContext } from "./TSSParser.js";
import { MemberSuffixContext } from "./TSSParser.js";
import { ArgumentListContext } from "./TSSParser.js";
import { PrimaryExpressionContext } from "./TSSParser.js";
import { LiteralContext } from "./TSSParser.js";
import { StringLiteralContext } from "./TSSParser.js";


/**
 * This interface defines a complete listener for a parse tree produced by
 * `TSSParser`.
 */
export default class TSSListener extends ParseTreeListener {
	/**
	 * Enter a parse tree produced by `TSSParser.program`.
	 * @param ctx the parse tree
	 */
	enterProgram?: (ctx: ProgramContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.program`.
	 * @param ctx the parse tree
	 */
	exitProgram?: (ctx: ProgramContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.importStatement`.
	 * @param ctx the parse tree
	 */
	enterImportStatement?: (ctx: ImportStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.importStatement`.
	 * @param ctx the parse tree
	 */
	exitImportStatement?: (ctx: ImportStatementContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.importList`.
	 * @param ctx the parse tree
	 */
	enterImportList?: (ctx: ImportListContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.importList`.
	 * @param ctx the parse tree
	 */
	exitImportList?: (ctx: ImportListContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.component`.
	 * @param ctx the parse tree
	 */
	enterComponent?: (ctx: ComponentContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.component`.
	 * @param ctx the parse tree
	 */
	exitComponent?: (ctx: ComponentContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.scriptBlock`.
	 * @param ctx the parse tree
	 */
	enterScriptBlock?: (ctx: ScriptBlockContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.scriptBlock`.
	 * @param ctx the parse tree
	 */
	exitScriptBlock?: (ctx: ScriptBlockContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.statement`.
	 * @param ctx the parse tree
	 */
	enterStatement?: (ctx: StatementContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.statement`.
	 * @param ctx the parse tree
	 */
	exitStatement?: (ctx: StatementContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.variableDeclaration`.
	 * @param ctx the parse tree
	 */
	enterVariableDeclaration?: (ctx: VariableDeclarationContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.variableDeclaration`.
	 * @param ctx the parse tree
	 */
	exitVariableDeclaration?: (ctx: VariableDeclarationContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.functionDeclaration`.
	 * @param ctx the parse tree
	 */
	enterFunctionDeclaration?: (ctx: FunctionDeclarationContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.functionDeclaration`.
	 * @param ctx the parse tree
	 */
	exitFunctionDeclaration?: (ctx: FunctionDeclarationContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.parameterList`.
	 * @param ctx the parse tree
	 */
	enterParameterList?: (ctx: ParameterListContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.parameterList`.
	 * @param ctx the parse tree
	 */
	exitParameterList?: (ctx: ParameterListContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.block`.
	 * @param ctx the parse tree
	 */
	enterBlock?: (ctx: BlockContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.block`.
	 * @param ctx the parse tree
	 */
	exitBlock?: (ctx: BlockContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.returnStatement`.
	 * @param ctx the parse tree
	 */
	enterReturnStatement?: (ctx: ReturnStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.returnStatement`.
	 * @param ctx the parse tree
	 */
	exitReturnStatement?: (ctx: ReturnStatementContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.ifStatement`.
	 * @param ctx the parse tree
	 */
	enterIfStatement?: (ctx: IfStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.ifStatement`.
	 * @param ctx the parse tree
	 */
	exitIfStatement?: (ctx: IfStatementContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.elseIfClause`.
	 * @param ctx the parse tree
	 */
	enterElseIfClause?: (ctx: ElseIfClauseContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.elseIfClause`.
	 * @param ctx the parse tree
	 */
	exitElseIfClause?: (ctx: ElseIfClauseContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.elseClause`.
	 * @param ctx the parse tree
	 */
	enterElseClause?: (ctx: ElseClauseContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.elseClause`.
	 * @param ctx the parse tree
	 */
	exitElseClause?: (ctx: ElseClauseContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.expressionStatement`.
	 * @param ctx the parse tree
	 */
	enterExpressionStatement?: (ctx: ExpressionStatementContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.expressionStatement`.
	 * @param ctx the parse tree
	 */
	exitExpressionStatement?: (ctx: ExpressionStatementContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.element`.
	 * @param ctx the parse tree
	 */
	enterElement?: (ctx: ElementContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.element`.
	 * @param ctx the parse tree
	 */
	exitElement?: (ctx: ElementContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.conditionalElement`.
	 * @param ctx the parse tree
	 */
	enterConditionalElement?: (ctx: ConditionalElementContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.conditionalElement`.
	 * @param ctx the parse tree
	 */
	exitConditionalElement?: (ctx: ConditionalElementContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.regularElement`.
	 * @param ctx the parse tree
	 */
	enterRegularElement?: (ctx: RegularElementContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.regularElement`.
	 * @param ctx the parse tree
	 */
	exitRegularElement?: (ctx: RegularElementContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.selector`.
	 * @param ctx the parse tree
	 */
	enterSelector?: (ctx: SelectorContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.selector`.
	 * @param ctx the parse tree
	 */
	exitSelector?: (ctx: SelectorContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.idSelector`.
	 * @param ctx the parse tree
	 */
	enterIdSelector?: (ctx: IdSelectorContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.idSelector`.
	 * @param ctx the parse tree
	 */
	exitIdSelector?: (ctx: IdSelectorContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.classSelector`.
	 * @param ctx the parse tree
	 */
	enterClassSelector?: (ctx: ClassSelectorContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.classSelector`.
	 * @param ctx the parse tree
	 */
	exitClassSelector?: (ctx: ClassSelectorContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.property`.
	 * @param ctx the parse tree
	 */
	enterProperty?: (ctx: PropertyContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.property`.
	 * @param ctx the parse tree
	 */
	exitProperty?: (ctx: PropertyContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.propertyValue`.
	 * @param ctx the parse tree
	 */
	enterPropertyValue?: (ctx: PropertyValueContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.propertyValue`.
	 * @param ctx the parse tree
	 */
	exitPropertyValue?: (ctx: PropertyValueContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.contentExpression`.
	 * @param ctx the parse tree
	 */
	enterContentExpression?: (ctx: ContentExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.contentExpression`.
	 * @param ctx the parse tree
	 */
	exitContentExpression?: (ctx: ContentExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.contentPart`.
	 * @param ctx the parse tree
	 */
	enterContentPart?: (ctx: ContentPartContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.contentPart`.
	 * @param ctx the parse tree
	 */
	exitContentPart?: (ctx: ContentPartContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.jsExpression`.
	 * @param ctx the parse tree
	 */
	enterJsExpression?: (ctx: JsExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.jsExpression`.
	 * @param ctx the parse tree
	 */
	exitJsExpression?: (ctx: JsExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.expression`.
	 * @param ctx the parse tree
	 */
	enterExpression?: (ctx: ExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.expression`.
	 * @param ctx the parse tree
	 */
	exitExpression?: (ctx: ExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.assignmentExpression`.
	 * @param ctx the parse tree
	 */
	enterAssignmentExpression?: (ctx: AssignmentExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.assignmentExpression`.
	 * @param ctx the parse tree
	 */
	exitAssignmentExpression?: (ctx: AssignmentExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.conditionalExpression`.
	 * @param ctx the parse tree
	 */
	enterConditionalExpression?: (ctx: ConditionalExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.conditionalExpression`.
	 * @param ctx the parse tree
	 */
	exitConditionalExpression?: (ctx: ConditionalExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.logicalOrExpression`.
	 * @param ctx the parse tree
	 */
	enterLogicalOrExpression?: (ctx: LogicalOrExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.logicalOrExpression`.
	 * @param ctx the parse tree
	 */
	exitLogicalOrExpression?: (ctx: LogicalOrExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.logicalAndExpression`.
	 * @param ctx the parse tree
	 */
	enterLogicalAndExpression?: (ctx: LogicalAndExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.logicalAndExpression`.
	 * @param ctx the parse tree
	 */
	exitLogicalAndExpression?: (ctx: LogicalAndExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.equalityExpression`.
	 * @param ctx the parse tree
	 */
	enterEqualityExpression?: (ctx: EqualityExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.equalityExpression`.
	 * @param ctx the parse tree
	 */
	exitEqualityExpression?: (ctx: EqualityExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.relationalExpression`.
	 * @param ctx the parse tree
	 */
	enterRelationalExpression?: (ctx: RelationalExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.relationalExpression`.
	 * @param ctx the parse tree
	 */
	exitRelationalExpression?: (ctx: RelationalExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.additiveExpression`.
	 * @param ctx the parse tree
	 */
	enterAdditiveExpression?: (ctx: AdditiveExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.additiveExpression`.
	 * @param ctx the parse tree
	 */
	exitAdditiveExpression?: (ctx: AdditiveExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.multiplicativeExpression`.
	 * @param ctx the parse tree
	 */
	enterMultiplicativeExpression?: (ctx: MultiplicativeExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.multiplicativeExpression`.
	 * @param ctx the parse tree
	 */
	exitMultiplicativeExpression?: (ctx: MultiplicativeExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.unaryExpression`.
	 * @param ctx the parse tree
	 */
	enterUnaryExpression?: (ctx: UnaryExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.unaryExpression`.
	 * @param ctx the parse tree
	 */
	exitUnaryExpression?: (ctx: UnaryExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.postfixExpression`.
	 * @param ctx the parse tree
	 */
	enterPostfixExpression?: (ctx: PostfixExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.postfixExpression`.
	 * @param ctx the parse tree
	 */
	exitPostfixExpression?: (ctx: PostfixExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.callSuffix`.
	 * @param ctx the parse tree
	 */
	enterCallSuffix?: (ctx: CallSuffixContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.callSuffix`.
	 * @param ctx the parse tree
	 */
	exitCallSuffix?: (ctx: CallSuffixContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.memberSuffix`.
	 * @param ctx the parse tree
	 */
	enterMemberSuffix?: (ctx: MemberSuffixContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.memberSuffix`.
	 * @param ctx the parse tree
	 */
	exitMemberSuffix?: (ctx: MemberSuffixContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.argumentList`.
	 * @param ctx the parse tree
	 */
	enterArgumentList?: (ctx: ArgumentListContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.argumentList`.
	 * @param ctx the parse tree
	 */
	exitArgumentList?: (ctx: ArgumentListContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.primaryExpression`.
	 * @param ctx the parse tree
	 */
	enterPrimaryExpression?: (ctx: PrimaryExpressionContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.primaryExpression`.
	 * @param ctx the parse tree
	 */
	exitPrimaryExpression?: (ctx: PrimaryExpressionContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.literal`.
	 * @param ctx the parse tree
	 */
	enterLiteral?: (ctx: LiteralContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.literal`.
	 * @param ctx the parse tree
	 */
	exitLiteral?: (ctx: LiteralContext) => void;
	/**
	 * Enter a parse tree produced by `TSSParser.stringLiteral`.
	 * @param ctx the parse tree
	 */
	enterStringLiteral?: (ctx: StringLiteralContext) => void;
	/**
	 * Exit a parse tree produced by `TSSParser.stringLiteral`.
	 * @param ctx the parse tree
	 */
	exitStringLiteral?: (ctx: StringLiteralContext) => void;
}

