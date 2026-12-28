import LuckyCase = require('./lucky-case');

declare global {
    interface String {
        /**
         * Get type of case of string (one key of LuckyCase.CASES).
         *
         * @example
         * 'example'.letterCase();            // => 'SNAKE_CASE'
         * '_snake_case'.letterCase(false);   // => null
         */
        letterCase(allow_prefixed_underscores?: boolean): LuckyCase.CaseType | null;

        /**
         * Get types of cases of string (keys of LuckyCase.CASES).
         *
         * @example
         * 'example'.letterCases();           // => ['SNAKE_CASE', 'CAMEL_CASE', 'DASH_CASE', 'WORD_CASE']
         * '_lotofcases'.letterCases(false);  // => null
         */
        letterCases(allow_prefixed_underscores?: boolean): LuckyCase.CaseType[] | null;

        /**
         * Convert a string into the given case type.
         *
         * @example
         * 'some_snake'.convertCase('PASCAL_CASE');        // => 'SomeSnake'
         * '_some_snake'.convertCase('CAMEL_CASE', false); // => 'someSnake'
         */
        convertCase(case_type: LuckyCase.CaseTypeInput, preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string matches any of the available cases.
         *
         * @example
         * 'snake_case'.isValidCaseString(); // => true
         * '$pecial'.isValidCaseString();    // => false
         */
        isValidCaseString(): boolean;

        /**
         * Convert all characters inside the string into upper case.
         *
         * @example
         * 'this-isAnExample_string'.toUpperCase(); // => 'THIS-ISANEXAMPLE_STRING'
         */
        toUpperCase(): string;

        /**
         * Check if all characters inside the string are upper case.
         *
         * @example
         * 'UPPER50984'.isUpperCase(); // => true
         * 'Upper'.isUpperCase();      // => false
         */
        isUpperCase(): boolean;

        /**
         * Convert all characters inside the string into lower case.
         *
         * @example
         * 'this-isAnExample_string'.toLowerCase(); // => 'this-isanexample_string'
         */
        toLowerCase(): string;

        /**
         * Check if all characters inside the string are lower case.
         *
         * @example
         * 'lower_cheese'.isLowerCase(); // => true
         * 'Lower'.isLowerCase();        // => false
         */
        isLowerCase(): boolean;

        /**
         * Convert the string from any case into snake case.
         *
         * @example
         * 'this-isAnExample_string'.toSnakeCase(); // => 'this_is_an_example_string'
         * '_ExampleString'.toSnakeCase(false);     // => 'example_string'
         */
        toSnakeCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is snake case.
         *
         * @example
         * 'valid_snake_case'.isSnakeCase();   // => true
         * '_snake_case'.isSnakeCase(false);   // => false
         */
        isSnakeCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into upper snake case.
         *
         * @example
         * 'this-isAnExample_string'.toUpperSnakeCase(); // => 'THIS_IS_AN_EXAMPLE_STRING'
         * '_ExampleString'.toUpperSnakeCase(false);     // => 'EXAMPLE_STRING'
         */
        toUpperSnakeCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is upper snake case.
         *
         * @example
         * 'UPPER_SNAKE'.isUpperSnakeCase();        // => true
         * '_UPPER_SNAKE'.isUpperSnakeCase(false);  // => false
         */
        isUpperSnakeCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into pascal case.
         *
         * @example
         * 'this-isAnExample_string'.toPascalCase(); // => 'ThisIsAnExampleString'
         * '_example_string'.toPascalCase(false);    // => 'ExampleString'
         */
        toPascalCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is upper pascal case.
         *
         * @example
         * 'PascalCase'.isPascalCase();         // => true
         * '_PascalCase'.isPascalCase(false);   // => false
         */
        isPascalCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into camel case.
         *
         * @example
         * 'this-isAnExample_string'.toCamelCase(); // => 'thisIsAnExampleString'
         * '_example_string'.toCamelCase(false);    // => 'exampleString'
         */
        toCamelCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is camel case.
         *
         * @example
         * 'toCamelCase'.isCamelCase();         // => true
         * '_toCamelCase'.isCamelCase(false);   // => false
         */
        isCamelCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into dash case.
         *
         * @example
         * 'this-isAnExample_string'.toDashCase(); // => 'this-is-an-example-string'
         * '_ExampleString'.toDashCase(false);     // => 'example-string'
         */
        toDashCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is dash case.
         *
         * @example
         * 'dash-case'.isDashCase();         // => true
         * '_dash-case'.isDashCase(false);   // => false
         */
        isDashCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into upper dash case.
         *
         * @example
         * 'this-isAnExample_string'.toUpperDashCase(); // => 'THIS-IS-AN-EXAMPLE-STRING'
         * '_ExampleString'.toUpperDashCase(false);     // => 'EXAMPLE-STRING'
         */
        toUpperDashCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is upper dash case.
         *
         * @example
         * 'DASH-CASE'.isUpperDashCase();         // => true
         * '_DASH-CASE'.isUpperDashCase(false);   // => false
         */
        isUpperDashCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into train case.
         *
         * @example
         * 'this-isAnExample_string'.toTrainCase(); // => 'This-Is-An-Example-String'
         * '_example_string'.toTrainCase(false);    // => 'Example-String'
         */
        toTrainCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is train case.
         *
         * @example
         * 'Train-Case'.isTrainCase();         // => true
         * '_Train-Case'.isTrainCase(false);   // => false
         */
        isTrainCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into word case.
         *
         * @example
         * 'this-isAnExample_string'.toWordCase(); // => 'this is an example string'
         * '_ExampleString'.toWordCase(false);     // => 'example string'
         */
        toWordCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is word case.
         *
         * @example
         * 'word case'.isWordCase();         // => true
         * '_word case'.isWordCase(false);   // => false
         */
        isWordCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into upper word case.
         *
         * @example
         * 'this-isAnExample_string'.toUpperWordCase(); // => 'THIS IS AN EXAMPLE STRING'
         * '_ExampleString'.toUpperWordCase(false);     // => 'EXAMPLE STRING'
         */
        toUpperWordCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is upper word case.
         *
         * @example
         * 'UPPER WORD CASE'.isUpperWordCase();    // => true
         * '_UPPER WORD'.isUpperWordCase(false);   // => false
         */
        isUpperWordCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into capital word case.
         *
         * @example
         * 'this-isAnExample_string'.toCapitalWordCase(); // => 'This Is An Example String'
         * '_example_string'.toCapitalWordCase(false);    // => 'Example String'
         */
        toCapitalWordCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is capital word case.
         *
         * @example
         * 'Capital Word Case'.isCapitalWordCase();    // => true
         * '_Capital Word'.isCapitalWordCase(false);   // => false
         */
        isCapitalWordCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into sentence case.
         *
         * @example
         * 'this-isAnExample_string'.toSentenceCase(); // => 'This is an example string'
         * '_example_string'.toSentenceCase(false);    // => 'Example string'
         */
        toSentenceCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is sentence case.
         *
         * @example
         * 'Sentence case string'.isSentenceCase();    // => true
         * '_Sentence case'.isSentenceCase(false);     // => false
         */
        isSentenceCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the first character to capital.
         *
         * @example
         * 'example'.toCapital();        // => 'Example'
         * '_example'.toCapital(true);   // => '_Example'
         */
        toCapital(skip_prefixed_underscores?: boolean): string;

        /**
         * Convert the first character to capital. Alias for `toCapital`.
         *
         * @example
         * 'exAmple'.capitalize();        // => 'ExAmple'
         * '_exAmple'.capitalize(true);   // => '_ExAmple'
         */
        capitalize(skip_prefixed_underscores?: boolean): string;

        /**
         * Check if the string's first character is a capital letter.
         *
         * @example
         * 'Some'.isCapital();         // => true
         * '_some'.isCapital(true);    // => false
         */
        isCapital(skip_prefixed_underscores?: boolean): boolean;

        /**
         * Check if the string's first character is a capital letter. Alias for `isCapital`.
         *
         * @example
         * 'Some'.isCapitalized();        // => true
         * '_Some'.isCapitalized(true);   // => true
         */
        isCapitalized(skip_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the first character to lower case.
         *
         * @example
         * 'ExAmple'.decapitalize();        // => 'exAmple'
         * '_ExAmple'.decapitalize(true);   // => '_exAmple'
         */
        decapitalize(skip_prefixed_underscores?: boolean): string;

        /**
         * Check if the string's first character is a lower case letter.
         *
         * @example
         * 'soMe'.isNotCapital();         // => true
         * '_some'.isNotCapital(true);    // => true
         */
        isNotCapital(skip_prefixed_underscores?: boolean): boolean;

        /**
         * Check if the string's first character is a lower case letter. Alias for `isNotCapital`.
         *
         * @example
         * 'somE'.isDecapitalized();        // => true
         * '_somE'.isDecapitalized(true);   // => true
         */
        isDecapitalized(skip_prefixed_underscores?: boolean): boolean;

        /**
         * Convert the string from any case into mixed case.
         * The new string is ensured to be different from the input.
         * Note: `preserve_prefixed_underscores` defaults to `false` on `String.prototype`.
         *
         * @example
         * 'this-isAnExample_string'.toMixedCase();    // => e.g. 'This-Is_anExample-string'
         * '_example_string'.toMixedCase(true);        // => e.g. '_Example-STRING'
         */
        toMixedCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Check if the string is a valid mixed case (without special characters!).
         *
         * @example
         * 'mixed_Case'.isMixedCase();         // => true
         * '_mixed_Case'.isMixedCase(false);   // => false
         */
        isMixedCase(allow_prefixed_underscores?: boolean): boolean;

        /**
         * Swaps character cases in string (lower <-> upper, dash <-> underscore).
         *
         * @example
         * 'this-isAnExample_string'.swapCase(); // => 'THIS_ISaNeXAMPLE-STRING'
         * '_Example-Case'.swapCase(true);       // => '_eXAMPLE_cASE'
         */
        swapCase(preserve_prefixed_underscores?: boolean): string;

        /**
         * Convert the string from any case into pascal case and cast it into a constant.
         *
         * @example
         * 'this-isAnExample_string'.constantize(); // => ThisIsAnExampleString
         * 'this/is_an/example_path'.constantize(); // => ThisIsAnExamplePath
         */
        constantize<T = any>(): T;
    }
}

export = LuckyCase;
