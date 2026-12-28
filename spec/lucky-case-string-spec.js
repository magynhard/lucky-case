


import { createRequire } from 'node:module';
import { describe, it, expect, beforeEach } from 'vitest';

const require = createRequire(import.meta.url);
const LuckyCase = require('../src/lucky-case/lucky-case.js');
const InvalidCaseError = require('../src/lucky-case/custom-errors/invalid-case-error');

describe('String', function () {
    let Returned;

    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        Returned = require('../src/lucky-case/string.js');
    });

    it('returns LuckyCase when required', function () {
        expect(Returned).toBe(LuckyCase);
    });

    describe('Test Conversions', function () {
        it('converts into several cases', function () {
            expect("TestCase".toSnakeCase()).toEqual('test_case');
            expect("TestCase".toUpperSnakeCase()).toEqual('TEST_CASE');
            expect("test_case".toPascalCase()).toEqual('TestCase');
            expect("test-case".toCamelCase()).toEqual('testCase');
            expect("TestCaseMore".toDashCase()).toEqual('test-case-more');
            expect("TestCaseMore".toUpperDashCase()).toEqual('TEST-CASE-MORE');
            expect("TestCaseMore".toTrainCase()).toEqual('Test-Case-More');
            expect("TestCaseMore".toUpperCase()).toEqual('TESTCASEMORE');
            expect("TestCaseMore".toLowerCase()).toEqual('testcasemore');
            expect("TestCaseMore".swapCase()).toEqual('tESTcASEmORE');
            expect("Test-Case-More".swapCase()).toEqual('tEST_cASE_mORE');
            expect("test_Case-More".swapCase()).toEqual('TEST-cASE_mORE');
            expect("some".toCapital()).toEqual('Some');
            expect("some".capitalize()).toEqual('Some');
        });
        it('constantizes', function () {
            global.TestCaseString = 'salami';
            expect("TestCaseString".constantize()).toEqual('salami');
        });
        it('detects cases', function () {
            expect('snake_case_string'.letterCase()).toEqual('SNAKE_CASE');
            expect('UPPER_SNAKE_CASE_STRING'.letterCase()).toEqual('UPPER_SNAKE_CASE');
            expect('PascalCaseString'.letterCase()).toEqual('PASCAL_CASE');
            expect('camelCaseString'.letterCase()).toEqual('CAMEL_CASE');
            expect('dash-case-string'.letterCase()).toEqual('DASH_CASE');
            expect('UPPER-DASH-CASE-STRING'.letterCase()).toEqual('UPPER_DASH_CASE');
            expect('Train-Case-String'.letterCase()).toEqual('TRAIN_CASE');
            expect('mixed_Case-string'.letterCase()).toEqual('MIXED_CASE');
            expect('mi%&/xed_Case-string'.letterCase()).toEqual(null);
        });
        it('checks cases', function () {
            expect('snake_case_string'.isSnakeCase()).toEqual(true);
            expect('UPPER_SNAKE_CASE_STRING'.isUpperSnakeCase()).toEqual(true);
            expect('PascalCaseString'.isPascalCase()).toEqual(true);
            expect('camelCaseString'.isCamelCase()).toEqual(true);
            expect('dash-case-string'.isDashCase()).toEqual(true);
            expect('UPPER-DASH-CASE-STRING'.isUpperDashCase()).toEqual(true);
            expect('Train-Case-String'.isTrainCase()).toEqual(true);
            expect('mixed_Case-string'.isMixedCase()).toEqual(true);
        });
    });

    describe('Complete 41 String.prototype methods coverage', function () {
        it('letterCase and letterCases support allow_prefixed_underscores and invalid strings', function () {
            expect('_snake_case'.letterCase()).toEqual('SNAKE_CASE');
            expect('_snake_case'.letterCase(false)).toEqual(null);
            expect('lotofcases'.letterCases().sort()).toEqual(
                ['SNAKE_CASE', 'DASH_CASE', 'CAMEL_CASE', 'WORD_CASE'].sort()
            );
            expect('_lotofcases'.letterCases(true).sort()).toEqual(
                ['SNAKE_CASE', 'DASH_CASE', 'CAMEL_CASE', 'WORD_CASE'].sort()
            );
            expect('_lotofcases'.letterCases(false)).toEqual(null);
            expect('$$$'.letterCases()).toEqual(null);
        });

        it('convertCase converts valid types, respects preserve_prefixed_underscores, and throws on invalid type', function () {
            expect('ExampleString'.convertCase('SNAKE_CASE')).toEqual('example_string');
            expect('ExampleString'.convertCase('dash_case')).toEqual('example-string');
            expect('_ExampleString'.convertCase('SNAKE_CASE', false)).toEqual('example_string');
            expect(() => 'ExampleString'.convertCase('FANTASIA_CASE')).toThrow(InvalidCaseError);
        });

        it('toUpperCase, isUpperCase, toLowerCase, isLowerCase', function () {
            expect('Hello_äöü'.toUpperCase()).toEqual('HELLO_ÄÖÜ');
            expect('HELLO'.isUpperCase()).toEqual(true);
            expect('Hello'.isUpperCase()).toEqual(false);
            expect('Hello_ÄÖÜ'.toLowerCase()).toEqual('hello_äöü');
            expect('hello'.isLowerCase()).toEqual(true);
            expect('Hello'.isLowerCase()).toEqual(false);
        });

        it('empty string toCapital, capitalize, decapitalize return empty string', function () {
            expect(''.toCapital()).toEqual('');
            expect(''.capitalize()).toEqual('');
            expect(''.decapitalize()).toEqual('');
        });

        it('all converters support preserve_prefixed_underscores flag', function () {
            expect('_TestCase'.toSnakeCase()).toEqual('_test_case');
            expect('_TestCase'.toSnakeCase(false)).toEqual('test_case');

            expect('_TestCase'.toUpperSnakeCase()).toEqual('_TEST_CASE');
            expect('_TestCase'.toUpperSnakeCase(false)).toEqual('TEST_CASE');

            expect('_test_case'.toPascalCase()).toEqual('_TestCase');
            expect('_test_case'.toPascalCase(false)).toEqual('TestCase');

            expect('_test-case'.toCamelCase()).toEqual('_testCase');
            expect('_test-case'.toCamelCase(false)).toEqual('testCase');

            expect('_TestCase'.toDashCase()).toEqual('_test-case');
            expect('_TestCase'.toDashCase(false)).toEqual('test-case');

            expect('_TestCase'.toUpperDashCase()).toEqual('_TEST-CASE');
            expect('_TestCase'.toUpperDashCase(false)).toEqual('TEST-CASE');

            expect('_TestCase'.toTrainCase()).toEqual('_Test-Case');
            expect('_TestCase'.toTrainCase(false)).toEqual('Test-Case');

            expect('_TestCase'.toWordCase()).toEqual('_test case');
            expect('_TestCase'.toWordCase(false)).toEqual('test case');

            expect('TestCaseMore'.toUpperWordCase()).toEqual('TEST CASE MORE');
            expect('_TestCaseMore'.toUpperWordCase()).toEqual('_TEST CASE MORE');
            expect('_TestCaseMore'.toUpperWordCase(false)).toEqual('TEST CASE MORE');

            expect('_TestCase'.toCapitalWordCase()).toEqual('_Test Case');
            expect('_TestCase'.toCapitalWordCase(false)).toEqual('Test Case');

            expect('_TestCase'.toSentenceCase()).toEqual('_Test case');
            expect('_TestCase'.toSentenceCase(false)).toEqual('Test case');
        });

        it('all checkers support allow_prefixed_underscores flag', function () {
            const checkerSamples = [
                ['isSnakeCase', '_snake_case'],
                ['isUpperSnakeCase', '_UPPER_SNAKE'],
                ['isPascalCase', '_PascalCase'],
                ['isCamelCase', '_camelCase'],
                ['isDashCase', '_dash-case'],
                ['isUpperDashCase', '_UPPER-DASH'],
                ['isTrainCase', '_Train-Case'],
                ['isWordCase', '_word case'],
                ['isUpperWordCase', '_UPPER WORD'],
                ['isCapitalWordCase', '_Capital Word'],
                ['isSentenceCase', '_Sentence case'],
                ['isMixedCase', '_mixed_Case'],
            ];

            for (const [method, sample] of checkerSamples) {
                expect(sample[method]()).toEqual(true);
                expect(sample[method](true)).toEqual(true);
                expect(sample[method](false)).toEqual(false);
            }
        });

        it('toCapital, capitalize, isCapital, isCapitalized, decapitalize, isNotCapital, isDecapitalized', function () {
            expect('_example'.toCapital()).toEqual('_example');
            expect('_example'.toCapital(true)).toEqual('_Example');
            expect('_example'.capitalize()).toEqual('_example');
            expect('_example'.capitalize(true)).toEqual('_Example');

            expect('Example'.isCapital()).toEqual(true);
            expect('example'.isCapital()).toEqual(false);
            expect('_example'.isCapital()).toEqual(true);
            expect('_example'.isCapital(true)).toEqual(false);

            expect('Example'.isCapitalized()).toEqual(true);
            expect('_example'.isCapitalized(true)).toEqual(false);

            expect('Example'.decapitalize()).toEqual('example');
            expect('_Example'.decapitalize()).toEqual('_Example');
            expect('_Example'.decapitalize(true)).toEqual('_example');

            expect('example'.isNotCapital()).toEqual(true);
            expect('Example'.isNotCapital()).toEqual(false);
            expect('_example'.isNotCapital()).toEqual(false);
            expect('_example'.isNotCapital(true)).toEqual(true);

            expect('example'.isDecapitalized()).toEqual(true);
            expect('Example'.isDecapitalized()).toEqual(false);
            expect('_example'.isDecapitalized(true)).toEqual(true);
        });

        it('toMixedCase defaults preserve_prefixed_underscores to false on String.prototype', function () {
            const defaultResult = '_example_string'.toMixedCase();
            expect(defaultResult).not.toEqual('_example_string');
            expect(defaultResult[0]).not.toEqual('_');
            expect(defaultResult.isMixedCase()).toEqual(true);

            const preservedResult = '_example_string'.toMixedCase(true);
            expect(preservedResult).not.toEqual('_example_string');
            expect(preservedResult[0]).toEqual('_');
            expect(preservedResult.isMixedCase()).toEqual(true);
        });

        it('swapCase supports default false and true preserve_prefixed_underscores', function () {
            expect('_Example-Case'.swapCase()).toEqual('-eXAMPLE_cASE');
            expect('_Example-Case'.swapCase(true)).toEqual('_eXAMPLE_cASE');
        });

        it('constantize resolves slash-delimited paths', function () {
            global.TestCasePath = 'path-value';
            expect('test/case_path'.constantize()).toEqual('path-value');
        });
    });
});


