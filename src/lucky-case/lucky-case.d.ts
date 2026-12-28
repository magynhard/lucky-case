/**
 * LuckyCase
 *
 * Convert and detect various letter cases in strings
 */
declare class LuckyCase {
    /** Regex map of all supported letter cases */
    static readonly CASES: Record<LuckyCase.CaseType, RegExp>;
    /** Regex map of all supported format checks */
    static readonly FORMATS: Record<LuckyCase.FormatType, RegExp>;

    static readonly SNAKE_CASE: 'SNAKE_CASE';
    static readonly UPPER_SNAKE_CASE: 'UPPER_SNAKE_CASE';
    static readonly PASCAL_CASE: 'PASCAL_CASE';
    static readonly CAMEL_CASE: 'CAMEL_CASE';
    static readonly DASH_CASE: 'DASH_CASE';
    static readonly UPPER_DASH_CASE: 'UPPER_DASH_CASE';
    static readonly TRAIN_CASE: 'TRAIN_CASE';
    static readonly WORD_CASE: 'WORD_CASE';
    static readonly UPPER_WORD_CASE: 'UPPER_WORD_CASE';
    static readonly CAPITAL_WORD_CASE: 'CAPITAL_WORD_CASE';
    static readonly SENTENCE_CASE: 'SENTENCE_CASE';
    static readonly MIXED_CASE: 'MIXED_CASE';

    static readonly CAPITAL: 'CAPITAL';
    static readonly UPPER_CASE: 'UPPER_CASE';
    static readonly LOWER_CASE: 'LOWER_CASE';

    /**
     * Get the version of the used library
     *
     * @example
     * LuckyCase.getVersion(); // => '1.2.0'
     */
    static getVersion(): string;

    /**
     * Get type of case of string (one key of LuckyCase.CASES).
     *
     * If more than one case matches, the first match wins.
     * Match priority is the order of the regex in LuckyCase.CASES.
     *
     * @example
     * LuckyCase.case('snake_case_string');  // => 'SNAKE_CASE'
     * LuckyCase.case('_snake_case', false); // => null
     * LuckyCase.case('invalid$string');     // => null
     */
    static case(string: string, allow_prefixed_underscores?: boolean): LuckyCase.CaseType | null;

    /**
     * Get types of cases of string (keys of LuckyCase.CASES).
     *
     * @example
     * LuckyCase.cases('validformultiple'); // => ['SNAKE_CASE', 'CAMEL_CASE', 'DASH_CASE', 'WORD_CASE']
     * LuckyCase.cases('_lotofcases', false); // => null
     * LuckyCase.cases('invalid$string');   // => null
     */
    static cases(string: string, allow_prefixed_underscores?: boolean): LuckyCase.CaseType[] | null;

    /**
     * Convert a string into the given case type.
     *
     * @example
     * LuckyCase.convertCase('some_snake', 'PASCAL_CASE');     // => 'SomeSnake'
     * LuckyCase.convertCase('some_snake', 'dash_case');       // => 'some-snake'
     * LuckyCase.convertCase('_some_snake', 'CAMEL_CASE', false); // => 'someSnake'
     */
    static convertCase(
        string: string,
        case_type: LuckyCase.CaseTypeInput,
        preserve_prefixed_underscores?: boolean
    ): string;

    /**
     * Check if given case type is a valid case type.
     *
     * @example
     * LuckyCase.isValidCaseType('SNAKE_CASE'); // => true
     * LuckyCase.isValidCaseType('APPLE_CASE'); // => false
     */
    static isValidCaseType(case_type: string): case_type is LuckyCase.CaseType;

    /**
     * Check if the string matches any of the available cases.
     *
     * @example
     * LuckyCase.isValidCaseString('validString');   // => true
     * LuckyCase.isValidCaseString('1nV4lid$tring'); // => false
     */
    static isValidCaseString(string: string): boolean;

    /**
     * Convert all characters inside the string into upper case.
     *
     * @example
     * LuckyCase.toUpperCase('this-isAnExample_string'); // => 'THIS-ISANEXAMPLE_STRING'
     * LuckyCase.toUpperCase('straße');                  // => 'STRASSE'
     */
    static toUpperCase(string: string): string;

