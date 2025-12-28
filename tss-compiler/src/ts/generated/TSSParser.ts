// Generated from src/antlr/TSS.g4 by ANTLR 4.13.2
// noinspection ES6UnusedImports,JSUnusedGlobalSymbols,JSUnusedLocalSymbols

import {
	ATN,
	ATNDeserializer, DecisionState, DFA, FailedPredicateException,
	RecognitionException, NoViableAltException, BailErrorStrategy,
	Parser, ParserATNSimulator,
	RuleContext, ParserRuleContext, PredictionMode, PredictionContextCache,
	TerminalNode, RuleNode,
	Token, TokenStream,
	Interval, IntervalSet
} from 'antlr4';
import TSSListener from "./TSSListener.js";
import TSSVisitor from "./TSSVisitor.js";

// for running tests with parameters, TODO: discuss strategy for typed parameters in CI
// eslint-disable-next-line no-unused-vars
type int = number;

export default class TSSParser extends Parser {
	public static readonly T__0 = 1;
	public static readonly T__1 = 2;
	public static readonly T__2 = 3;
	public static readonly T__3 = 4;
	public static readonly T__4 = 5;
	public static readonly T__5 = 6;
	public static readonly T__6 = 7;
	public static readonly T__7 = 8;
	public static readonly T__8 = 9;
	public static readonly T__9 = 10;
	public static readonly T__10 = 11;
	public static readonly T__11 = 12;
	public static readonly T__12 = 13;
	public static readonly T__13 = 14;
	public static readonly T__14 = 15;
	public static readonly T__15 = 16;
	public static readonly T__16 = 17;
	public static readonly T__17 = 18;
	public static readonly T__18 = 19;
	public static readonly T__19 = 20;
	public static readonly T__20 = 21;
	public static readonly T__21 = 22;
	public static readonly T__22 = 23;
	public static readonly T__23 = 24;
	public static readonly T__24 = 25;
	public static readonly T__25 = 26;
	public static readonly T__26 = 27;
	public static readonly T__27 = 28;
	public static readonly T__28 = 29;
	public static readonly T__29 = 30;
	public static readonly T__30 = 31;
	public static readonly IMPORT = 32;
	public static readonly COMPONENT = 33;
	public static readonly IF = 34;
	public static readonly SCRIPT = 35;
	public static readonly CONST = 36;
	public static readonly LET = 37;
	public static readonly STATE = 38;
	public static readonly FUNCTION = 39;
	public static readonly RETURN = 40;
	public static readonly ELSE = 41;
	public static readonly NULL = 42;
	public static readonly BOOLEAN = 43;
	public static readonly NUMBER = 44;
	public static readonly STRING = 45;
	public static readonly WS = 46;
	public static readonly LINE_COMMENT = 47;
	public static readonly BLOCK_COMMENT = 48;
	public static readonly ID = 49;
	public static override readonly EOF = Token.EOF;
	public static readonly RULE_program = 0;
	public static readonly RULE_importStatement = 1;
	public static readonly RULE_importList = 2;
	public static readonly RULE_component = 3;
	public static readonly RULE_scriptBlock = 4;
	public static readonly RULE_statement = 5;
	public static readonly RULE_variableDeclaration = 6;
	public static readonly RULE_functionDeclaration = 7;
	public static readonly RULE_parameterList = 8;
	public static readonly RULE_block = 9;
	public static readonly RULE_returnStatement = 10;
	public static readonly RULE_ifStatement = 11;
	public static readonly RULE_elseIfClause = 12;
	public static readonly RULE_elseClause = 13;
	public static readonly RULE_expressionStatement = 14;
	public static readonly RULE_element = 15;
	public static readonly RULE_conditionalElement = 16;
	public static readonly RULE_regularElement = 17;
	public static readonly RULE_selector = 18;
	public static readonly RULE_idSelector = 19;
	public static readonly RULE_classSelector = 20;
	public static readonly RULE_property = 21;
	public static readonly RULE_propertyValue = 22;
	public static readonly RULE_contentExpression = 23;
	public static readonly RULE_contentPart = 24;
	public static readonly RULE_jsExpression = 25;
	public static readonly RULE_expression = 26;
	public static readonly RULE_assignmentExpression = 27;
	public static readonly RULE_conditionalExpression = 28;
	public static readonly RULE_logicalOrExpression = 29;
	public static readonly RULE_logicalAndExpression = 30;
	public static readonly RULE_equalityExpression = 31;
	public static readonly RULE_relationalExpression = 32;
	public static readonly RULE_additiveExpression = 33;
	public static readonly RULE_multiplicativeExpression = 34;
	public static readonly RULE_unaryExpression = 35;
	public static readonly RULE_postfixExpression = 36;
	public static readonly RULE_callSuffix = 37;
	public static readonly RULE_memberSuffix = 38;
	public static readonly RULE_argumentList = 39;
	public static readonly RULE_primaryExpression = 40;
	public static readonly RULE_literal = 41;
	public static readonly RULE_stringLiteral = 42;
	public static readonly literalNames: (string | null)[] = [ null, "'{'", 
                                                            "'}'", "'from'", 
                                                            "';'", "','", 
                                                            "'='", "'('", 
                                                            "')'", "'if'", 
                                                            "'#'", "'.'", 
                                                            "':'", "'+='", 
                                                            "'-='", "'*='", 
                                                            "'/='", "'?'", 
                                                            "'||'", "'&&'", 
                                                            "'=='", "'!='", 
                                                            "'<'", "'>'", 
                                                            "'<='", "'>='", 
                                                            "'+'", "'-'", 
                                                            "'*'", "'/'", 
                                                            "'%'", "'!'", 
                                                            "'@import'", 
                                                            "'@component'", 
                                                            "'@if'", "'script'", 
                                                            "'const'", "'var'", 
                                                            "'state'", "'function'", 
                                                            "'return'", 
                                                            "'else'", "'null'" ];
	public static readonly symbolicNames: (string | null)[] = [ null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             null, null, 
                                                             "IMPORT", "COMPONENT", 
                                                             "IF", "SCRIPT", 
                                                             "CONST", "LET", 
                                                             "STATE", "FUNCTION", 
                                                             "RETURN", "ELSE", 
                                                             "NULL", "BOOLEAN", 
                                                             "NUMBER", "STRING", 
                                                             "WS", "LINE_COMMENT", 
                                                             "BLOCK_COMMENT", 
                                                             "ID" ];
	// tslint:disable:no-trailing-whitespace
	public static readonly ruleNames: string[] = [
		"program", "importStatement", "importList", "component", "scriptBlock", 
		"statement", "variableDeclaration", "functionDeclaration", "parameterList", 
		"block", "returnStatement", "ifStatement", "elseIfClause", "elseClause", 
		"expressionStatement", "element", "conditionalElement", "regularElement", 
		"selector", "idSelector", "classSelector", "property", "propertyValue", 
		"contentExpression", "contentPart", "jsExpression", "expression", "assignmentExpression", 
		"conditionalExpression", "logicalOrExpression", "logicalAndExpression", 
		"equalityExpression", "relationalExpression", "additiveExpression", "multiplicativeExpression", 
		"unaryExpression", "postfixExpression", "callSuffix", "memberSuffix", 
		"argumentList", "primaryExpression", "literal", "stringLiteral",
	];
	public get grammarFileName(): string { return "TSS.g4"; }
	public get literalNames(): (string | null)[] { return TSSParser.literalNames; }
	public get symbolicNames(): (string | null)[] { return TSSParser.symbolicNames; }
	public get ruleNames(): string[] { return TSSParser.ruleNames; }
	public get serializedATN(): number[] { return TSSParser._serializedATN; }

	protected createFailedPredicateException(predicate?: string, message?: string): FailedPredicateException {
		return new FailedPredicateException(this, predicate, message);
	}