describe('String.isValidCaseString', function () {
    beforeEach(function () {
        // require inside, to make not available in other tests but only here in this file
        require('../src/lucky-case/string.js');
    });
    describe('check valid case strings: ', function () {
        it("recognizes valid case string 'snake_case'", function () {
            expect("snake_case".isValidCaseString()).toEqual(true);
        });
        it("recognizes valid case string 'UPPER-DASH-CASE'", function () {
            expect("UPPER-DASH-CASE".isValidCaseString()).toEqual(true);
        });
        it("recognizes valid case string 'word case string'", function () {
            expect("word case string".isValidCaseString()).toEqual(true);
        });
        it("recognizes valid case string 'some Mixed-case_string'", function () {
            expect("some Mixed-case_string".isValidCaseString()).toEqual(true);
        });
        it("recognizes valid case string with prefixed underscores", function () {
            expect("_snake_case".isValidCaseString()).toEqual(true);
        });
    });
    describe('check invalid case strings: ', function () {
        it("does not recognize invalid case string '4pple Cais'", function () {
            expect("4pple Cais".isValidCaseString()).toEqual(false);
        });
        it("does not recognize invalid case string '$pecial'", function () {
            expect("$pecial".isValidCaseString()).toEqual(false);
        });
        it("does not recognize invalid case string ')(§/$=)?'", function () {
            expect(")(§/$=)?".isValidCaseString()).toEqual(false);
        });
        it("does not recognize empty string", function () {
            expect("".isValidCaseString()).toEqual(false);
        });
    });
});
