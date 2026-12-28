import LuckyCase, { type CaseType } from 'lucky-case/string';
import 'lucky-case/string';

const lcVersion: string = LuckyCase.getVersion();

const c1: CaseType | null = 'snake_case'.letterCase();
const c2: CaseType | null = '_snake_case'.letterCase(false);
const c3: CaseType[] | null = 'validformultiple'.letterCases();
const c4: CaseType[] | null = '_validformultiple'.letterCases(false);
const cv: string = 'some_snake'.convertCase('pascal_case', false);
const vs: boolean = 'snake_case'.isValidCaseString();

const s1: string = 'abc'.toUpperCase();
const b1: boolean = 'ABC'.isUpperCase();
const s2: string = 'ABC'.toLowerCase();
const b2: boolean = 'abc'.isLowerCase();
const s3: string = 'AbCd'.toSnakeCase(false);
const b3: boolean = 'ab_cd'.isSnakeCase(false);
const s4: string = 'AbCd'.toUpperSnakeCase();
const b4: boolean = 'AB_CD'.isUpperSnakeCase();
const s5: string = 'ab_cd'.toPascalCase();
const b5: boolean = 'AbCd'.isPascalCase();
const s6: string = 'ab_cd'.toCamelCase();
const b6: boolean = 'abCd'.isCamelCase();
const s7: string = 'AbCd'.toDashCase();
const b7: boolean = 'ab-cd'.isDashCase();
const s8: string = 'AbCd'.toUpperDashCase();
const b8: boolean = 'AB-CD'.isUpperDashCase();
const s9: string = 'ab_cd'.toTrainCase();
const b9: boolean = 'Ab-Cd'.isTrainCase();
const s10: string = 'AbCd'.toWordCase();
const b10: boolean = 'ab cd'.isWordCase();
const s11: string = 'AbCd'.toUpperWordCase();
const b11: boolean = 'AB CD'.isUpperWordCase();
const s12: string = 'ab_cd'.toCapitalWordCase();
const b12: boolean = 'Ab Cd'.isCapitalWordCase();
const s13: string = 'ab_cd'.toSentenceCase();
const b13: boolean = 'Ab cd'.isSentenceCase();
const s14: string = 'abc'.toCapital(true);
const s15: string = 'abc'.capitalize();
const b14: boolean = 'Abc'.isCapital();
const b15: boolean = 'Abc'.isCapitalized();
const s16: string = 'Abc'.decapitalize(true);
const b16: boolean = 'abc'.isNotCapital();
const b17: boolean = 'abc'.isDecapitalized();
const s17: string = 'ab_cd'.toMixedCase(true);
const b18: boolean = 'ab_Cd'.isMixedCase();
const s18: string = 'Ab-c_D'.swapCase(true);
const cNum: number = 'some_num'.constantize<number>();

void [
    lcVersion, c1, c2, c3, c4, cv, vs, s1, b1, s2, b2, s3, b3, s4, b4, s5, b5,
    s6, b6, s7, b7, s8, b8, s9, b9, s10, b10, s11, b11, s12, b12, s13, b13,
    s14, s15, b14, b15, s16, b16, b17, s17, b18, s18, cNum,
];