	constructor(input: TokenStream) {
		super(input);
		this._interp = new ParserATNSimulator(this, TSSParser._ATN, TSSParser.DecisionsToDFA, new PredictionContextCache());
	}
	// @RuleVersion(0)
	public program(): ProgramContext {
		let localctx: ProgramContext = new ProgramContext(this, this._ctx, this.state);
		this.enterRule(localctx, 0, TSSParser.RULE_program);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 89;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===32) {
				{
				{
				this.state = 86;
				this.importStatement();
				}
				}
				this.state = 91;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 95;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===33) {
				{
				{
				this.state = 92;
				this.component();
				}
				}
				this.state = 97;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public importStatement(): ImportStatementContext {
		let localctx: ImportStatementContext = new ImportStatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 2, TSSParser.RULE_importStatement);
		try {
			this.state = 111;
			this._errHandler.sync(this);
			switch ( this._interp.adaptivePredict(this._input, 2, this._ctx) ) {
			case 1:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 98;
				this.match(TSSParser.IMPORT);
				this.state = 99;
				this.match(TSSParser.T__0);
				this.state = 100;
				this.importList();
				this.state = 101;
				this.match(TSSParser.T__1);
				this.state = 102;
				this.match(TSSParser.T__2);
				this.state = 103;
				this.match(TSSParser.STRING);
				this.state = 104;
				this.match(TSSParser.T__3);
				}
				break;
			case 2:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 106;
				this.match(TSSParser.IMPORT);
				this.state = 107;
				this.match(TSSParser.ID);
				this.state = 108;
				this.match(TSSParser.T__2);
				this.state = 109;
				this.match(TSSParser.STRING);
				this.state = 110;
				this.match(TSSParser.T__3);
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public importList(): ImportListContext {
		let localctx: ImportListContext = new ImportListContext(this, this._ctx, this.state);
		this.enterRule(localctx, 4, TSSParser.RULE_importList);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 113;
			this.match(TSSParser.ID);
			this.state = 118;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===5) {
				{
				{
				this.state = 114;
				this.match(TSSParser.T__4);
				this.state = 115;
				this.match(TSSParser.ID);
				}
				}
				this.state = 120;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public component(): ComponentContext {
		let localctx: ComponentContext = new ComponentContext(this, this._ctx, this.state);
		this.enterRule(localctx, 6, TSSParser.RULE_component);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 121;
			this.match(TSSParser.COMPONENT);
			this.state = 122;
			this.match(TSSParser.ID);
			this.state = 123;
			this.match(TSSParser.T__0);
			this.state = 125;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===35) {
				{
				this.state = 124;
				this.scriptBlock();
				}
			}

			this.state = 130;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===34 || _la===49) {
				{
				{
				this.state = 127;
				this.element();
				}
				}
				this.state = 132;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 133;
			this.match(TSSParser.T__1);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public scriptBlock(): ScriptBlockContext {
		let localctx: ScriptBlockContext = new ScriptBlockContext(this, this._ctx, this.state);
		this.enterRule(localctx, 8, TSSParser.RULE_scriptBlock);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 135;
			this.match(TSSParser.SCRIPT);
			this.state = 136;
			this.match(TSSParser.T__0);
			this.state = 140;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 2348810880) !== 0) || ((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 9183) !== 0)) {
				{
				{
				this.state = 137;
				this.statement();
				}
				}
				this.state = 142;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 143;
			this.match(TSSParser.T__1);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public statement(): StatementContext {
		let localctx: StatementContext = new StatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 10, TSSParser.RULE_statement);
		try {
			this.state = 150;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 36:
			case 37:
			case 38:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 145;
				this.variableDeclaration();
				}
				break;
			case 39:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 146;
				this.functionDeclaration();
				}
				break;
			case 7:
			case 26:
			case 27:
			case 31:
			case 42:
			case 43:
			case 44:
			case 45:
			case 49:
				this.enterOuterAlt(localctx, 3);
				{
				this.state = 147;
				this.expressionStatement();
				}
				break;
			case 40:
				this.enterOuterAlt(localctx, 4);
				{
				this.state = 148;
				this.returnStatement();
				}
				break;
			case 9:
				this.enterOuterAlt(localctx, 5);
				{
				this.state = 149;
				this.ifStatement();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public variableDeclaration(): VariableDeclarationContext {
		let localctx: VariableDeclarationContext = new VariableDeclarationContext(this, this._ctx, this.state);
		this.enterRule(localctx, 12, TSSParser.RULE_variableDeclaration);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 152;
			_la = this._input.LA(1);
			if(!(((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 7) !== 0))) {
			this._errHandler.recoverInline(this);
			}
			else {
				this._errHandler.reportMatch(this);
			    this.consume();
			}
			this.state = 153;
			this.match(TSSParser.ID);
			this.state = 156;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===6) {
				{
				this.state = 154;
				this.match(TSSParser.T__5);
				this.state = 155;
				this.expression();
				}
			}

			this.state = 158;
			this.match(TSSParser.T__3);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public functionDeclaration(): FunctionDeclarationContext {
		let localctx: FunctionDeclarationContext = new FunctionDeclarationContext(this, this._ctx, this.state);
		this.enterRule(localctx, 14, TSSParser.RULE_functionDeclaration);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 160;
			this.match(TSSParser.FUNCTION);
			this.state = 161;
			this.match(TSSParser.ID);
			this.state = 162;
			this.match(TSSParser.T__6);
			this.state = 164;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===49) {
				{
				this.state = 163;
				this.parameterList();
				}
			}

			this.state = 166;
			this.match(TSSParser.T__7);
			this.state = 167;
			this.block();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public parameterList(): ParameterListContext {
		let localctx: ParameterListContext = new ParameterListContext(this, this._ctx, this.state);
		this.enterRule(localctx, 16, TSSParser.RULE_parameterList);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 169;
			this.match(TSSParser.ID);
			this.state = 174;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===5) {
				{
				{
				this.state = 170;
				this.match(TSSParser.T__4);
				this.state = 171;
				this.match(TSSParser.ID);
				}
				}
				this.state = 176;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public block(): BlockContext {
		let localctx: BlockContext = new BlockContext(this, this._ctx, this.state);
		this.enterRule(localctx, 18, TSSParser.RULE_block);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 177;
			this.match(TSSParser.T__0);
			this.state = 181;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 2348810880) !== 0) || ((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 9183) !== 0)) {
				{
				{
				this.state = 178;
				this.statement();
				}
				}
				this.state = 183;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 184;
			this.match(TSSParser.T__1);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public returnStatement(): ReturnStatementContext {
		let localctx: ReturnStatementContext = new ReturnStatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 20, TSSParser.RULE_returnStatement);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 186;
			this.match(TSSParser.RETURN);
			this.state = 188;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 2348810368) !== 0) || ((((_la - 42)) & ~0x1F) === 0 && ((1 << (_la - 42)) & 143) !== 0)) {
				{
				this.state = 187;
				this.expression();
				}
			}

			this.state = 190;
			this.match(TSSParser.T__3);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public ifStatement(): IfStatementContext {
		let localctx: IfStatementContext = new IfStatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 22, TSSParser.RULE_ifStatement);
		let _la: number;
		try {
			let _alt: number;
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 192;
			this.match(TSSParser.T__8);
			this.state = 193;
			this.match(TSSParser.T__6);
			this.state = 194;
			this.expression();
			this.state = 195;
			this.match(TSSParser.T__7);
			this.state = 196;
			this.block();
			this.state = 200;
			this._errHandler.sync(this);
			_alt = this._interp.adaptivePredict(this._input, 13, this._ctx);
			while (_alt !== 2 && _alt !== ATN.INVALID_ALT_NUMBER) {
				if (_alt === 1) {
					{
					{
					this.state = 197;
					this.elseIfClause();
					}
					}
				}
				this.state = 202;
				this._errHandler.sync(this);
				_alt = this._interp.adaptivePredict(this._input, 13, this._ctx);
			}
			this.state = 204;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===41) {
				{
				this.state = 203;
				this.elseClause();
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public elseIfClause(): ElseIfClauseContext {
		let localctx: ElseIfClauseContext = new ElseIfClauseContext(this, this._ctx, this.state);
		this.enterRule(localctx, 24, TSSParser.RULE_elseIfClause);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 206;
			this.match(TSSParser.ELSE);
			this.state = 207;
			this.match(TSSParser.T__8);
			this.state = 208;
			this.match(TSSParser.T__6);
			this.state = 209;
			this.expression();
			this.state = 210;
			this.match(TSSParser.T__7);
			this.state = 211;
			this.block();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public elseClause(): ElseClauseContext {
		let localctx: ElseClauseContext = new ElseClauseContext(this, this._ctx, this.state);
		this.enterRule(localctx, 26, TSSParser.RULE_elseClause);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 213;
			this.match(TSSParser.ELSE);
			this.state = 214;
			this.block();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public expressionStatement(): ExpressionStatementContext {
		let localctx: ExpressionStatementContext = new ExpressionStatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 28, TSSParser.RULE_expressionStatement);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 216;
			this.expression();
			this.state = 217;
			this.match(TSSParser.T__3);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public element(): ElementContext {
		let localctx: ElementContext = new ElementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 30, TSSParser.RULE_element);
		try {
			this.state = 221;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 34:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 219;
				this.conditionalElement();
				}
				break;
			case 49:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 220;
				this.regularElement();
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public conditionalElement(): ConditionalElementContext {
		let localctx: ConditionalElementContext = new ConditionalElementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 32, TSSParser.RULE_conditionalElement);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 223;
			this.match(TSSParser.IF);
			this.state = 224;
			this.match(TSSParser.T__6);
			this.state = 225;
			this.expression();
			this.state = 226;
			this.match(TSSParser.T__7);
			this.state = 227;
			this.match(TSSParser.T__0);
			this.state = 231;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===34 || _la===49) {
				{
				{
				this.state = 228;
				this.element();
				}
				}
				this.state = 233;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 234;
			this.match(TSSParser.T__1);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public regularElement(): RegularElementContext {
		let localctx: RegularElementContext = new RegularElementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 34, TSSParser.RULE_regularElement);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 236;
			this.selector();
			this.state = 237;
			this.match(TSSParser.T__0);
			this.state = 242;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===34 || _la===49) {
				{
				this.state = 240;
				this._errHandler.sync(this);
				switch ( this._interp.adaptivePredict(this._input, 17, this._ctx) ) {
				case 1:
					{
					this.state = 238;
					this.property();
					}
					break;
				case 2:
					{
					this.state = 239;
					this.element();
					}
					break;
				}
				}
				this.state = 244;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 245;
			this.match(TSSParser.T__1);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public selector(): SelectorContext {
		let localctx: SelectorContext = new SelectorContext(this, this._ctx, this.state);
		this.enterRule(localctx, 36, TSSParser.RULE_selector);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 247;
			this.match(TSSParser.ID);
			this.state = 249;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===10) {
				{
				this.state = 248;
				this.idSelector();
				}
			}

			this.state = 254;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===11) {
				{
				{
				this.state = 251;
				this.classSelector();
				}
				}
				this.state = 256;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public idSelector(): IdSelectorContext {
		let localctx: IdSelectorContext = new IdSelectorContext(this, this._ctx, this.state);
		this.enterRule(localctx, 38, TSSParser.RULE_idSelector);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 257;
			this.match(TSSParser.T__9);
			this.state = 258;
			this.match(TSSParser.ID);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public classSelector(): ClassSelectorContext {
		let localctx: ClassSelectorContext = new ClassSelectorContext(this, this._ctx, this.state);
		this.enterRule(localctx, 40, TSSParser.RULE_classSelector);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 260;
			this.match(TSSParser.T__10);
			this.state = 261;
			this.match(TSSParser.ID);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public property(): PropertyContext {
		let localctx: PropertyContext = new PropertyContext(this, this._ctx, this.state);
		this.enterRule(localctx, 42, TSSParser.RULE_property);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 263;
			this.match(TSSParser.ID);
			this.state = 264;
			this.match(TSSParser.T__11);
			this.state = 265;
			this.propertyValue();
			this.state = 266;
			this.match(TSSParser.T__3);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public propertyValue(): PropertyValueContext {
		let localctx: PropertyValueContext = new PropertyValueContext(this, this._ctx, this.state);
		this.enterRule(localctx, 44, TSSParser.RULE_propertyValue);
		try {
			this.state = 272;
			this._errHandler.sync(this);
			switch ( this._interp.adaptivePredict(this._input, 21, this._ctx) ) {
			case 1:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 268;
				this.stringLiteral();
				}
				break;
			case 2:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 269;
				this.contentExpression();
				}
				break;
			case 3:
				this.enterOuterAlt(localctx, 3);
				{
				this.state = 270;
				this.jsExpression();
				}
				break;
			case 4:
				this.enterOuterAlt(localctx, 4);
				{
				this.state = 271;
				this.match(TSSParser.ID);
				}
				break;
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public contentExpression(): ContentExpressionContext {
		let localctx: ContentExpressionContext = new ContentExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 46, TSSParser.RULE_contentExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 274;
			this.contentPart();
			this.state = 276;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			do {
				{
				{
				this.state = 275;
				this.contentPart();
				}
				}
				this.state = 278;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			} while (_la===45 || _la===49);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public contentPart(): ContentPartContext {
		let localctx: ContentPartContext = new ContentPartContext(this, this._ctx, this.state);
		this.enterRule(localctx, 48, TSSParser.RULE_contentPart);
		try {
			this.state = 282;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 45:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 280;
				this.stringLiteral();
				}
				break;
			case 49:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 281;
				this.match(TSSParser.ID);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public jsExpression(): JsExpressionContext {
		let localctx: JsExpressionContext = new JsExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 50, TSSParser.RULE_jsExpression);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 284;
			this.match(TSSParser.T__0);
			this.state = 285;
			this.expression();
			this.state = 286;
			this.match(TSSParser.T__1);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public expression(): ExpressionContext {
		let localctx: ExpressionContext = new ExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 52, TSSParser.RULE_expression);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 288;
			this.assignmentExpression();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public assignmentExpression(): AssignmentExpressionContext {
		let localctx: AssignmentExpressionContext = new AssignmentExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 54, TSSParser.RULE_assignmentExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 290;
			this.conditionalExpression();
			this.state = 293;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 122944) !== 0)) {
				{
				this.state = 291;
				_la = this._input.LA(1);
				if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 122944) !== 0))) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				this.state = 292;
				this.assignmentExpression();
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public conditionalExpression(): ConditionalExpressionContext {
		let localctx: ConditionalExpressionContext = new ConditionalExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 56, TSSParser.RULE_conditionalExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 295;
			this.logicalOrExpression();
			this.state = 301;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===17) {
				{
				this.state = 296;
				this.match(TSSParser.T__16);
				this.state = 297;
				this.expression();
				this.state = 298;
				this.match(TSSParser.T__11);
				this.state = 299;
				this.conditionalExpression();
				}
			}

			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public logicalOrExpression(): LogicalOrExpressionContext {
		let localctx: LogicalOrExpressionContext = new LogicalOrExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 58, TSSParser.RULE_logicalOrExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 303;
			this.logicalAndExpression();
			this.state = 308;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===18) {
				{
				{
				this.state = 304;
				this.match(TSSParser.T__17);
				this.state = 305;
				this.logicalAndExpression();
				}
				}
				this.state = 310;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public logicalAndExpression(): LogicalAndExpressionContext {
		let localctx: LogicalAndExpressionContext = new LogicalAndExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 60, TSSParser.RULE_logicalAndExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 311;
			this.equalityExpression();
			this.state = 316;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===19) {
				{
				{
				this.state = 312;
				this.match(TSSParser.T__18);
				this.state = 313;
				this.equalityExpression();
				}
				}
				this.state = 318;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public equalityExpression(): EqualityExpressionContext {
		let localctx: EqualityExpressionContext = new EqualityExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 62, TSSParser.RULE_equalityExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 319;
			this.relationalExpression();
			this.state = 324;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===20 || _la===21) {
				{
				{
				this.state = 320;
				_la = this._input.LA(1);
				if(!(_la===20 || _la===21)) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				this.state = 321;
				this.relationalExpression();
				}
				}
				this.state = 326;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public relationalExpression(): RelationalExpressionContext {
		let localctx: RelationalExpressionContext = new RelationalExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 64, TSSParser.RULE_relationalExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 327;
			this.additiveExpression();
			this.state = 332;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 62914560) !== 0)) {
				{
				{
				this.state = 328;
				_la = this._input.LA(1);
				if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 62914560) !== 0))) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				this.state = 329;
				this.additiveExpression();
				}
				}
				this.state = 334;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public additiveExpression(): AdditiveExpressionContext {
		let localctx: AdditiveExpressionContext = new AdditiveExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 66, TSSParser.RULE_additiveExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 335;
			this.multiplicativeExpression();
			this.state = 340;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===26 || _la===27) {
				{
				{
				this.state = 336;
				_la = this._input.LA(1);
				if(!(_la===26 || _la===27)) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				this.state = 337;
				this.multiplicativeExpression();
				}
				}
				this.state = 342;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public multiplicativeExpression(): MultiplicativeExpressionContext {
		let localctx: MultiplicativeExpressionContext = new MultiplicativeExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 68, TSSParser.RULE_multiplicativeExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 343;
			this.unaryExpression();
			this.state = 348;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 1879048192) !== 0)) {
				{
				{
				this.state = 344;
				_la = this._input.LA(1);
				if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 1879048192) !== 0))) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				this.state = 345;
				this.unaryExpression();
				}
				}
				this.state = 350;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public unaryExpression(): UnaryExpressionContext {
		let localctx: UnaryExpressionContext = new UnaryExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 70, TSSParser.RULE_unaryExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 352;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 2348810240) !== 0)) {
				{
				this.state = 351;
				_la = this._input.LA(1);
				if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 2348810240) !== 0))) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				}
			}

			this.state = 354;
			this.postfixExpression();
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public postfixExpression(): PostfixExpressionContext {
		let localctx: PostfixExpressionContext = new PostfixExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 72, TSSParser.RULE_postfixExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 356;
			this.primaryExpression();
			this.state = 361;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===7 || _la===11) {
				{
				this.state = 359;
				this._errHandler.sync(this);
				switch (this._input.LA(1)) {
				case 7:
					{
					this.state = 357;
					this.callSuffix();
					}
					break;
				case 11:
					{
					this.state = 358;
					this.memberSuffix();
					}
					break;
				default:
					throw new NoViableAltException(this);
				}
				}
				this.state = 363;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public callSuffix(): CallSuffixContext {
		let localctx: CallSuffixContext = new CallSuffixContext(this, this._ctx, this.state);
		this.enterRule(localctx, 74, TSSParser.RULE_callSuffix);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 364;
			this.match(TSSParser.T__6);
			this.state = 366;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 2348810368) !== 0) || ((((_la - 42)) & ~0x1F) === 0 && ((1 << (_la - 42)) & 143) !== 0)) {
				{
				this.state = 365;
				this.argumentList();
				}
			}

			this.state = 368;
			this.match(TSSParser.T__7);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public memberSuffix(): MemberSuffixContext {
		let localctx: MemberSuffixContext = new MemberSuffixContext(this, this._ctx, this.state);
		this.enterRule(localctx, 76, TSSParser.RULE_memberSuffix);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 370;
			this.match(TSSParser.T__10);
			this.state = 371;
			this.match(TSSParser.ID);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public argumentList(): ArgumentListContext {
		let localctx: ArgumentListContext = new ArgumentListContext(this, this._ctx, this.state);
		this.enterRule(localctx, 78, TSSParser.RULE_argumentList);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 373;
			this.expression();
			this.state = 378;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===5) {
				{
				{
				this.state = 374;
				this.match(TSSParser.T__4);
				this.state = 375;
				this.expression();
				}
				}
				this.state = 380;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public primaryExpression(): PrimaryExpressionContext {
		let localctx: PrimaryExpressionContext = new PrimaryExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 80, TSSParser.RULE_primaryExpression);
		try {
			this.state = 387;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 49:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 381;
				this.match(TSSParser.ID);
				}
				break;
			case 42:
			case 43:
			case 44:
			case 45:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 382;
				this.literal();
				}
				break;
			case 7:
				this.enterOuterAlt(localctx, 3);
				{
				this.state = 383;
				this.match(TSSParser.T__6);
				this.state = 384;
				this.expression();
				this.state = 385;
				this.match(TSSParser.T__7);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public literal(): LiteralContext {
		let localctx: LiteralContext = new LiteralContext(this, this._ctx, this.state);
		this.enterRule(localctx, 82, TSSParser.RULE_literal);
		try {
			this.state = 393;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 45:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 389;
				this.stringLiteral();
				}
				break;
			case 44:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 390;
				this.match(TSSParser.NUMBER);
				}
				break;
			case 43:
				this.enterOuterAlt(localctx, 3);
				{
				this.state = 391;
				this.match(TSSParser.BOOLEAN);
				}
				break;
			case 42:
				this.enterOuterAlt(localctx, 4);
				{
				this.state = 392;
				this.match(TSSParser.NULL);
				}
				break;
			default:
				throw new NoViableAltException(this);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}
	// @RuleVersion(0)
	public stringLiteral(): StringLiteralContext {
		let localctx: StringLiteralContext = new StringLiteralContext(this, this._ctx, this.state);
		this.enterRule(localctx, 84, TSSParser.RULE_stringLiteral);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 395;
			this.match(TSSParser.STRING);
			}
		}
		catch (re) {
			if (re instanceof RecognitionException) {
				localctx.exception = re;
				this._errHandler.reportError(this, re);
				this._errHandler.recover(this, re);
			} else {
				throw re;
			}
		}
		finally {
			this.exitRule();
		}
		return localctx;
	}

	public static readonly _serializedATN: number[] = [4,1,49,398,2,0,7,0,2,
	1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,
	10,7,10,2,11,7,11,2,12,7,12,2,13,7,13,2,14,7,14,2,15,7,15,2,16,7,16,2,17,
	7,17,2,18,7,18,2,19,7,19,2,20,7,20,2,21,7,21,2,22,7,22,2,23,7,23,2,24,7,
	24,2,25,7,25,2,26,7,26,2,27,7,27,2,28,7,28,2,29,7,29,2,30,7,30,2,31,7,31,
	2,32,7,32,2,33,7,33,2,34,7,34,2,35,7,35,2,36,7,36,2,37,7,37,2,38,7,38,2,
	39,7,39,2,40,7,40,2,41,7,41,2,42,7,42,1,0,5,0,88,8,0,10,0,12,0,91,9,0,1,
	0,5,0,94,8,0,10,0,12,0,97,9,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,
	1,1,1,1,1,3,1,112,8,1,1,2,1,2,1,2,5,2,117,8,2,10,2,12,2,120,9,2,1,3,1,3,
	1,3,1,3,3,3,126,8,3,1,3,5,3,129,8,3,10,3,12,3,132,9,3,1,3,1,3,1,4,1,4,1,
	4,5,4,139,8,4,10,4,12,4,142,9,4,1,4,1,4,1,5,1,5,1,5,1,5,1,5,3,5,151,8,5,
	1,6,1,6,1,6,1,6,3,6,157,8,6,1,6,1,6,1,7,1,7,1,7,1,7,3,7,165,8,7,1,7,1,7,
	1,7,1,8,1,8,1,8,5,8,173,8,8,10,8,12,8,176,9,8,1,9,1,9,5,9,180,8,9,10,9,
	12,9,183,9,9,1,9,1,9,1,10,1,10,3,10,189,8,10,1,10,1,10,1,11,1,11,1,11,1,
	11,1,11,1,11,5,11,199,8,11,10,11,12,11,202,9,11,1,11,3,11,205,8,11,1,12,
	1,12,1,12,1,12,1,12,1,12,1,12,1,13,1,13,1,13,1,14,1,14,1,14,1,15,1,15,3,
	15,222,8,15,1,16,1,16,1,16,1,16,1,16,1,16,5,16,230,8,16,10,16,12,16,233,
	9,16,1,16,1,16,1,17,1,17,1,17,1,17,5,17,241,8,17,10,17,12,17,244,9,17,1,
	17,1,17,1,18,1,18,3,18,250,8,18,1,18,5,18,253,8,18,10,18,12,18,256,9,18,
	1,19,1,19,1,19,1,20,1,20,1,20,1,21,1,21,1,21,1,21,1,21,1,22,1,22,1,22,1,
	22,3,22,273,8,22,1,23,1,23,4,23,277,8,23,11,23,12,23,278,1,24,1,24,3,24,
	283,8,24,1,25,1,25,1,25,1,25,1,26,1,26,1,27,1,27,1,27,3,27,294,8,27,1,28,
	1,28,1,28,1,28,1,28,1,28,3,28,302,8,28,1,29,1,29,1,29,5,29,307,8,29,10,
	29,12,29,310,9,29,1,30,1,30,1,30,5,30,315,8,30,10,30,12,30,318,9,30,1,31,
	1,31,1,31,5,31,323,8,31,10,31,12,31,326,9,31,1,32,1,32,1,32,5,32,331,8,
	32,10,32,12,32,334,9,32,1,33,1,33,1,33,5,33,339,8,33,10,33,12,33,342,9,
	33,1,34,1,34,1,34,5,34,347,8,34,10,34,12,34,350,9,34,1,35,3,35,353,8,35,
	1,35,1,35,1,36,1,36,1,36,5,36,360,8,36,10,36,12,36,363,9,36,1,37,1,37,3,
	37,367,8,37,1,37,1,37,1,38,1,38,1,38,1,39,1,39,1,39,5,39,377,8,39,10,39,
	12,39,380,9,39,1,40,1,40,1,40,1,40,1,40,1,40,3,40,388,8,40,1,41,1,41,1,
	41,1,41,3,41,394,8,41,1,42,1,42,1,42,0,0,43,0,2,4,6,8,10,12,14,16,18,20,
	22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,58,60,62,64,66,68,
	70,72,74,76,78,80,82,84,0,7,1,0,36,38,2,0,6,6,13,16,1,0,20,21,1,0,22,25,
	1,0,26,27,1,0,28,30,2,0,26,27,31,31,401,0,89,1,0,0,0,2,111,1,0,0,0,4,113,
	1,0,0,0,6,121,1,0,0,0,8,135,1,0,0,0,10,150,1,0,0,0,12,152,1,0,0,0,14,160,
	1,0,0,0,16,169,1,0,0,0,18,177,1,0,0,0,20,186,1,0,0,0,22,192,1,0,0,0,24,
	206,1,0,0,0,26,213,1,0,0,0,28,216,1,0,0,0,30,221,1,0,0,0,32,223,1,0,0,0,
	34,236,1,0,0,0,36,247,1,0,0,0,38,257,1,0,0,0,40,260,1,0,0,0,42,263,1,0,
	0,0,44,272,1,0,0,0,46,274,1,0,0,0,48,282,1,0,0,0,50,284,1,0,0,0,52,288,
	1,0,0,0,54,290,1,0,0,0,56,295,1,0,0,0,58,303,1,0,0,0,60,311,1,0,0,0,62,
	319,1,0,0,0,64,327,1,0,0,0,66,335,1,0,0,0,68,343,1,0,0,0,70,352,1,0,0,0,
	72,356,1,0,0,0,74,364,1,0,0,0,76,370,1,0,0,0,78,373,1,0,0,0,80,387,1,0,
	0,0,82,393,1,0,0,0,84,395,1,0,0,0,86,88,3,2,1,0,87,86,1,0,0,0,88,91,1,0,
	0,0,89,87,1,0,0,0,89,90,1,0,0,0,90,95,1,0,0,0,91,89,1,0,0,0,92,94,3,6,3,
	0,93,92,1,0,0,0,94,97,1,0,0,0,95,93,1,0,0,0,95,96,1,0,0,0,96,1,1,0,0,0,
	97,95,1,0,0,0,98,99,5,32,0,0,99,100,5,1,0,0,100,101,3,4,2,0,101,102,5,2,
	0,0,102,103,5,3,0,0,103,104,5,45,0,0,104,105,5,4,0,0,105,112,1,0,0,0,106,
	107,5,32,0,0,107,108,5,49,0,0,108,109,5,3,0,0,109,110,5,45,0,0,110,112,
	5,4,0,0,111,98,1,0,0,0,111,106,1,0,0,0,112,3,1,0,0,0,113,118,5,49,0,0,114,
	115,5,5,0,0,115,117,5,49,0,0,116,114,1,0,0,0,117,120,1,0,0,0,118,116,1,
	0,0,0,118,119,1,0,0,0,119,5,1,0,0,0,120,118,1,0,0,0,121,122,5,33,0,0,122,
	123,5,49,0,0,123,125,5,1,0,0,124,126,3,8,4,0,125,124,1,0,0,0,125,126,1,
	0,0,0,126,130,1,0,0,0,127,129,3,30,15,0,128,127,1,0,0,0,129,132,1,0,0,0,
	130,128,1,0,0,0,130,131,1,0,0,0,131,133,1,0,0,0,132,130,1,0,0,0,133,134,
	5,2,0,0,134,7,1,0,0,0,135,136,5,35,0,0,136,140,5,1,0,0,137,139,3,10,5,0,
	138,137,1,0,0,0,139,142,1,0,0,0,140,138,1,0,0,0,140,141,1,0,0,0,141,143,
	1,0,0,0,142,140,1,0,0,0,143,144,5,2,0,0,144,9,1,0,0,0,145,151,3,12,6,0,
	146,151,3,14,7,0,147,151,3,28,14,0,148,151,3,20,10,0,149,151,3,22,11,0,
	150,145,1,0,0,0,150,146,1,0,0,0,150,147,1,0,0,0,150,148,1,0,0,0,150,149,
	1,0,0,0,151,11,1,0,0,0,152,153,7,0,0,0,153,156,5,49,0,0,154,155,5,6,0,0,
	155,157,3,52,26,0,156,154,1,0,0,0,156,157,1,0,0,0,157,158,1,0,0,0,158,159,
	5,4,0,0,159,13,1,0,0,0,160,161,5,39,0,0,161,162,5,49,0,0,162,164,5,7,0,
	0,163,165,3,16,8,0,164,163,1,0,0,0,164,165,1,0,0,0,165,166,1,0,0,0,166,
	167,5,8,0,0,167,168,3,18,9,0,168,15,1,0,0,0,169,174,5,49,0,0,170,171,5,
	5,0,0,171,173,5,49,0,0,172,170,1,0,0,0,173,176,1,0,0,0,174,172,1,0,0,0,
	174,175,1,0,0,0,175,17,1,0,0,0,176,174,1,0,0,0,177,181,5,1,0,0,178,180,
	3,10,5,0,179,178,1,0,0,0,180,183,1,0,0,0,181,179,1,0,0,0,181,182,1,0,0,
	0,182,184,1,0,0,0,183,181,1,0,0,0,184,185,5,2,0,0,185,19,1,0,0,0,186,188,
	5,40,0,0,187,189,3,52,26,0,188,187,1,0,0,0,188,189,1,0,0,0,189,190,1,0,
	0,0,190,191,5,4,0,0,191,21,1,0,0,0,192,193,5,9,0,0,193,194,5,7,0,0,194,
	195,3,52,26,0,195,196,5,8,0,0,196,200,3,18,9,0,197,199,3,24,12,0,198,197,
	1,0,0,0,199,202,1,0,0,0,200,198,1,0,0,0,200,201,1,0,0,0,201,204,1,0,0,0,
	202,200,1,0,0,0,203,205,3,26,13,0,204,203,1,0,0,0,204,205,1,0,0,0,205,23,
	1,0,0,0,206,207,5,41,0,0,207,208,5,9,0,0,208,209,5,7,0,0,209,210,3,52,26,
	0,210,211,5,8,0,0,211,212,3,18,9,0,212,25,1,0,0,0,213,214,5,41,0,0,214,
	215,3,18,9,0,215,27,1,0,0,0,216,217,3,52,26,0,217,218,5,4,0,0,218,29,1,
	0,0,0,219,222,3,32,16,0,220,222,3,34,17,0,221,219,1,0,0,0,221,220,1,0,0,
	0,222,31,1,0,0,0,223,224,5,34,0,0,224,225,5,7,0,0,225,226,3,52,26,0,226,
	227,5,8,0,0,227,231,5,1,0,0,228,230,3,30,15,0,229,228,1,0,0,0,230,233,1,
	0,0,0,231,229,1,0,0,0,231,232,1,0,0,0,232,234,1,0,0,0,233,231,1,0,0,0,234,
	235,5,2,0,0,235,33,1,0,0,0,236,237,3,36,18,0,237,242,5,1,0,0,238,241,3,
	42,21,0,239,241,3,30,15,0,240,238,1,0,0,0,240,239,1,0,0,0,241,244,1,0,0,
	0,242,240,1,0,0,0,242,243,1,0,0,0,243,245,1,0,0,0,244,242,1,0,0,0,245,246,
	5,2,0,0,246,35,1,0,0,0,247,249,5,49,0,0,248,250,3,38,19,0,249,248,1,0,0,
	0,249,250,1,0,0,0,250,254,1,0,0,0,251,253,3,40,20,0,252,251,1,0,0,0,253,
	256,1,0,0,0,254,252,1,0,0,0,254,255,1,0,0,0,255,37,1,0,0,0,256,254,1,0,
	0,0,257,258,5,10,0,0,258,259,5,49,0,0,259,39,1,0,0,0,260,261,5,11,0,0,261,
	262,5,49,0,0,262,41,1,0,0,0,263,264,5,49,0,0,264,265,5,12,0,0,265,266,3,
	44,22,0,266,267,5,4,0,0,267,43,1,0,0,0,268,273,3,84,42,0,269,273,3,46,23,
	0,270,273,3,50,25,0,271,273,5,49,0,0,272,268,1,0,0,0,272,269,1,0,0,0,272,
	270,1,0,0,0,272,271,1,0,0,0,273,45,1,0,0,0,274,276,3,48,24,0,275,277,3,
	48,24,0,276,275,1,0,0,0,277,278,1,0,0,0,278,276,1,0,0,0,278,279,1,0,0,0,
	279,47,1,0,0,0,280,283,3,84,42,0,281,283,5,49,0,0,282,280,1,0,0,0,282,281,
	1,0,0,0,283,49,1,0,0,0,284,285,5,1,0,0,285,286,3,52,26,0,286,287,5,2,0,
	0,287,51,1,0,0,0,288,289,3,54,27,0,289,53,1,0,0,0,290,293,3,56,28,0,291,
	292,7,1,0,0,292,294,3,54,27,0,293,291,1,0,0,0,293,294,1,0,0,0,294,55,1,
	0,0,0,295,301,3,58,29,0,296,297,5,17,0,0,297,298,3,52,26,0,298,299,5,12,
	0,0,299,300,3,56,28,0,300,302,1,0,0,0,301,296,1,0,0,0,301,302,1,0,0,0,302,
	57,1,0,0,0,303,308,3,60,30,0,304,305,5,18,0,0,305,307,3,60,30,0,306,304,
	1,0,0,0,307,310,1,0,0,0,308,306,1,0,0,0,308,309,1,0,0,0,309,59,1,0,0,0,
	310,308,1,0,0,0,311,316,3,62,31,0,312,313,5,19,0,0,313,315,3,62,31,0,314,
	312,1,0,0,0,315,318,1,0,0,0,316,314,1,0,0,0,316,317,1,0,0,0,317,61,1,0,
	0,0,318,316,1,0,0,0,319,324,3,64,32,0,320,321,7,2,0,0,321,323,3,64,32,0,
	322,320,1,0,0,0,323,326,1,0,0,0,324,322,1,0,0,0,324,325,1,0,0,0,325,63,
	1,0,0,0,326,324,1,0,0,0,327,332,3,66,33,0,328,329,7,3,0,0,329,331,3,66,
	33,0,330,328,1,0,0,0,331,334,1,0,0,0,332,330,1,0,0,0,332,333,1,0,0,0,333,
	65,1,0,0,0,334,332,1,0,0,0,335,340,3,68,34,0,336,337,7,4,0,0,337,339,3,
	68,34,0,338,336,1,0,0,0,339,342,1,0,0,0,340,338,1,0,0,0,340,341,1,0,0,0,
	341,67,1,0,0,0,342,340,1,0,0,0,343,348,3,70,35,0,344,345,7,5,0,0,345,347,
	3,70,35,0,346,344,1,0,0,0,347,350,1,0,0,0,348,346,1,0,0,0,348,349,1,0,0,
	0,349,69,1,0,0,0,350,348,1,0,0,0,351,353,7,6,0,0,352,351,1,0,0,0,352,353,
	1,0,0,0,353,354,1,0,0,0,354,355,3,72,36,0,355,71,1,0,0,0,356,361,3,80,40,
	0,357,360,3,74,37,0,358,360,3,76,38,0,359,357,1,0,0,0,359,358,1,0,0,0,360,
	363,1,0,0,0,361,359,1,0,0,0,361,362,1,0,0,0,362,73,1,0,0,0,363,361,1,0,
	0,0,364,366,5,7,0,0,365,367,3,78,39,0,366,365,1,0,0,0,366,367,1,0,0,0,367,
	368,1,0,0,0,368,369,5,8,0,0,369,75,1,0,0,0,370,371,5,11,0,0,371,372,5,49,
	0,0,372,77,1,0,0,0,373,378,3,52,26,0,374,375,5,5,0,0,375,377,3,52,26,0,
	376,374,1,0,0,0,377,380,1,0,0,0,378,376,1,0,0,0,378,379,1,0,0,0,379,79,
	1,0,0,0,380,378,1,0,0,0,381,388,5,49,0,0,382,388,3,82,41,0,383,384,5,7,
	0,0,384,385,3,52,26,0,385,386,5,8,0,0,386,388,1,0,0,0,387,381,1,0,0,0,387,
	382,1,0,0,0,387,383,1,0,0,0,388,81,1,0,0,0,389,394,3,84,42,0,390,394,5,
	44,0,0,391,394,5,43,0,0,392,394,5,42,0,0,393,389,1,0,0,0,393,390,1,0,0,
	0,393,391,1,0,0,0,393,392,1,0,0,0,394,83,1,0,0,0,395,396,5,45,0,0,396,85,
	1,0,0,0,39,89,95,111,118,125,130,140,150,156,164,174,181,188,200,204,221,
	231,240,242,249,254,272,278,282,293,301,308,316,324,332,340,348,352,359,
	361,366,378,387,393];

	private static __ATN: ATN;
	public static get _ATN(): ATN {
		if (!TSSParser.__ATN) {
			TSSParser.__ATN = new ATNDeserializer().deserialize(TSSParser._serializedATN);
		}

		return TSSParser.__ATN;
	}


	static DecisionsToDFA = TSSParser._ATN.decisionToState.map( (ds: DecisionState, index: number) => new DFA(ds, index) );

}