    /**
     * Check if all characters inside the string are upper case.
     *
     * @example
     * LuckyCase.isUpperCase('UPPER50984'); // => true
     * LuckyCase.isUpperCase('Upper');      // => false
     */
    static isUpperCase(string: string): boolean;

    /**
     * Convert all characters inside the string into lower case.
     *
     * @example
     * LuckyCase.toLowerCase('this-isAnExample_string'); // => 'this-isanexample_string'
     */
    static toLowerCase(string: string): string;

    /**
     * Check if all characters inside the string are lower case.
     *
     * @example
     * LuckyCase.isLowerCase('lower_cheese'); // => true
     * LuckyCase.isLowerCase('Lower');        // => false
     */
    static isLowerCase(string: string): boolean;

    /**
     * Convert the given string from any case into snake case.
     *
     * @example
     * LuckyCase.toSnakeCase('this-isAnExample_string'); // => 'this_is_an_example_string'
     * LuckyCase.toSnakeCase('_ExampleString');          // => '_example_string'
     * LuckyCase.toSnakeCase('_ExampleString', false);   // => 'example_string'
     */
    static toSnakeCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is snake case.
     *
     * @example
     * LuckyCase.isSnakeCase('valid_snake_case');   // => true
     * LuckyCase.isSnakeCase('_snake_case', false); // => false
     */
    static isSnakeCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into upper snake case.
     *
     * @example
     * LuckyCase.toUpperSnakeCase('this-isAnExample_string'); // => 'THIS_IS_AN_EXAMPLE_STRING'
     * LuckyCase.toUpperSnakeCase('_ExampleString', false);   // => 'EXAMPLE_STRING'
     */
    static toUpperSnakeCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is upper snake case.
     *
     * @example
     * LuckyCase.isUpperSnakeCase('UPPER_SNAKE');    // => true
     * LuckyCase.isUpperSnakeCase('_UPPER_SNAKE', false); // => false
     */
    static isUpperSnakeCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into pascal case.
     *
     * @example
     * LuckyCase.toPascalCase('this-isAnExample_string'); // => 'ThisIsAnExampleString'
     * LuckyCase.toPascalCase('_example_string', false);  // => 'ExampleString'
     */
    static toPascalCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is upper pascal case.
     *
     * @example
     * LuckyCase.isPascalCase('PascalCase');         // => true
     * LuckyCase.isPascalCase('_PascalCase', false); // => false
     */
    static isPascalCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into camel case.
     *
     * @example
     * LuckyCase.toCamelCase('this-isAnExample_string'); // => 'thisIsAnExampleString'
     * LuckyCase.toCamelCase('_example_string', false);  // => 'exampleString'
     */
    static toCamelCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is camel case.
     *
     * @example
     * LuckyCase.isCamelCase('toCamelCase');         // => true
     * LuckyCase.isCamelCase('_toCamelCase', false); // => false
     */
    static isCamelCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into dash case.
     *
     * @example
     * LuckyCase.toDashCase('this-isAnExample_string'); // => 'this-is-an-example-string'
     * LuckyCase.toDashCase('_ExampleString', false);   // => 'example-string'
     */
    static toDashCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is dash case.
     *
     * @example
     * LuckyCase.isDashCase('dash-case');         // => true
     * LuckyCase.isDashCase('_dash-case', false); // => false
     */
    static isDashCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into upper dash case.
     *
     * @example
     * LuckyCase.toUpperDashCase('this-isAnExample_string'); // => 'THIS-IS-AN-EXAMPLE-STRING'
     * LuckyCase.toUpperDashCase('_ExampleString', false);   // => 'EXAMPLE-STRING'
     */
    static toUpperDashCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is upper dash case.
     *
     * @example
     * LuckyCase.isUpperDashCase('DASH-CASE');         // => true
     * LuckyCase.isUpperDashCase('_DASH-CASE', false); // => false
     */
    static isUpperDashCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into train case.
     *
     * @example
     * LuckyCase.toTrainCase('this-isAnExample_string'); // => 'This-Is-An-Example-String'
     * LuckyCase.toTrainCase('_example_string', false);  // => 'Example-String'
     */
    static toTrainCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is train case.
     *
     * @example
     * LuckyCase.isTrainCase('Train-Case');         // => true
     * LuckyCase.isTrainCase('_Train-Case', false); // => false
     */
    static isTrainCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into word case.
     *
     * @example
     * LuckyCase.toWordCase('this-isAnExample_string'); // => 'this is an example string'
     * LuckyCase.toWordCase('_ExampleString', false);   // => 'example string'
     */
    static toWordCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is word case.
     *
     * @example
     * LuckyCase.isWordCase('word case');         // => true
     * LuckyCase.isWordCase('_word case', false); // => false
     */
    static isWordCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into upper word case.
     *
     * @example
     * LuckyCase.toUpperWordCase('this-isAnExample_string'); // => 'THIS IS AN EXAMPLE STRING'
     * LuckyCase.toUpperWordCase('_ExampleString', false);   // => 'EXAMPLE STRING'
     */
    static toUpperWordCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is upper word case.
     *
     * @example
     * LuckyCase.isUpperWordCase('UPPER WORD CASE');    // => true
     * LuckyCase.isUpperWordCase('_UPPER WORD', false); // => false
     */
    static isUpperWordCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into capital word case.
     *
     * @example
     * LuckyCase.toCapitalWordCase('this-isAnExample_string'); // => 'This Is An Example String'
     * LuckyCase.toCapitalWordCase('_example_string', false);  // => 'Example String'
     */
    static toCapitalWordCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is capital word case.
     *
     * @example
     * LuckyCase.isCapitalWordCase('Capital Word Case');    // => true
     * LuckyCase.isCapitalWordCase('_Capital Word', false); // => false
     */
    static isCapitalWordCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into sentence case.
     *
     * @example
     * LuckyCase.toSentenceCase('this-isAnExample_string'); // => 'This is an example string'
     * LuckyCase.toSentenceCase('_example_string', false);  // => 'Example string'
     */
    static toSentenceCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is sentence case.
     *
     * @example
     * LuckyCase.isSentenceCase('Sentence case string');    // => true
     * LuckyCase.isSentenceCase('_Sentence case', false);   // => false
     */
    static isSentenceCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the first character to capital.
     *
     * @example
     * LuckyCase.toCapital('example');        // => 'Example'
     * LuckyCase.toCapital('_example');       // => '_example'
     * LuckyCase.toCapital('_example', true); // => '_Example'
     */
    static toCapital(string: string, skip_prefixed_underscores?: boolean): string;

