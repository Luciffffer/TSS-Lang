// Generated from src/antlr/TSS.g4 by ANTLR 4.13.2

import {ParseTreeVisitor} from 'antlr4';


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
 * This interface defines a complete generic visitor for a parse tree produced
 * by `TSSParser`.
 *
 * @param <Result> The return type of the visit operation. Use `void` for
 * operations with no return type.
 */
export default class TSSVisitor<Result> extends ParseTreeVisitor<Result> {
	/**
	 * Visit a parse tree produced by `TSSParser.program`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitProgram?: (ctx: ProgramContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.importStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitImportStatement?: (ctx: ImportStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.importList`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitImportList?: (ctx: ImportListContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.component`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitComponent?: (ctx: ComponentContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.scriptBlock`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitScriptBlock?: (ctx: ScriptBlockContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.statement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitStatement?: (ctx: StatementContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.variableDeclaration`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitVariableDeclaration?: (ctx: VariableDeclarationContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.functionDeclaration`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitFunctionDeclaration?: (ctx: FunctionDeclarationContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.parameterList`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitParameterList?: (ctx: ParameterListContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.block`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitBlock?: (ctx: BlockContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.returnStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitReturnStatement?: (ctx: ReturnStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.ifStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitIfStatement?: (ctx: IfStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.elseIfClause`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitElseIfClause?: (ctx: ElseIfClauseContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.elseClause`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitElseClause?: (ctx: ElseClauseContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.expressionStatement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitExpressionStatement?: (ctx: ExpressionStatementContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.element`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitElement?: (ctx: ElementContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.conditionalElement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitConditionalElement?: (ctx: ConditionalElementContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.regularElement`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitRegularElement?: (ctx: RegularElementContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.selector`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitSelector?: (ctx: SelectorContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.idSelector`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitIdSelector?: (ctx: IdSelectorContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.classSelector`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitClassSelector?: (ctx: ClassSelectorContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.property`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitProperty?: (ctx: PropertyContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.propertyValue`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitPropertyValue?: (ctx: PropertyValueContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.contentExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitContentExpression?: (ctx: ContentExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.contentPart`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitContentPart?: (ctx: ContentPartContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.jsExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitJsExpression?: (ctx: JsExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.expression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitExpression?: (ctx: ExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.assignmentExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAssignmentExpression?: (ctx: AssignmentExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.conditionalExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitConditionalExpression?: (ctx: ConditionalExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.logicalOrExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitLogicalOrExpression?: (ctx: LogicalOrExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.logicalAndExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitLogicalAndExpression?: (ctx: LogicalAndExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.equalityExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitEqualityExpression?: (ctx: EqualityExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.relationalExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitRelationalExpression?: (ctx: RelationalExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.additiveExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitAdditiveExpression?: (ctx: AdditiveExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.multiplicativeExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitMultiplicativeExpression?: (ctx: MultiplicativeExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.unaryExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitUnaryExpression?: (ctx: UnaryExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.postfixExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitPostfixExpression?: (ctx: PostfixExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.callSuffix`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitCallSuffix?: (ctx: CallSuffixContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.memberSuffix`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitMemberSuffix?: (ctx: MemberSuffixContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.argumentList`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitArgumentList?: (ctx: ArgumentListContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.primaryExpression`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitPrimaryExpression?: (ctx: PrimaryExpressionContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.literal`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitLiteral?: (ctx: LiteralContext) => Result;
	/**
	 * Visit a parse tree produced by `TSSParser.stringLiteral`.
	 * @param ctx the parse tree
	 * @return the visitor result
	 */
	visitStringLiteral?: (ctx: StringLiteralContext) => Result;
}

