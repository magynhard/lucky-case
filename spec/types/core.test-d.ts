import LuckyCase, { type CaseType, type CaseTypeInput, type FormatType } from 'lucky-case';
import InvalidCaseError from '../../src/lucky-case/custom-errors/invalid-case-error.js';
import InvalidConstantError from '../../src/lucky-case/custom-errors/invalid-constant-error.js';

const version: string = LuckyCase.getVersion();
const detected: CaseType | null = LuckyCase.case('snake_case');
const detectedAll: CaseType[] | null = LuckyCase.cases('validformultiple');
const detectedNoPrefix: CaseType | null = LuckyCase.case('_snake_case', false);

const caseInput: CaseTypeInput = 'snake_case';
const converted: string = LuckyCase.convertCase('some_snake', caseInput);
const convertedNoPrefix: string = LuckyCase.convertCase('_some_snake', LuckyCase.PASCAL_CASE, false);

const maybeCase: string = 'SNAKE_CASE';
if (LuckyCase.isValidCaseType(maybeCase)) {
    const narrowed: CaseType = maybeCase;
    const regex: RegExp = LuckyCase.CASES[narrowed];
    void regex;
}

const formatKey: FormatType = LuckyCase.CAPITAL;
const formatRegex: RegExp = LuckyCase.FORMATS[formatKey];
const isValidStr: boolean = LuckyCase.isValidCaseString('validString');

const s1: string = LuckyCase.toUpperCase('abc');
const b1: boolean = LuckyCase.isUpperCase('ABC');
const s2: string = LuckyCase.toLowerCase('ABC');
const b2: boolean = LuckyCase.isLowerCase('abc');
const s3: string = LuckyCase.toSnakeCase('AbCd', false);
const b3: boolean = LuckyCase.isSnakeCase('ab_cd', false);
const s4: string = LuckyCase.toUpperSnakeCase('AbCd');
const b4: boolean = LuckyCase.isUpperSnakeCase('AB_CD');
const s5: string = LuckyCase.toPascalCase('ab_cd');
const b5: boolean = LuckyCase.isPascalCase('AbCd');
const s6: string = LuckyCase.toCamelCase('ab_cd');
const b6: boolean = LuckyCase.isCamelCase('abCd');
const s7: string = LuckyCase.toDashCase('AbCd');
const b7: boolean = LuckyCase.isDashCase('ab-cd');
const s8: string = LuckyCase.toUpperDashCase('AbCd');
const b8: boolean = LuckyCase.isUpperDashCase('AB-CD');
const s9: string = LuckyCase.toTrainCase('ab_cd');
const b9: boolean = LuckyCase.isTrainCase('Ab-Cd');
const s10: string = LuckyCase.toWordCase('AbCd');
const b10: boolean = LuckyCase.isWordCase('ab cd');
const s11: string = LuckyCase.toUpperWordCase('AbCd');
const b11: boolean = LuckyCase.isUpperWordCase('AB CD');
const s12: string = LuckyCase.toCapitalWordCase('ab_cd');
const b12: boolean = LuckyCase.isCapitalWordCase('Ab Cd');
const s13: string = LuckyCase.toSentenceCase('ab_cd');
const b13: boolean = LuckyCase.isSentenceCase('Ab cd');
const s14: string = LuckyCase.toCapital('abc', true);
const s15: string = LuckyCase.capitalize('abc');
const b14: boolean = LuckyCase.isCapital('Abc');
const b15: boolean = LuckyCase.isCapitalized('Abc');
const s16: string = LuckyCase.decapitalize('Abc', true);
const b16: boolean = LuckyCase.isNotCapital('abc');
const b17: boolean = LuckyCase.isDecapitalized('abc');
const s17: string = LuckyCase.toMixedCase('ab_cd', false);
const b18: boolean = LuckyCase.isMixedCase('ab_Cd');
const s18: string = LuckyCase.swapCase('Ab-c_D', true);
const cNum: number = LuckyCase.constantize<number>('some_num');
const deconst1: string = LuckyCase.deconstantize(Date);
const deconst2: string = LuckyCase.deconstantize(Date, 'SNAKE_CASE');
const cut: string = LuckyCase.cutUnderscoresAtStart('___abc');
const got: string = LuckyCase.getUnderscoresAtStart('___abc');
const parts: string[] = LuckyCase.splitCaseString('ab_cd');

const err1 = new InvalidCaseError('invalid');
const err2 = new InvalidConstantError('invalid');
const err1Name: 'InvalidCaseError' = err1.name;
const err2Name: 'InvalidConstantError' = err2.name;

// String.prototype must NOT be augmented unless 'lucky-case/string' is imported
// @ts-expect-error toSnakeCase should not exist on string without importing lucky-case/string
'hello'.toSnakeCase();

void [
    version, detected, detectedAll, detectedNoPrefix, converted, convertedNoPrefix,
    formatRegex, isValidStr, s1, b1, s2, b2, s3, b3, s4, b4, s5, b5, s6, b6, s7, b7,
    s8, b8, s9, b9, s10, b10, s11, b11, s12, b12, s13, b13, s14, s15, b14, b15,
    s16, b16, b17, s17, b18, s18, cNum, deconst1, deconst2, cut, got, parts,
    err1Name, err2Name,
];
