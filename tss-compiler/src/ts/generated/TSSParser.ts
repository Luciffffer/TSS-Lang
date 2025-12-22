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
	public static readonly T__31 = 32;
	public static readonly COMPONENT = 33;
	public static readonly IF = 34;
	public static readonly SCRIPT = 35;
	public static readonly CONST = 36;
	public static readonly LET = 37;
	public static readonly STATE = 38;
	public static readonly FUNCTION = 39;
	public static readonly RETURN = 40;
	public static readonly NULL = 41;
	public static readonly BOOLEAN = 42;
	public static readonly NUMBER = 43;
	public static readonly STRING = 44;
	public static readonly ID = 45;
	public static readonly WS = 46;
	public static readonly LINE_COMMENT = 47;
	public static readonly BLOCK_COMMENT = 48;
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
	public static readonly RULE_expressionStatement = 12;
	public static readonly RULE_element = 13;
	public static readonly RULE_conditionalElement = 14;
	public static readonly RULE_regularElement = 15;
	public static readonly RULE_selector = 16;
	public static readonly RULE_tagSelector = 17;
	public static readonly RULE_idSelector = 18;
	public static readonly RULE_classSelector = 19;
	public static readonly RULE_property = 20;
	public static readonly RULE_propertyValue = 21;
	public static readonly RULE_contentExpression = 22;
	public static readonly RULE_contentPart = 23;
	public static readonly RULE_jsExpression = 24;
	public static readonly RULE_expression = 25;
	public static readonly RULE_assignmentExpression = 26;
	public static readonly RULE_logicalOrExpression = 27;
	public static readonly RULE_logicalAndExpression = 28;
	public static readonly RULE_equalityExpression = 29;
	public static readonly RULE_relationalExpression = 30;
	public static readonly RULE_additiveExpression = 31;
	public static readonly RULE_multiplicativeExpression = 32;
	public static readonly RULE_unaryExpression = 33;
	public static readonly RULE_postfixExpression = 34;
	public static readonly RULE_callSuffix = 35;
	public static readonly RULE_memberSuffix = 36;
	public static readonly RULE_argumentList = 37;
	public static readonly RULE_primaryExpression = 38;
	public static readonly RULE_literal = 39;
	public static readonly RULE_stringLiteral = 40;
	public static readonly literalNames: (string | null)[] = [ null, "'@import'", 
                                                            "'{'", "'}'", 
                                                            "'from'", "';'", 
                                                            "','", "'='", 
                                                            "'('", "')'", 
                                                            "'if'", "'else'", 
                                                            "'#'", "'.'", 
                                                            "':'", "'+='", 
                                                            "'-='", "'*='", 
                                                            "'/='", "'||'", 
                                                            "'&&'", "'=='", 
                                                            "'!='", "'<'", 
                                                            "'>'", "'<='", 
                                                            "'>='", "'+'", 
                                                            "'-'", "'*'", 
                                                            "'/'", "'%'", 
                                                            "'!'", "'@component'", 
                                                            "'@if'", "'script'", 
                                                            "'const'", "'var'", 
                                                            "'state'", "'function'", 
                                                            "'return'", 
                                                            "'null'" ];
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
                                                             null, "COMPONENT", 
                                                             "IF", "SCRIPT", 
                                                             "CONST", "LET", 
                                                             "STATE", "FUNCTION", 
                                                             "RETURN", "NULL", 
                                                             "BOOLEAN", 
                                                             "NUMBER", "STRING", 
                                                             "ID", "WS", 
                                                             "LINE_COMMENT", 
                                                             "BLOCK_COMMENT" ];
	// tslint:disable:no-trailing-whitespace
	public static readonly ruleNames: string[] = [
		"program", "importStatement", "importList", "component", "scriptBlock", 
		"statement", "variableDeclaration", "functionDeclaration", "parameterList", 
		"block", "returnStatement", "ifStatement", "expressionStatement", "element", 
		"conditionalElement", "regularElement", "selector", "tagSelector", "idSelector", 
		"classSelector", "property", "propertyValue", "contentExpression", "contentPart", 
		"jsExpression", "expression", "assignmentExpression", "logicalOrExpression", 
		"logicalAndExpression", "equalityExpression", "relationalExpression", 
		"additiveExpression", "multiplicativeExpression", "unaryExpression", "postfixExpression", 
		"callSuffix", "memberSuffix", "argumentList", "primaryExpression", "literal", 
		"stringLiteral",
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
			this.state = 85;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===1) {
				{
				{
				this.state = 82;
				this.importStatement();
				}
				}
				this.state = 87;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 91;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===33) {
				{
				{
				this.state = 88;
				this.component();
				}
				}
				this.state = 93;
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
			this.state = 107;
			this._errHandler.sync(this);
			switch ( this._interp.adaptivePredict(this._input, 2, this._ctx) ) {
			case 1:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 94;
				this.match(TSSParser.T__0);
				this.state = 95;
				this.match(TSSParser.T__1);
				this.state = 96;
				this.importList();
				this.state = 97;
				this.match(TSSParser.T__2);
				this.state = 98;
				this.match(TSSParser.T__3);
				this.state = 99;
				this.match(TSSParser.STRING);
				this.state = 100;
				this.match(TSSParser.T__4);
				}
				break;
			case 2:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 102;
				this.match(TSSParser.T__0);
				this.state = 103;
				this.match(TSSParser.ID);
				this.state = 104;
				this.match(TSSParser.T__3);
				this.state = 105;
				this.match(TSSParser.STRING);
				this.state = 106;
				this.match(TSSParser.T__4);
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
			this.state = 109;
			this.match(TSSParser.ID);
			this.state = 114;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===6) {
				{
				{
				this.state = 110;
				this.match(TSSParser.T__5);
				this.state = 111;
				this.match(TSSParser.ID);
				}
				}
				this.state = 116;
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
			this.state = 117;
			this.match(TSSParser.COMPONENT);
			this.state = 118;
			this.match(TSSParser.ID);
			this.state = 119;
			this.match(TSSParser.T__1);
			this.state = 121;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===35) {
				{
				this.state = 120;
				this.scriptBlock();
				}
			}

			this.state = 126;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===34 || _la===45) {
				{
				{
				this.state = 123;
				this.element();
				}
				}
				this.state = 128;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 129;
			this.match(TSSParser.T__2);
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
			this.state = 131;
			this.match(TSSParser.SCRIPT);
			this.state = 132;
			this.match(TSSParser.T__1);
			this.state = 136;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 402654464) !== 0) || ((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & 16369) !== 0)) {
				{
				{
				this.state = 133;
				this.statement();
				}
				}
				this.state = 138;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 139;
			this.match(TSSParser.T__2);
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
			this.state = 146;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 36:
			case 37:
			case 38:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 141;
				this.variableDeclaration();
				}
				break;
			case 39:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 142;
				this.functionDeclaration();
				}
				break;
			case 8:
			case 27:
			case 28:
			case 32:
			case 41:
			case 42:
			case 43:
			case 44:
			case 45:
				this.enterOuterAlt(localctx, 3);
				{
				this.state = 143;
				this.expressionStatement();
				}
				break;
			case 40:
				this.enterOuterAlt(localctx, 4);
				{
				this.state = 144;
				this.returnStatement();
				}
				break;
			case 10:
				this.enterOuterAlt(localctx, 5);
				{
				this.state = 145;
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
			this.state = 148;
			_la = this._input.LA(1);
			if(!(((((_la - 36)) & ~0x1F) === 0 && ((1 << (_la - 36)) & 7) !== 0))) {
			this._errHandler.recoverInline(this);
			}
			else {
				this._errHandler.reportMatch(this);
			    this.consume();
			}
			this.state = 149;
			this.match(TSSParser.ID);
			this.state = 152;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===7) {
				{
				this.state = 150;
				this.match(TSSParser.T__6);
				this.state = 151;
				this.expression();
				}
			}

			this.state = 154;
			this.match(TSSParser.T__4);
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
			this.state = 156;
			this.match(TSSParser.FUNCTION);
			this.state = 157;
			this.match(TSSParser.ID);
			this.state = 158;
			this.match(TSSParser.T__7);
			this.state = 160;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===45) {
				{
				this.state = 159;
				this.parameterList();
				}
			}

			this.state = 162;
			this.match(TSSParser.T__8);
			this.state = 163;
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
			this.state = 165;
			this.match(TSSParser.ID);
			this.state = 170;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===6) {
				{
				{
				this.state = 166;
				this.match(TSSParser.T__5);
				this.state = 167;
				this.match(TSSParser.ID);
				}
				}
				this.state = 172;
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
			this.state = 173;
			this.match(TSSParser.T__1);
			this.state = 177;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 402654464) !== 0) || ((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & 16369) !== 0)) {
				{
				{
				this.state = 174;
				this.statement();
				}
				}
				this.state = 179;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 180;
			this.match(TSSParser.T__2);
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
			this.state = 182;
			this.match(TSSParser.RETURN);
			this.state = 184;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 402653440) !== 0) || ((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & 15873) !== 0)) {
				{
				this.state = 183;
				this.expression();
				}
			}

			this.state = 186;
			this.match(TSSParser.T__4);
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
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 188;
			this.match(TSSParser.T__9);
			this.state = 189;
			this.match(TSSParser.T__7);
			this.state = 190;
			this.expression();
			this.state = 191;
			this.match(TSSParser.T__8);
			this.state = 192;
			this.block();
			this.state = 195;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (_la===11) {
				{
				this.state = 193;
				this.match(TSSParser.T__10);
				this.state = 194;
				this.block();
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
	public expressionStatement(): ExpressionStatementContext {
		let localctx: ExpressionStatementContext = new ExpressionStatementContext(this, this._ctx, this.state);
		this.enterRule(localctx, 24, TSSParser.RULE_expressionStatement);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 197;
			this.expression();
			this.state = 198;
			this.match(TSSParser.T__4);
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
		this.enterRule(localctx, 26, TSSParser.RULE_element);
		try {
			this.state = 202;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 34:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 200;
				this.conditionalElement();
				}
				break;
			case 45:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 201;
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
		this.enterRule(localctx, 28, TSSParser.RULE_conditionalElement);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 204;
			this.match(TSSParser.IF);
			this.state = 205;
			this.match(TSSParser.T__7);
			this.state = 206;
			this.expression();
			this.state = 207;
			this.match(TSSParser.T__8);
			this.state = 208;
			this.match(TSSParser.T__1);
			this.state = 212;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===34 || _la===45) {
				{
				{
				this.state = 209;
				this.element();
				}
				}
				this.state = 214;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 215;
			this.match(TSSParser.T__2);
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
		this.enterRule(localctx, 30, TSSParser.RULE_regularElement);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 217;
			this.selector();
			this.state = 218;
			this.match(TSSParser.T__1);
			this.state = 223;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===34 || _la===45) {
				{
				this.state = 221;
				this._errHandler.sync(this);
				switch ( this._interp.adaptivePredict(this._input, 16, this._ctx) ) {
				case 1:
					{
					this.state = 219;
					this.property();
					}
					break;
				case 2:
					{
					this.state = 220;
					this.element();
					}
					break;
				}
				}
				this.state = 225;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			}
			this.state = 226;
			this.match(TSSParser.T__2);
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
		this.enterRule(localctx, 32, TSSParser.RULE_selector);
		let _la: number;
		try {
			this.state = 239;
			this._errHandler.sync(this);
			switch ( this._interp.adaptivePredict(this._input, 20, this._ctx) ) {
			case 1:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 228;
				this.tagSelector();
				this.state = 230;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				if (_la===12) {
					{
					this.state = 229;
					this.idSelector();
					}
				}

				this.state = 235;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
				while (_la===13) {
					{
					{
					this.state = 232;
					this.classSelector();
					}
					}
					this.state = 237;
					this._errHandler.sync(this);
					_la = this._input.LA(1);
				}
				}
				break;
			case 2:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 238;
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
	public tagSelector(): TagSelectorContext {
		let localctx: TagSelectorContext = new TagSelectorContext(this, this._ctx, this.state);
		this.enterRule(localctx, 34, TSSParser.RULE_tagSelector);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 241;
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
	public idSelector(): IdSelectorContext {
		let localctx: IdSelectorContext = new IdSelectorContext(this, this._ctx, this.state);
		this.enterRule(localctx, 36, TSSParser.RULE_idSelector);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 243;
			this.match(TSSParser.T__11);
			this.state = 244;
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
		this.enterRule(localctx, 38, TSSParser.RULE_classSelector);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 246;
			this.match(TSSParser.T__12);
			this.state = 247;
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
		this.enterRule(localctx, 40, TSSParser.RULE_property);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 249;
			this.match(TSSParser.ID);
			this.state = 250;
			this.match(TSSParser.T__13);
			this.state = 251;
			this.propertyValue();
			this.state = 252;
			this.match(TSSParser.T__4);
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
		this.enterRule(localctx, 42, TSSParser.RULE_propertyValue);
		try {
			this.state = 257;
			this._errHandler.sync(this);
			switch ( this._interp.adaptivePredict(this._input, 21, this._ctx) ) {
			case 1:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 254;
				this.stringLiteral();
				}
				break;
			case 2:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 255;
				this.contentExpression();
				}
				break;
			case 3:
				this.enterOuterAlt(localctx, 3);
				{
				this.state = 256;
				this.jsExpression();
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
		this.enterRule(localctx, 44, TSSParser.RULE_contentExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 259;
			this.contentPart();
			this.state = 261;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			do {
				{
				{
				this.state = 260;
				this.contentPart();
				}
				}
				this.state = 263;
				this._errHandler.sync(this);
				_la = this._input.LA(1);
			} while (_la===44 || _la===45);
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
		this.enterRule(localctx, 46, TSSParser.RULE_contentPart);
		try {
			this.state = 267;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 44:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 265;
				this.stringLiteral();
				}
				break;
			case 45:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 266;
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
		this.enterRule(localctx, 48, TSSParser.RULE_jsExpression);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 269;
			this.match(TSSParser.T__1);
			this.state = 270;
			this.expression();
			this.state = 271;
			this.match(TSSParser.T__2);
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
		this.enterRule(localctx, 50, TSSParser.RULE_expression);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 273;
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
		this.enterRule(localctx, 52, TSSParser.RULE_assignmentExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 275;
			this.logicalOrExpression();
			this.state = 278;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 491648) !== 0)) {
				{
				this.state = 276;
				_la = this._input.LA(1);
				if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 491648) !== 0))) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				this.state = 277;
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
	public logicalOrExpression(): LogicalOrExpressionContext {
		let localctx: LogicalOrExpressionContext = new LogicalOrExpressionContext(this, this._ctx, this.state);
		this.enterRule(localctx, 54, TSSParser.RULE_logicalOrExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 280;
			this.logicalAndExpression();
			this.state = 285;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===19) {
				{
				{
				this.state = 281;
				this.match(TSSParser.T__18);
				this.state = 282;
				this.logicalAndExpression();
				}
				}
				this.state = 287;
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
		this.enterRule(localctx, 56, TSSParser.RULE_logicalAndExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 288;
			this.equalityExpression();
			this.state = 293;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===20) {
				{
				{
				this.state = 289;
				this.match(TSSParser.T__19);
				this.state = 290;
				this.equalityExpression();
				}
				}
				this.state = 295;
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
		this.enterRule(localctx, 58, TSSParser.RULE_equalityExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 296;
			this.relationalExpression();
			this.state = 301;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===21 || _la===22) {
				{
				{
				this.state = 297;
				_la = this._input.LA(1);
				if(!(_la===21 || _la===22)) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				this.state = 298;
				this.relationalExpression();
				}
				}
				this.state = 303;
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
		this.enterRule(localctx, 60, TSSParser.RULE_relationalExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 304;
			this.additiveExpression();
			this.state = 309;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 125829120) !== 0)) {
				{
				{
				this.state = 305;
				_la = this._input.LA(1);
				if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 125829120) !== 0))) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				this.state = 306;
				this.additiveExpression();
				}
				}
				this.state = 311;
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
		this.enterRule(localctx, 62, TSSParser.RULE_additiveExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 312;
			this.multiplicativeExpression();
			this.state = 317;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===27 || _la===28) {
				{
				{
				this.state = 313;
				_la = this._input.LA(1);
				if(!(_la===27 || _la===28)) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				this.state = 314;
				this.multiplicativeExpression();
				}
				}
				this.state = 319;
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
		this.enterRule(localctx, 64, TSSParser.RULE_multiplicativeExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 320;
			this.unaryExpression();
			this.state = 325;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while ((((_la) & ~0x1F) === 0 && ((1 << _la) & 3758096384) !== 0)) {
				{
				{
				this.state = 321;
				_la = this._input.LA(1);
				if(!((((_la) & ~0x1F) === 0 && ((1 << _la) & 3758096384) !== 0))) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				this.state = 322;
				this.unaryExpression();
				}
				}
				this.state = 327;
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
		this.enterRule(localctx, 66, TSSParser.RULE_unaryExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 329;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if (((((_la - 27)) & ~0x1F) === 0 && ((1 << (_la - 27)) & 35) !== 0)) {
				{
				this.state = 328;
				_la = this._input.LA(1);
				if(!(((((_la - 27)) & ~0x1F) === 0 && ((1 << (_la - 27)) & 35) !== 0))) {
				this._errHandler.recoverInline(this);
				}
				else {
					this._errHandler.reportMatch(this);
				    this.consume();
				}
				}
			}

			this.state = 331;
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
		this.enterRule(localctx, 68, TSSParser.RULE_postfixExpression);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 333;
			this.primaryExpression();
			this.state = 338;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===8 || _la===13) {
				{
				this.state = 336;
				this._errHandler.sync(this);
				switch (this._input.LA(1)) {
				case 8:
					{
					this.state = 334;
					this.callSuffix();
					}
					break;
				case 13:
					{
					this.state = 335;
					this.memberSuffix();
					}
					break;
				default:
					throw new NoViableAltException(this);
				}
				}
				this.state = 340;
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
		this.enterRule(localctx, 70, TSSParser.RULE_callSuffix);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 341;
			this.match(TSSParser.T__7);
			this.state = 343;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			if ((((_la) & ~0x1F) === 0 && ((1 << _la) & 402653440) !== 0) || ((((_la - 32)) & ~0x1F) === 0 && ((1 << (_la - 32)) & 15873) !== 0)) {
				{
				this.state = 342;
				this.argumentList();
				}
			}

			this.state = 345;
			this.match(TSSParser.T__8);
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
		this.enterRule(localctx, 72, TSSParser.RULE_memberSuffix);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 347;
			this.match(TSSParser.T__12);
			this.state = 348;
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
		this.enterRule(localctx, 74, TSSParser.RULE_argumentList);
		let _la: number;
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 350;
			this.expression();
			this.state = 355;
			this._errHandler.sync(this);
			_la = this._input.LA(1);
			while (_la===6) {
				{
				{
				this.state = 351;
				this.match(TSSParser.T__5);
				this.state = 352;
				this.expression();
				}
				}
				this.state = 357;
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
		this.enterRule(localctx, 76, TSSParser.RULE_primaryExpression);
		try {
			this.state = 364;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 45:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 358;
				this.match(TSSParser.ID);
				}
				break;
			case 41:
			case 42:
			case 43:
			case 44:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 359;
				this.literal();
				}
				break;
			case 8:
				this.enterOuterAlt(localctx, 3);
				{
				this.state = 360;
				this.match(TSSParser.T__7);
				this.state = 361;
				this.expression();
				this.state = 362;
				this.match(TSSParser.T__8);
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
		this.enterRule(localctx, 78, TSSParser.RULE_literal);
		try {
			this.state = 370;
			this._errHandler.sync(this);
			switch (this._input.LA(1)) {
			case 44:
				this.enterOuterAlt(localctx, 1);
				{
				this.state = 366;
				this.stringLiteral();
				}
				break;
			case 43:
				this.enterOuterAlt(localctx, 2);
				{
				this.state = 367;
				this.match(TSSParser.NUMBER);
				}
				break;
			case 42:
				this.enterOuterAlt(localctx, 3);
				{
				this.state = 368;
				this.match(TSSParser.BOOLEAN);
				}
				break;
			case 41:
				this.enterOuterAlt(localctx, 4);
				{
				this.state = 369;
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
		this.enterRule(localctx, 80, TSSParser.RULE_stringLiteral);
		try {
			this.enterOuterAlt(localctx, 1);
			{
			this.state = 372;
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

	public static readonly _serializedATN: number[] = [4,1,48,375,2,0,7,0,2,
	1,7,1,2,2,7,2,2,3,7,3,2,4,7,4,2,5,7,5,2,6,7,6,2,7,7,7,2,8,7,8,2,9,7,9,2,
	10,7,10,2,11,7,11,2,12,7,12,2,13,7,13,2,14,7,14,2,15,7,15,2,16,7,16,2,17,
	7,17,2,18,7,18,2,19,7,19,2,20,7,20,2,21,7,21,2,22,7,22,2,23,7,23,2,24,7,
	24,2,25,7,25,2,26,7,26,2,27,7,27,2,28,7,28,2,29,7,29,2,30,7,30,2,31,7,31,
	2,32,7,32,2,33,7,33,2,34,7,34,2,35,7,35,2,36,7,36,2,37,7,37,2,38,7,38,2,
	39,7,39,2,40,7,40,1,0,5,0,84,8,0,10,0,12,0,87,9,0,1,0,5,0,90,8,0,10,0,12,
	0,93,9,0,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,1,3,1,108,8,
	1,1,2,1,2,1,2,5,2,113,8,2,10,2,12,2,116,9,2,1,3,1,3,1,3,1,3,3,3,122,8,3,
	1,3,5,3,125,8,3,10,3,12,3,128,9,3,1,3,1,3,1,4,1,4,1,4,5,4,135,8,4,10,4,
	12,4,138,9,4,1,4,1,4,1,5,1,5,1,5,1,5,1,5,3,5,147,8,5,1,6,1,6,1,6,1,6,3,
	6,153,8,6,1,6,1,6,1,7,1,7,1,7,1,7,3,7,161,8,7,1,7,1,7,1,7,1,8,1,8,1,8,5,
	8,169,8,8,10,8,12,8,172,9,8,1,9,1,9,5,9,176,8,9,10,9,12,9,179,9,9,1,9,1,
	9,1,10,1,10,3,10,185,8,10,1,10,1,10,1,11,1,11,1,11,1,11,1,11,1,11,1,11,
	3,11,196,8,11,1,12,1,12,1,12,1,13,1,13,3,13,203,8,13,1,14,1,14,1,14,1,14,
	1,14,1,14,5,14,211,8,14,10,14,12,14,214,9,14,1,14,1,14,1,15,1,15,1,15,1,
	15,5,15,222,8,15,10,15,12,15,225,9,15,1,15,1,15,1,16,1,16,3,16,231,8,16,
	1,16,5,16,234,8,16,10,16,12,16,237,9,16,1,16,3,16,240,8,16,1,17,1,17,1,
	18,1,18,1,18,1,19,1,19,1,19,1,20,1,20,1,20,1,20,1,20,1,21,1,21,1,21,3,21,
	258,8,21,1,22,1,22,4,22,262,8,22,11,22,12,22,263,1,23,1,23,3,23,268,8,23,
	1,24,1,24,1,24,1,24,1,25,1,25,1,26,1,26,1,26,3,26,279,8,26,1,27,1,27,1,
	27,5,27,284,8,27,10,27,12,27,287,9,27,1,28,1,28,1,28,5,28,292,8,28,10,28,
	12,28,295,9,28,1,29,1,29,1,29,5,29,300,8,29,10,29,12,29,303,9,29,1,30,1,
	30,1,30,5,30,308,8,30,10,30,12,30,311,9,30,1,31,1,31,1,31,5,31,316,8,31,
	10,31,12,31,319,9,31,1,32,1,32,1,32,5,32,324,8,32,10,32,12,32,327,9,32,
	1,33,3,33,330,8,33,1,33,1,33,1,34,1,34,1,34,5,34,337,8,34,10,34,12,34,340,
	9,34,1,35,1,35,3,35,344,8,35,1,35,1,35,1,36,1,36,1,36,1,37,1,37,1,37,5,
	37,354,8,37,10,37,12,37,357,9,37,1,38,1,38,1,38,1,38,1,38,1,38,3,38,365,
	8,38,1,39,1,39,1,39,1,39,3,39,371,8,39,1,40,1,40,1,40,0,0,41,0,2,4,6,8,
	10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40,42,44,46,48,50,52,54,56,
	58,60,62,64,66,68,70,72,74,76,78,80,0,7,1,0,36,38,2,0,7,7,15,18,1,0,21,
	22,1,0,23,26,1,0,27,28,1,0,29,31,2,0,27,28,32,32,378,0,85,1,0,0,0,2,107,
	1,0,0,0,4,109,1,0,0,0,6,117,1,0,0,0,8,131,1,0,0,0,10,146,1,0,0,0,12,148,
	1,0,0,0,14,156,1,0,0,0,16,165,1,0,0,0,18,173,1,0,0,0,20,182,1,0,0,0,22,
	188,1,0,0,0,24,197,1,0,0,0,26,202,1,0,0,0,28,204,1,0,0,0,30,217,1,0,0,0,
	32,239,1,0,0,0,34,241,1,0,0,0,36,243,1,0,0,0,38,246,1,0,0,0,40,249,1,0,
	0,0,42,257,1,0,0,0,44,259,1,0,0,0,46,267,1,0,0,0,48,269,1,0,0,0,50,273,
	1,0,0,0,52,275,1,0,0,0,54,280,1,0,0,0,56,288,1,0,0,0,58,296,1,0,0,0,60,
	304,1,0,0,0,62,312,1,0,0,0,64,320,1,0,0,0,66,329,1,0,0,0,68,333,1,0,0,0,
	70,341,1,0,0,0,72,347,1,0,0,0,74,350,1,0,0,0,76,364,1,0,0,0,78,370,1,0,
	0,0,80,372,1,0,0,0,82,84,3,2,1,0,83,82,1,0,0,0,84,87,1,0,0,0,85,83,1,0,
	0,0,85,86,1,0,0,0,86,91,1,0,0,0,87,85,1,0,0,0,88,90,3,6,3,0,89,88,1,0,0,
	0,90,93,1,0,0,0,91,89,1,0,0,0,91,92,1,0,0,0,92,1,1,0,0,0,93,91,1,0,0,0,
	94,95,5,1,0,0,95,96,5,2,0,0,96,97,3,4,2,0,97,98,5,3,0,0,98,99,5,4,0,0,99,
	100,5,44,0,0,100,101,5,5,0,0,101,108,1,0,0,0,102,103,5,1,0,0,103,104,5,
	45,0,0,104,105,5,4,0,0,105,106,5,44,0,0,106,108,5,5,0,0,107,94,1,0,0,0,
	107,102,1,0,0,0,108,3,1,0,0,0,109,114,5,45,0,0,110,111,5,6,0,0,111,113,
	5,45,0,0,112,110,1,0,0,0,113,116,1,0,0,0,114,112,1,0,0,0,114,115,1,0,0,
	0,115,5,1,0,0,0,116,114,1,0,0,0,117,118,5,33,0,0,118,119,5,45,0,0,119,121,
	5,2,0,0,120,122,3,8,4,0,121,120,1,0,0,0,121,122,1,0,0,0,122,126,1,0,0,0,
	123,125,3,26,13,0,124,123,1,0,0,0,125,128,1,0,0,0,126,124,1,0,0,0,126,127,
	1,0,0,0,127,129,1,0,0,0,128,126,1,0,0,0,129,130,5,3,0,0,130,7,1,0,0,0,131,
	132,5,35,0,0,132,136,5,2,0,0,133,135,3,10,5,0,134,133,1,0,0,0,135,138,1,
	0,0,0,136,134,1,0,0,0,136,137,1,0,0,0,137,139,1,0,0,0,138,136,1,0,0,0,139,
	140,5,3,0,0,140,9,1,0,0,0,141,147,3,12,6,0,142,147,3,14,7,0,143,147,3,24,
	12,0,144,147,3,20,10,0,145,147,3,22,11,0,146,141,1,0,0,0,146,142,1,0,0,
	0,146,143,1,0,0,0,146,144,1,0,0,0,146,145,1,0,0,0,147,11,1,0,0,0,148,149,
	7,0,0,0,149,152,5,45,0,0,150,151,5,7,0,0,151,153,3,50,25,0,152,150,1,0,
	0,0,152,153,1,0,0,0,153,154,1,0,0,0,154,155,5,5,0,0,155,13,1,0,0,0,156,
	157,5,39,0,0,157,158,5,45,0,0,158,160,5,8,0,0,159,161,3,16,8,0,160,159,
	1,0,0,0,160,161,1,0,0,0,161,162,1,0,0,0,162,163,5,9,0,0,163,164,3,18,9,
	0,164,15,1,0,0,0,165,170,5,45,0,0,166,167,5,6,0,0,167,169,5,45,0,0,168,
	166,1,0,0,0,169,172,1,0,0,0,170,168,1,0,0,0,170,171,1,0,0,0,171,17,1,0,
	0,0,172,170,1,0,0,0,173,177,5,2,0,0,174,176,3,10,5,0,175,174,1,0,0,0,176,
	179,1,0,0,0,177,175,1,0,0,0,177,178,1,0,0,0,178,180,1,0,0,0,179,177,1,0,
	0,0,180,181,5,3,0,0,181,19,1,0,0,0,182,184,5,40,0,0,183,185,3,50,25,0,184,
	183,1,0,0,0,184,185,1,0,0,0,185,186,1,0,0,0,186,187,5,5,0,0,187,21,1,0,
	0,0,188,189,5,10,0,0,189,190,5,8,0,0,190,191,3,50,25,0,191,192,5,9,0,0,
	192,195,3,18,9,0,193,194,5,11,0,0,194,196,3,18,9,0,195,193,1,0,0,0,195,
	196,1,0,0,0,196,23,1,0,0,0,197,198,3,50,25,0,198,199,5,5,0,0,199,25,1,0,
	0,0,200,203,3,28,14,0,201,203,3,30,15,0,202,200,1,0,0,0,202,201,1,0,0,0,
	203,27,1,0,0,0,204,205,5,34,0,0,205,206,5,8,0,0,206,207,3,50,25,0,207,208,
	5,9,0,0,208,212,5,2,0,0,209,211,3,26,13,0,210,209,1,0,0,0,211,214,1,0,0,
	0,212,210,1,0,0,0,212,213,1,0,0,0,213,215,1,0,0,0,214,212,1,0,0,0,215,216,
	5,3,0,0,216,29,1,0,0,0,217,218,3,32,16,0,218,223,5,2,0,0,219,222,3,40,20,
	0,220,222,3,26,13,0,221,219,1,0,0,0,221,220,1,0,0,0,222,225,1,0,0,0,223,
	221,1,0,0,0,223,224,1,0,0,0,224,226,1,0,0,0,225,223,1,0,0,0,226,227,5,3,
	0,0,227,31,1,0,0,0,228,230,3,34,17,0,229,231,3,36,18,0,230,229,1,0,0,0,
	230,231,1,0,0,0,231,235,1,0,0,0,232,234,3,38,19,0,233,232,1,0,0,0,234,237,
	1,0,0,0,235,233,1,0,0,0,235,236,1,0,0,0,236,240,1,0,0,0,237,235,1,0,0,0,
	238,240,5,45,0,0,239,228,1,0,0,0,239,238,1,0,0,0,240,33,1,0,0,0,241,242,
	5,45,0,0,242,35,1,0,0,0,243,244,5,12,0,0,244,245,5,45,0,0,245,37,1,0,0,
	0,246,247,5,13,0,0,247,248,5,45,0,0,248,39,1,0,0,0,249,250,5,45,0,0,250,
	251,5,14,0,0,251,252,3,42,21,0,252,253,5,5,0,0,253,41,1,0,0,0,254,258,3,
	80,40,0,255,258,3,44,22,0,256,258,3,48,24,0,257,254,1,0,0,0,257,255,1,0,
	0,0,257,256,1,0,0,0,258,43,1,0,0,0,259,261,3,46,23,0,260,262,3,46,23,0,
	261,260,1,0,0,0,262,263,1,0,0,0,263,261,1,0,0,0,263,264,1,0,0,0,264,45,
	1,0,0,0,265,268,3,80,40,0,266,268,5,45,0,0,267,265,1,0,0,0,267,266,1,0,
	0,0,268,47,1,0,0,0,269,270,5,2,0,0,270,271,3,50,25,0,271,272,5,3,0,0,272,
	49,1,0,0,0,273,274,3,52,26,0,274,51,1,0,0,0,275,278,3,54,27,0,276,277,7,
	1,0,0,277,279,3,52,26,0,278,276,1,0,0,0,278,279,1,0,0,0,279,53,1,0,0,0,
	280,285,3,56,28,0,281,282,5,19,0,0,282,284,3,56,28,0,283,281,1,0,0,0,284,
	287,1,0,0,0,285,283,1,0,0,0,285,286,1,0,0,0,286,55,1,0,0,0,287,285,1,0,
	0,0,288,293,3,58,29,0,289,290,5,20,0,0,290,292,3,58,29,0,291,289,1,0,0,
	0,292,295,1,0,0,0,293,291,1,0,0,0,293,294,1,0,0,0,294,57,1,0,0,0,295,293,
	1,0,0,0,296,301,3,60,30,0,297,298,7,2,0,0,298,300,3,60,30,0,299,297,1,0,
	0,0,300,303,1,0,0,0,301,299,1,0,0,0,301,302,1,0,0,0,302,59,1,0,0,0,303,
	301,1,0,0,0,304,309,3,62,31,0,305,306,7,3,0,0,306,308,3,62,31,0,307,305,
	1,0,0,0,308,311,1,0,0,0,309,307,1,0,0,0,309,310,1,0,0,0,310,61,1,0,0,0,
	311,309,1,0,0,0,312,317,3,64,32,0,313,314,7,4,0,0,314,316,3,64,32,0,315,
	313,1,0,0,0,316,319,1,0,0,0,317,315,1,0,0,0,317,318,1,0,0,0,318,63,1,0,
	0,0,319,317,1,0,0,0,320,325,3,66,33,0,321,322,7,5,0,0,322,324,3,66,33,0,
	323,321,1,0,0,0,324,327,1,0,0,0,325,323,1,0,0,0,325,326,1,0,0,0,326,65,
	1,0,0,0,327,325,1,0,0,0,328,330,7,6,0,0,329,328,1,0,0,0,329,330,1,0,0,0,
	330,331,1,0,0,0,331,332,3,68,34,0,332,67,1,0,0,0,333,338,3,76,38,0,334,
	337,3,70,35,0,335,337,3,72,36,0,336,334,1,0,0,0,336,335,1,0,0,0,337,340,
	1,0,0,0,338,336,1,0,0,0,338,339,1,0,0,0,339,69,1,0,0,0,340,338,1,0,0,0,
	341,343,5,8,0,0,342,344,3,74,37,0,343,342,1,0,0,0,343,344,1,0,0,0,344,345,
	1,0,0,0,345,346,5,9,0,0,346,71,1,0,0,0,347,348,5,13,0,0,348,349,5,45,0,
	0,349,73,1,0,0,0,350,355,3,50,25,0,351,352,5,6,0,0,352,354,3,50,25,0,353,
	351,1,0,0,0,354,357,1,0,0,0,355,353,1,0,0,0,355,356,1,0,0,0,356,75,1,0,
	0,0,357,355,1,0,0,0,358,365,5,45,0,0,359,365,3,78,39,0,360,361,5,8,0,0,
	361,362,3,50,25,0,362,363,5,9,0,0,363,365,1,0,0,0,364,358,1,0,0,0,364,359,
	1,0,0,0,364,360,1,0,0,0,365,77,1,0,0,0,366,371,3,80,40,0,367,371,5,43,0,
	0,368,371,5,42,0,0,369,371,5,41,0,0,370,366,1,0,0,0,370,367,1,0,0,0,370,
	368,1,0,0,0,370,369,1,0,0,0,371,79,1,0,0,0,372,373,5,44,0,0,373,81,1,0,
	0,0,38,85,91,107,114,121,126,136,146,152,160,170,177,184,195,202,212,221,
	223,230,235,239,257,263,267,278,285,293,301,309,317,325,329,336,338,343,
	355,364,370];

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
	public block_list(): BlockContext[] {
		return this.getTypedRuleContexts(BlockContext) as BlockContext[];
	}
	public block(i: number): BlockContext {
		return this.getTypedRuleContext(BlockContext, i) as BlockContext;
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
	public tagSelector(): TagSelectorContext {
		return this.getTypedRuleContext(TagSelectorContext, 0) as TagSelectorContext;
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
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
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


export class TagSelectorContext extends ParserRuleContext {
	constructor(parser?: TSSParser, parent?: ParserRuleContext, invokingState?: number) {
		super(parent, invokingState);
    	this.parser = parser;
	}
	public ID(): TerminalNode {
		return this.getToken(TSSParser.ID, 0);
	}
    public get ruleIndex(): number {
    	return TSSParser.RULE_tagSelector;
	}
	public enterRule(listener: TSSListener): void {
	    if(listener.enterTagSelector) {
	 		listener.enterTagSelector(this);
		}
	}
	public exitRule(listener: TSSListener): void {
	    if(listener.exitTagSelector) {
	 		listener.exitTagSelector(this);
		}
	}
	// @Override
	public accept<Result>(visitor: TSSVisitor<Result>): Result {
		if (visitor.visitTagSelector) {
			return visitor.visitTagSelector(this);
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
	public logicalOrExpression(): LogicalOrExpressionContext {
		return this.getTypedRuleContext(LogicalOrExpressionContext, 0) as LogicalOrExpressionContext;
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