    /**
     * Convert the first character to capital. Alias for `toCapital`.
     *
     * @example
     * LuckyCase.capitalize('exAmple');        // => 'ExAmple'
     * LuckyCase.capitalize('_exAmple', true); // => '_ExAmple'
     */
    static capitalize(string: string, skip_prefixed_underscores?: boolean): string;

    /**
     * Check if the string's first character is a capital letter.
     *
     * @example
     * LuckyCase.isCapital('Some');         // => true
     * LuckyCase.isCapital('_some', true);  // => false
     */
    static isCapital(string: string, skip_prefixed_underscores?: boolean): boolean;

    /**
     * Check if the string's first character is a capital letter. Alias for `isCapital`.
     *
     * @example
     * LuckyCase.isCapitalized('Some');        // => true
     * LuckyCase.isCapitalized('some');        // => false
     * LuckyCase.isCapitalized('_Some', true); // => true
     */
    static isCapitalized(string: string, skip_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the first character to lower case.
     *
     * @example
     * LuckyCase.decapitalize('ExAmple');        // => 'exAmple'
     * LuckyCase.decapitalize('_ExAmple', true); // => '_exAmple'
     */
    static decapitalize(string: string, skip_prefixed_underscores?: boolean): string;

    /**
     * Check if the string's first character is a lower case letter.
     *
     * @example
     * LuckyCase.isNotCapital('soMe');         // => true
     * LuckyCase.isNotCapital('Some');         // => false
     * LuckyCase.isNotCapital('_some', true);  // => true
     */
    static isNotCapital(string: string, skip_prefixed_underscores?: boolean): boolean;

    /**
     * Check if the string's first character is a lower case letter. Alias for `isNotCapital`.
     *
     * @example
     * LuckyCase.isDecapitalized('somE');        // => true
     * LuckyCase.isDecapitalized('SomE');        // => false
     * LuckyCase.isDecapitalized('_somE', true); // => true
     */
    static isDecapitalized(string: string, skip_prefixed_underscores?: boolean): boolean;

    /**
     * Convert the given string from any case into mixed case.
     * The new string is ensured to be different from the input.
     *
     * @example
     * LuckyCase.toMixedCase('this-isAnExample_string'); // => e.g. 'This-Is_anExample-string'
     * LuckyCase.toMixedCase('_example_string', false);  // => e.g. 'Example-STRING'
     */
    static toMixedCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Check if the string is a valid mixed case (without special characters!).
     *
     * @example
     * LuckyCase.isMixedCase('mixed_Case');          // => true
     * LuckyCase.isMixedCase('_mixed_Case', false);  // => false
     */
    static isMixedCase(string: string, allow_prefixed_underscores?: boolean): boolean;

    /**
     * Swaps character cases in string (lower <-> upper, dash <-> underscore).
     *
     * @example
     * LuckyCase.swapCase('this-isAnExample_string'); // => 'THIS_ISaNeXAMPLE-STRING'
     * LuckyCase.swapCase('_Example-Case', true);     // => '_eXAMPLE_cASE'
     */
    static swapCase(string: string, preserve_prefixed_underscores?: boolean): string;

    /**
     * Convert the string from any case into pascal case and cast it into a constant.
     *
     * @example
     * LuckyCase.constantize('this-isAnExample_string'); // => ThisIsAnExampleString
     * LuckyCase.constantize('this/is_an/example_path'); // => ThisIsAnExamplePath
     */
    static constantize<T = any>(string: string): T;

    /**
     * Deconvert the constant back into specified target case type.
     *
     * @example
     * LuckyCase.deconstantize(function myFunction() {}); // => 'myFunction'
     * LuckyCase.deconstantize(TextEncoder, 'SNAKE_CASE'); // => 'text_encoder'
     */
    static deconstantize(constant: Function, case_type?: LuckyCase.CaseTypeInput): string;

    /**
     * Return string without underscores at the start.
     *
     * @example
     * LuckyCase.cutUnderscoresAtStart('___hello'); // => 'hello'
     * LuckyCase.cutUnderscoresAtStart('hello');    // => 'hello'
     */
    static cutUnderscoresAtStart(string: string): string;

    /**
     * Return the underscores at the start of the string.
     *
     * @example
     * LuckyCase.getUnderscoresAtStart('___hello'); // => '___'
     * LuckyCase.getUnderscoresAtStart('hello');    // => ''
     */
    static getUnderscoresAtStart(string: string): string;

    /**
     * Split the string into parts by all (different) case separators.
     *
     * @example
     * LuckyCase.splitCaseString('this-isAnExample_string'); // => ['this', 'is', 'an', 'example', 'string']
     * LuckyCase.splitCaseString('UPPER_SNAKE_CASE');        // => ['upper', 'snake', 'case']
     */
    static splitCaseString(string: string): string[];
}

declare namespace LuckyCase {
    type CaseType =
        | 'SNAKE_CASE'
        | 'UPPER_SNAKE_CASE'
        | 'PASCAL_CASE'
        | 'CAMEL_CASE'
        | 'DASH_CASE'
        | 'UPPER_DASH_CASE'
        | 'TRAIN_CASE'
        | 'WORD_CASE'
        | 'UPPER_WORD_CASE'
        | 'CAPITAL_WORD_CASE'
        | 'SENTENCE_CASE'
        | 'MIXED_CASE';

    type CaseTypeInput = CaseType | Lowercase<CaseType> | (string & {});

    type FormatType = 'CAPITAL' | 'UPPER_CASE' | 'LOWER_CASE';
}

export = LuckyCase;