export class ProgramContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public importStatement_list(): ImportStatementContext[] {
		return this.getTypedRuleContexts(ImportStatementContext) as ImportStatementContext[];
	}
	public importStatement(i: number): ImportStatementContext {
		return this.getTypedRuleContext(ImportStatementContext, i) as ImportStatementContext;
	}
	public component_list(): ComponentContext[] {
		return this.getTypedRuleContexts(ComponentContext) as ComponentContext[];
	}
	public component(i: number): ComponentContext {
		return this.getTypedRuleContext(ComponentContext, i) as ComponentContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_program;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterProgram) {
	 		listener.enterProgram(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitProgram) {
	 		listener.exitProgram(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitProgram) {
			return visitor.visitProgram(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ImportStatementContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public IMPORT(): TerminalNode {
		return this.getToken(TSSParser.IMPORT, 0);
	}
	public importList(): ImportListContext {
		return this.getTypedRuleContext(ImportListContext, 0) as ImportListContext;
	}
	public STRING(): TerminalNode {
		return this.getToken(TSSParser.STRING, 0);
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_importStatement;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterImportStatement) {
	 		listener.enterImportStatement(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitImportStatement) {
	 		listener.exitImportStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitImportStatement) {
			return visitor.visitImportStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ImportListContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID_list(): TerminalNode[] {
	    	return this.getTokens(TSSParser.ID);
	}
	public ID(i: number): TerminalNode {
		return this.getToken(TSSParser.ID, i);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_importList;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterImportList) {
	 		listener.enterImportList(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitImportList) {
	 		listener.exitImportList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitImportList) {
			return visitor.visitImportList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ComponentContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public COMPONENT(): TerminalNode {
		return this.getToken(TSSParser.COMPONENT, 0);
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
	public scriptBlock(): ScriptBlockContext {
		return this.getTypedRuleContext(ScriptBlockContext, 0) as ScriptBlockContext;
	}
	public element_list(): ElementContext[] {
		return this.getTypedRuleContexts(ElementContext) as ElementContext[];
	}
	public element(i: number): ElementContext {
		return this.getTypedRuleContext(ElementContext, i) as ElementContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_component;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterComponent) {
	 		listener.enterComponent(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitComponent) {
	 		listener.exitComponent(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitComponent) {
			return visitor.visitComponent(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ScriptBlockContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public SCRIPT(): TerminalNode {
		return this.getToken(TSSParser.SCRIPT, 0);
	}
	public statement_list(): StatementContext[] {
		return this.getTypedRuleContexts(StatementContext) as StatementContext[];
	}
	public statement(i: number): StatementContext {
		return this.getTypedRuleContext(StatementContext, i) as StatementContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_scriptBlock;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterScriptBlock) {
	 		listener.enterScriptBlock(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitScriptBlock) {
	 		listener.exitScriptBlock(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitScriptBlock) {
			return visitor.visitScriptBlock(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class StatementContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public variableDeclaration(): VariableDeclarationContext {
		return this.getTypedRuleContext(VariableDeclarationContext, 0) as VariableDeclarationContext;
	}
	public functionDeclaration(): FunctionDeclarationContext {
		return this.getTypedRuleContext(FunctionDeclarationContext, 0) as FunctionDeclarationContext;
	}
	public expressionStatement(): ExpressionStatementContext {
		return this.getTypedRuleContext(ExpressionStatementContext, 0) as ExpressionStatementContext;
	}
	public returnStatement(): ReturnStatementContext {
		return this.getTypedRuleContext(ReturnStatementContext, 0) as ReturnStatementContext;
	}
	public ifStatement(): IfStatementContext {
		return this.getTypedRuleContext(IfStatementContext, 0) as IfStatementContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_statement;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterStatement) {
	 		listener.enterStatement(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitStatement) {
	 		listener.exitStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitStatement) {
			return visitor.visitStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class VariableDeclarationContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
	public LET(): TerminalNode {
		return this.getToken(TSSParser.LET, 0);
	}
	public CONST(): TerminalNode {
		return this.getToken(TSSParser.CONST, 0);
	}
	public STATE(): TerminalNode {
		return this.getToken(TSSParser.STATE, 0);
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_variableDeclaration;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterVariableDeclaration) {
	 		listener.enterVariableDeclaration(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitVariableDeclaration) {
	 		listener.exitVariableDeclaration(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitVariableDeclaration) {
			return visitor.visitVariableDeclaration(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class FunctionDeclarationContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public FUNCTION(): TerminalNode {
		return this.getToken(TSSParser.FUNCTION, 0);
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
	public block(): BlockContext {
		return this.getTypedRuleContext(BlockContext, 0) as BlockContext;
	}
	public parameterList(): ParameterListContext {
		return this.getTypedRuleContext(ParameterListContext, 0) as ParameterListContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_functionDeclaration;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterFunctionDeclaration) {
	 		listener.enterFunctionDeclaration(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitFunctionDeclaration) {
	 		listener.exitFunctionDeclaration(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitFunctionDeclaration) {
			return visitor.visitFunctionDeclaration(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ParameterListContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID_list(): TerminalNode[] {
	    	return this.getTokens(TSSParser.ID);
	}
	public ID(i: number): TerminalNode {
		return this.getToken(TSSParser.ID, i);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_parameterList;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterParameterList) {
	 		listener.enterParameterList(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitParameterList) {
	 		listener.exitParameterList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitParameterList) {
			return visitor.visitParameterList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class BlockContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public statement_list(): StatementContext[] {
		return this.getTypedRuleContexts(StatementContext) as StatementContext[];
	}
	public statement(i: number): StatementContext {
		return this.getTypedRuleContext(StatementContext, i) as StatementContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_block;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterBlock) {
	 		listener.enterBlock(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitBlock) {
	 		listener.exitBlock(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitBlock) {
			return visitor.visitBlock(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ReturnStatementContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public RETURN(): TerminalNode {
		return this.getToken(TSSParser.RETURN, 0);
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_returnStatement;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterReturnStatement) {
	 		listener.enterReturnStatement(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitReturnStatement) {
	 		listener.exitReturnStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitReturnStatement) {
			return visitor.visitReturnStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class IfStatementContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
	public block(): BlockContext {
		return this.getTypedRuleContext(BlockContext, 0) as BlockContext;
	}
	public elseIfClause_list(): ElseIfClauseContext[] {
		return this.getTypedRuleContexts(ElseIfClauseContext) as ElseIfClauseContext[];
	}
	public elseIfClause(i: number): ElseIfClauseContext {
		return this.getTypedRuleContext(ElseIfClauseContext, i) as ElseIfClauseContext;
	}
	public elseClause(): ElseClauseContext {
		return this.getTypedRuleContext(ElseClauseContext, 0) as ElseClauseContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_ifStatement;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterIfStatement) {
	 		listener.enterIfStatement(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitIfStatement) {
	 		listener.exitIfStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitIfStatement) {
			return visitor.visitIfStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ElseIfClauseContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ELSE(): TerminalNode {
		return this.getToken(TSSParser.ELSE, 0);
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
	public block(): BlockContext {
		return this.getTypedRuleContext(BlockContext, 0) as BlockContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_elseIfClause;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterElseIfClause) {
	 		listener.enterElseIfClause(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitElseIfClause) {
	 		listener.exitElseIfClause(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitElseIfClause) {
			return visitor.visitElseIfClause(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ElseClauseContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ELSE(): TerminalNode {
		return this.getToken(TSSParser.ELSE, 0);
	}
	public block(): BlockContext {
		return this.getTypedRuleContext(BlockContext, 0) as BlockContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_elseClause;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterElseClause) {
	 		listener.enterElseClause(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitElseClause) {
	 		listener.exitElseClause(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitElseClause) {
			return visitor.visitElseClause(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ExpressionStatementContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_expressionStatement;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterExpressionStatement) {
	 		listener.enterExpressionStatement(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitExpressionStatement) {
	 		listener.exitExpressionStatement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitExpressionStatement) {
			return visitor.visitExpressionStatement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ElementContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public conditionalElement(): ConditionalElementContext {
		return this.getTypedRuleContext(ConditionalElementContext, 0) as ConditionalElementContext;
	}
	public regularElement(): RegularElementContext {
		return this.getTypedRuleContext(RegularElementContext, 0) as RegularElementContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_element;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterElement) {
	 		listener.enterElement(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitElement) {
	 		listener.exitElement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitElement) {
			return visitor.visitElement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ConditionalElementContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public IF(): TerminalNode {
		return this.getToken(TSSParser.IF, 0);
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
	public element_list(): ElementContext[] {
		return this.getTypedRuleContexts(ElementContext) as ElementContext[];
	}
	public element(i: number): ElementContext {
		return this.getTypedRuleContext(ElementContext, i) as ElementContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_conditionalElement;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterConditionalElement) {
	 		listener.enterConditionalElement(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitConditionalElement) {
	 		listener.exitConditionalElement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitConditionalElement) {
			return visitor.visitConditionalElement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class RegularElementContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public selector(): SelectorContext {
		return this.getTypedRuleContext(SelectorContext, 0) as SelectorContext;
	}
	public property_list(): PropertyContext[] {
		return this.getTypedRuleContexts(PropertyContext) as PropertyContext[];
	}
	public property(i: number): PropertyContext {
		return this.getTypedRuleContext(PropertyContext, i) as PropertyContext;
	}
	public element_list(): ElementContext[] {
		return this.getTypedRuleContexts(ElementContext) as ElementContext[];
	}
	public element(i: number): ElementContext {
		return this.getTypedRuleContext(ElementContext, i) as ElementContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_regularElement;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterRegularElement) {
	 		listener.enterRegularElement(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitRegularElement) {
	 		listener.exitRegularElement(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitRegularElement) {
			return visitor.visitRegularElement(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class SelectorContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
	public idSelector(): IdSelectorContext {
		return this.getTypedRuleContext(IdSelectorContext, 0) as IdSelectorContext;
	}
	public classSelector_list(): ClassSelectorContext[] {
		return this.getTypedRuleContexts(ClassSelectorContext) as ClassSelectorContext[];
	}
	public classSelector(i: number): ClassSelectorContext {
		return this.getTypedRuleContext(ClassSelectorContext, i) as ClassSelectorContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_selector;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterSelector) {
	 		listener.enterSelector(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitSelector) {
	 		listener.exitSelector(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitSelector) {
			return visitor.visitSelector(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class IdSelectorContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_idSelector;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterIdSelector) {
	 		listener.enterIdSelector(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitIdSelector) {
	 		listener.exitIdSelector(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitIdSelector) {
			return visitor.visitIdSelector(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ClassSelectorContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_classSelector;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterClassSelector) {
	 		listener.enterClassSelector(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitClassSelector) {
	 		listener.exitClassSelector(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitClassSelector) {
			return visitor.visitClassSelector(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PropertyContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
	public propertyValue(): PropertyValueContext {
		return this.getTypedRuleContext(PropertyValueContext, 0) as PropertyValueContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_property;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterProperty) {
	 		listener.enterProperty(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitProperty) {
	 		listener.exitProperty(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitProperty) {
			return visitor.visitProperty(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PropertyValueContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public stringLiteral(): StringLiteralContext {
		return this.getTypedRuleContext(StringLiteralContext, 0) as StringLiteralContext;
	}
	public contentExpression(): ContentExpressionContext {
		return this.getTypedRuleContext(ContentExpressionContext, 0) as ContentExpressionContext;
	}
	public jsExpression(): JsExpressionContext {
		return this.getTypedRuleContext(JsExpressionContext, 0) as JsExpressionContext;
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_propertyValue;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterPropertyValue) {
	 		listener.enterPropertyValue(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitPropertyValue) {
	 		listener.exitPropertyValue(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitPropertyValue) {
			return visitor.visitPropertyValue(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ContentExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public contentPart_list(): ContentPartContext[] {
		return this.getTypedRuleContexts(ContentPartContext) as ContentPartContext[];
	}
	public contentPart(i: number): ContentPartContext {
		return this.getTypedRuleContext(ContentPartContext, i) as ContentPartContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_contentExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterContentExpression) {
	 		listener.enterContentExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitContentExpression) {
	 		listener.exitContentExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitContentExpression) {
			return visitor.visitContentExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ContentPartContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public stringLiteral(): StringLiteralContext {
		return this.getTypedRuleContext(StringLiteralContext, 0) as StringLiteralContext;
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_contentPart;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterContentPart) {
	 		listener.enterContentPart(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitContentPart) {
	 		listener.exitContentPart(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitContentPart) {
			return visitor.visitContentPart(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class JsExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_jsExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterJsExpression) {
	 		listener.enterJsExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitJsExpression) {
	 		listener.exitJsExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitJsExpression) {
			return visitor.visitJsExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public assignmentExpression(): AssignmentExpressionContext {
		return this.getTypedRuleContext(AssignmentExpressionContext, 0) as AssignmentExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_expression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterExpression) {
	 		listener.enterExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitExpression) {
	 		listener.exitExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitExpression) {
			return visitor.visitExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class AssignmentExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public conditionalExpression(): ConditionalExpressionContext {
		return this.getTypedRuleContext(ConditionalExpressionContext, 0) as ConditionalExpressionContext;
	}
	public assignmentExpression(): AssignmentExpressionContext {
		return this.getTypedRuleContext(AssignmentExpressionContext, 0) as AssignmentExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_assignmentExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterAssignmentExpression) {
	 		listener.enterAssignmentExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitAssignmentExpression) {
	 		listener.exitAssignmentExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitAssignmentExpression) {
			return visitor.visitAssignmentExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ConditionalExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public logicalOrExpression(): LogicalOrExpressionContext {
		return this.getTypedRuleContext(LogicalOrExpressionContext, 0) as LogicalOrExpressionContext;
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
	public conditionalExpression(): ConditionalExpressionContext {
		return this.getTypedRuleContext(ConditionalExpressionContext, 0) as ConditionalExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_conditionalExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterConditionalExpression) {
	 		listener.enterConditionalExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitConditionalExpression) {
	 		listener.exitConditionalExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitConditionalExpression) {
			return visitor.visitConditionalExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class LogicalOrExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public logicalAndExpression_list(): LogicalAndExpressionContext[] {
		return this.getTypedRuleContexts(LogicalAndExpressionContext) as LogicalAndExpressionContext[];
	}
	public logicalAndExpression(i: number): LogicalAndExpressionContext {
		return this.getTypedRuleContext(LogicalAndExpressionContext, i) as LogicalAndExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_logicalOrExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterLogicalOrExpression) {
	 		listener.enterLogicalOrExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitLogicalOrExpression) {
	 		listener.exitLogicalOrExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitLogicalOrExpression) {
			return visitor.visitLogicalOrExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class LogicalAndExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public equalityExpression_list(): EqualityExpressionContext[] {
		return this.getTypedRuleContexts(EqualityExpressionContext) as EqualityExpressionContext[];
	}
	public equalityExpression(i: number): EqualityExpressionContext {
		return this.getTypedRuleContext(EqualityExpressionContext, i) as EqualityExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_logicalAndExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterLogicalAndExpression) {
	 		listener.enterLogicalAndExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitLogicalAndExpression) {
	 		listener.exitLogicalAndExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitLogicalAndExpression) {
			return visitor.visitLogicalAndExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class EqualityExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public relationalExpression_list(): RelationalExpressionContext[] {
		return this.getTypedRuleContexts(RelationalExpressionContext) as RelationalExpressionContext[];
	}
	public relationalExpression(i: number): RelationalExpressionContext {
		return this.getTypedRuleContext(RelationalExpressionContext, i) as RelationalExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_equalityExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterEqualityExpression) {
	 		listener.enterEqualityExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitEqualityExpression) {
	 		listener.exitEqualityExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitEqualityExpression) {
			return visitor.visitEqualityExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class RelationalExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public additiveExpression_list(): AdditiveExpressionContext[] {
		return this.getTypedRuleContexts(AdditiveExpressionContext) as AdditiveExpressionContext[];
	}
	public additiveExpression(i: number): AdditiveExpressionContext {
		return this.getTypedRuleContext(AdditiveExpressionContext, i) as AdditiveExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_relationalExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterRelationalExpression) {
	 		listener.enterRelationalExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitRelationalExpression) {
	 		listener.exitRelationalExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitRelationalExpression) {
			return visitor.visitRelationalExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class AdditiveExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public multiplicativeExpression_list(): MultiplicativeExpressionContext[] {
		return this.getTypedRuleContexts(MultiplicativeExpressionContext) as MultiplicativeExpressionContext[];
	}
	public multiplicativeExpression(i: number): MultiplicativeExpressionContext {
		return this.getTypedRuleContext(MultiplicativeExpressionContext, i) as MultiplicativeExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_additiveExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterAdditiveExpression) {
	 		listener.enterAdditiveExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitAdditiveExpression) {
	 		listener.exitAdditiveExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitAdditiveExpression) {
			return visitor.visitAdditiveExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class MultiplicativeExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public unaryExpression_list(): UnaryExpressionContext[] {
		return this.getTypedRuleContexts(UnaryExpressionContext) as UnaryExpressionContext[];
	}
	public unaryExpression(i: number): UnaryExpressionContext {
		return this.getTypedRuleContext(UnaryExpressionContext, i) as UnaryExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_multiplicativeExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterMultiplicativeExpression) {
	 		listener.enterMultiplicativeExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitMultiplicativeExpression) {
	 		listener.exitMultiplicativeExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitMultiplicativeExpression) {
			return visitor.visitMultiplicativeExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class UnaryExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public postfixExpression(): PostfixExpressionContext {
		return this.getTypedRuleContext(PostfixExpressionContext, 0) as PostfixExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_unaryExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterUnaryExpression) {
	 		listener.enterUnaryExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitUnaryExpression) {
	 		listener.exitUnaryExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitUnaryExpression) {
			return visitor.visitUnaryExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PostfixExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public primaryExpression(): PrimaryExpressionContext {
		return this.getTypedRuleContext(PrimaryExpressionContext, 0) as PrimaryExpressionContext;
	}
	public callSuffix_list(): CallSuffixContext[] {
		return this.getTypedRuleContexts(CallSuffixContext) as CallSuffixContext[];
	}
	public callSuffix(i: number): CallSuffixContext {
		return this.getTypedRuleContext(CallSuffixContext, i) as CallSuffixContext;
	}
	public memberSuffix_list(): MemberSuffixContext[] {
		return this.getTypedRuleContexts(MemberSuffixContext) as MemberSuffixContext[];
	}
	public memberSuffix(i: number): MemberSuffixContext {
		return this.getTypedRuleContext(MemberSuffixContext, i) as MemberSuffixContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_postfixExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterPostfixExpression) {
	 		listener.enterPostfixExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitPostfixExpression) {
	 		listener.exitPostfixExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitPostfixExpression) {
			return visitor.visitPostfixExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class CallSuffixContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public argumentList(): ArgumentListContext {
		return this.getTypedRuleContext(ArgumentListContext, 0) as ArgumentListContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_callSuffix;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterCallSuffix) {
	 		listener.enterCallSuffix(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitCallSuffix) {
	 		listener.exitCallSuffix(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitCallSuffix) {
			return visitor.visitCallSuffix(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class MemberSuffixContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_memberSuffix;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterMemberSuffix) {
	 		listener.enterMemberSuffix(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitMemberSuffix) {
	 		listener.exitMemberSuffix(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitMemberSuffix) {
			return visitor.visitMemberSuffix(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class ArgumentListContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public expression_list(): ExpressionContext[] {
		return this.getTypedRuleContexts(ExpressionContext) as ExpressionContext[];
	}
	public expression(i: number): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, i) as ExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_argumentList;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterArgumentList) {
	 		listener.enterArgumentList(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitArgumentList) {
	 		listener.exitArgumentList(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitArgumentList) {
			return visitor.visitArgumentList(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class PrimaryExpressionContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
	public literal(): LiteralContext {
		return this.getTypedRuleContext(LiteralContext, 0) as LiteralContext;
	}
	public expression(): ExpressionContext {
		return this.getTypedRuleContext(ExpressionContext, 0) as ExpressionContext;
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_primaryExpression;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterPrimaryExpression) {
	 		listener.enterPrimaryExpression(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitPrimaryExpression) {
	 		listener.exitPrimaryExpression(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitPrimaryExpression) {
			return visitor.visitPrimaryExpression(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class LiteralContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public stringLiteral(): StringLiteralContext {
		return this.getTypedRuleContext(StringLiteralContext, 0) as StringLiteralContext;
	}
	public NUMBER(): TerminalNode {
		return this.getToken(TSSParser.NUMBER, 0);
	}
	public BOOLEAN(): TerminalNode {
		return this.getToken(TSSParser.BOOLEAN, 0);
	}
	public NULL(): TerminalNode {
		return this.getToken(TSSParser.NULL, 0);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_literal;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterLiteral) {
	 		listener.enterLiteral(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitLiteral) {
	 		listener.exitLiteral(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitLiteral) {
			return visitor.visitLiteral(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}


export class StringLiteralContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public STRING(): TerminalNode {
		return this.getToken(TSSParser.STRING, 0);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_stringLiteral;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterStringLiteral) {
	 		listener.enterStringLiteral(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitStringLiteral) {
	 		listener.exitStringLiteral(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitStringLiteral) {
			return visitor.visitStringLiteral(this);
		} else {
			return visitor.visitChildren(this);
		}
	}
}
