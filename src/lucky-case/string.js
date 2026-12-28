//<!-- MODULE -->//
if(typeof require === 'function') {
    var LuckyCase = require('./lucky-case.js');
}
//<!-- /MODULE -->//
//----------------------------------------------------------------------------------------------------
// STRING JSDOC definition only
//----------------------------------------------------------------------------------------------------

//<!-- DOC -->//
/**
 * out of scope function only for jsdoc documentation generation purpose
 */
(function () {
    /**
     * LuckyCase version to add methods directly to string by monkey patching
     */
    class String {
        /**
         * Get type of case of string (one key of LuckyCase.CASES)
         *
         * If more than one case matches, the first match wins.
         * Match prio is the order of the regex in LuckyCase.CASES
         *
         * If you want or need to know all cases, use plural version of this method
         *
         * If you want to check explicitly for one case, use its check method,
         * e.g. isSnakeCase(..) for 'SNAKE_CASE', etc...
         *
         * @example
         * 'example'.letterCase();          // => 'SNAKE_CASE'
         * '_snake_case'.letterCase(false); // => null
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {string|null} string of caseType, null if no match
         */
        letterCase(allow_prefixed_underscores = true) {
            return LuckyCase.case(this, allow_prefixed_underscores);
        }

        /**
         * Get types of cases of string (keys of LuckyCase.CASES)
         *
         * @example
         * 'example'.letterCases();          // => ['SNAKE_CASE', 'CAMEL_CASE', 'DASH_CASE', 'WORD_CASE']
         * '_lotofcases'.letterCases(false); // => null
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {string[]|null}
         */
        letterCases(allow_prefixed_underscores = true) {
            return LuckyCase.cases(this, allow_prefixed_underscores);
        }

        /**
         * Convert a string into the given case type
         *
         * @example
         * 'some_snake'.convertCase('PASCAL_CASE');        // => 'SomeSnake'
         * '_some_snake'.convertCase('CAMEL_CASE', false); // => 'someSnake'
         *
         * @param {string} case_type can be UPPER_CASE or lower_case, e.g. 'SNAKE_CASE' or 'snake_case'
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        convertCase(case_type, preserve_prefixed_underscores = true) {
            return LuckyCase.convertCase(this, case_type, preserve_prefixed_underscores);
        }

        /**
         * Check if the string matches any of the available cases
         *
         * @example
         * 'snake_case'.isValidCaseString(); // => true
         * '$pecial'.isValidCaseString();    // => false
         *
         * @returns {boolean}
         */
        isValidCaseString() {
            return LuckyCase.isValidCaseString(this);
        }

        //----------------------------------------------------------------------------------------------------
        // UPPER CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert all characters inside the string
         * into upper case
         *
         * @example
         * 'this-isAnExample_string'.toUpperCase(); // => 'THIS-ISANEXAMPLE_STRING'
         *
         * @returns {string}
         */
        toUpperCase() {
            return LuckyCase.toUpperCase(this);
        }

        /**
         * Check if all characters inside the string are upper case
         *
         * @example
         * 'UPPER50984'.isUpperCase(); // => true
         * 'Upper'.isUpperCase();      // => false
         *
         * @returns {boolean}
         */
        isUpperCase() {
            return LuckyCase.isUpperCase(this);
        }

        //----------------------------------------------------------------------------------------------------
        // LOWER CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert all characters inside the string
         * into lower case
         *
         * @example
         * 'this-isAnExample_string'.toLowerCase(); // => 'this-isanexample_string'
         *
         * @returns {string}
         */
        toLowerCase() {
            return LuckyCase.toLowerCase(this);
        }

        /**
         * Check if all characters inside the string are lower case
         *
         * @example
         * 'lower_cheese'.isLowerCase(); // => true
         * 'Lower'.isLowerCase();        // => false
         *
         * @returns {boolean}
         */
        isLowerCase() {
            return LuckyCase.isLowerCase(this);
        }

        //----------------------------------------------------------------------------------------------------
        // SNAKE CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert the string from any case
         * into snake case
         *
         * @example
         * 'this-isAnExample_string'.toSnakeCase(); // => 'this_is_an_example_string'
         * '_ExampleString'.toSnakeCase(false);     // => 'example_string'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toSnakeCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toSnakeCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is snake case
         *
         * @example
         * 'valid_snake_case'.isSnakeCase(); // => true
         * '_snake_case'.isSnakeCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isSnakeCase(allow_prefixed_underscores = true) {
            return LuckyCase.isSnakeCase(this, allow_prefixed_underscores);
        }

        /**
         * Convert the string from any case
         * into upper snake case
         *
         * @example
         * 'this-isAnExample_string'.toUpperSnakeCase(); // => 'THIS_IS_AN_EXAMPLE_STRING'
         * '_ExampleString'.toUpperSnakeCase(false);     // => 'EXAMPLE_STRING'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toUpperSnakeCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toUpperSnakeCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is upper snake case
         *
         * @example
         * 'UPPER_SNAKE'.isUpperSnakeCase();       // => true
         * '_UPPER_SNAKE'.isUpperSnakeCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isUpperSnakeCase(allow_prefixed_underscores = true) {
            return LuckyCase.isUpperSnakeCase(this, allow_prefixed_underscores);
        }

        //----------------------------------------------------------------------------------------------------
        // PASCAL CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert the string from any case
         * into pascal case
         *
         * @example
         * 'this-isAnExample_string'.toPascalCase(); // => 'ThisIsAnExampleString'
         * '_example_string'.toPascalCase(false);    // => 'ExampleString'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toPascalCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toPascalCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is upper pascal case
         *
         * @example
         * 'PascalCase'.isPascalCase();       // => true
         * '_PascalCase'.isPascalCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isPascalCase(allow_prefixed_underscores = true)  {
            return LuckyCase.isPascalCase(this, allow_prefixed_underscores);
        }

        //----------------------------------------------------------------------------------------------------
        // CAMEL CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert the string from any case
         * into camel case
         *
         * @example
         * 'this-isAnExample_string'.toCamelCase(); // => 'thisIsAnExampleString'
         * '_example_string'.toCamelCase(false);    // => 'exampleString'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toCamelCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toCamelCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is camel case
         *
         * @example
         * 'toCamelCase'.isCamelCase();       // => true
         * '_toCamelCase'.isCamelCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isCamelCase(allow_prefixed_underscores = true) {
            return LuckyCase.isCamelCase(this, allow_prefixed_underscores);
        }

        //----------------------------------------------------------------------------------------------------
        // DASH CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert the string from any case
         * into dash case
         *
         * @example
         * 'this-isAnExample_string'.toDashCase(); // => 'this-is-an-example-string'
         * '_ExampleString'.toDashCase(false);     // => 'example-string'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toDashCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toDashCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is dash case
         *
         * @example
         * 'dash-case'.isDashCase();       // => true
         * '_dash-case'.isDashCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isDashCase(allow_prefixed_underscores = true) {
            return LuckyCase.isDashCase(this, allow_prefixed_underscores);
        }

        /**
         * Convert the string from any case
         * into upper dash case
         *
         * @example
         * 'this-isAnExample_string'.toUpperDashCase(); // => 'THIS-IS-AN-EXAMPLE-STRING'
         * '_ExampleString'.toUpperDashCase(false);     // => 'EXAMPLE-STRING'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toUpperDashCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toUpperDashCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is upper dash case
         *
         * @example
         * 'DASH-CASE'.isUpperDashCase();       // => true
         * '_DASH-CASE'.isUpperDashCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isUpperDashCase(allow_prefixed_underscores = true) {
            return LuckyCase.isUpperDashCase(this, allow_prefixed_underscores);
        }

        //----------------------------------------------------------------------------------------------------
        // TRAIN CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert the string from any case
         * into train case
         *
         * @example
         * 'this-isAnExample_string'.toTrainCase(); // => 'This-Is-An-Example-String'
         * '_example_string'.toTrainCase(false);    // => 'Example-String'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toTrainCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toTrainCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is train case
         *
         * @example
         * 'Train-Case'.isTrainCase();       // => true
         * '_Train-Case'.isTrainCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isTrainCase(allow_prefixed_underscores = true) {
            return LuckyCase.isTrainCase(this, allow_prefixed_underscores);
        }

        //----------------------------------------------------------------------------------------------------
        // WORD CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert the string from any case
         * into word case
         *
         * @example
         * 'this-isAnExample_string'.toWordCase(); // => 'this is an example string'
         * '_ExampleString'.toWordCase(false);     // => 'example string'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toWordCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toWordCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is word case
         *
         * @example
         * 'word case'.isWordCase();       // => true
         * '_word case'.isWordCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isWordCase(allow_prefixed_underscores = true) {
            return LuckyCase.isWordCase(this, allow_prefixed_underscores);
        }

        /**
         * Convert the string from any case
         * into upper word case
         *
         * @example
         * 'this-isAnExample_string'.toUpperWordCase(); // => 'THIS IS AN EXAMPLE STRING'
         * '_ExampleString'.toUpperWordCase(false);     // => 'EXAMPLE STRING'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toUpperWordCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toUpperWordCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is upper word case
         *
         * @example
         * 'UPPER WORD CASE'.isUpperWordCase();  // => true
         * '_UPPER WORD'.isUpperWordCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isUpperWordCase(allow_prefixed_underscores = true) {
            return LuckyCase.isUpperWordCase(this, allow_prefixed_underscores);
        }

        /**
         * Convert the string from any case
         * into capital word case
         *
         * @example
         * 'this-isAnExample_string'.toCapitalWordCase(); // => 'This Is An Example String'
         * '_example_string'.toCapitalWordCase(false);    // => 'Example String'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toCapitalWordCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toCapitalWordCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is capital word case
         *
         * @example
         * 'Capital Word Case'.isCapitalWordCase();  // => true
         * '_Capital Word'.isCapitalWordCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isCapitalWordCase(allow_prefixed_underscores = true) {
            return LuckyCase.isCapitalWordCase(this, allow_prefixed_underscores);
        }

        //----------------------------------------------------------------------------------------------------
        // SENTENCE CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert the string from any case
         * into sentence case
         *
         * @example
         * 'this-isAnExample_string'.toSentenceCase(); // => 'This is an example string'
         * '_example_string'.toSentenceCase(false);    // => 'Example string'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toSentenceCase(preserve_prefixed_underscores = true) {
            return LuckyCase.toSentenceCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is sentence case
         *
         * @example
         * 'Sentence case string'.isSentenceCase();  // => true
         * '_Sentence case'.isSentenceCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isSentenceCase(allow_prefixed_underscores = true) {
            return LuckyCase.isSentenceCase(this, allow_prefixed_underscores);
        }

        //----------------------------------------------------------------------------------------------------
        // CAPITALIZE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert the first character to capital
         *
         * @example
         * 'example'.toCapital();      // => 'Example'
         * '_example'.toCapital(true); // => '_Example'
         *
         * @param {boolean} skip_prefixed_underscores
         * @returns {string}
         */
        toCapital(skip_prefixed_underscores = false) {
            return LuckyCase.toCapital(this, skip_prefixed_underscores);
        }

        /**
         * Convert the first character to capital
         *
         * @example
         * 'exAmple'.capitalize();      // => 'ExAmple'
         * '_exAmple'.capitalize(true); // => '_ExAmple'
         *
         * @param {boolean} skip_prefixed_underscores
         * @returns {string}
         */
        capitalize(skip_prefixed_underscores = false) {
            return LuckyCase.capitalize(this, skip_prefixed_underscores);
        }

        /**
         * Check if the strings first character is a capital letter
         *
         * @example
         * 'Some'.isCapital();       // => true
         * '_some'.isCapital(true);  // => false
         *
         * @param {boolean} skip_prefixed_underscores
         * @returns {boolean}
         */
        isCapital(skip_prefixed_underscores = false) {
            return LuckyCase.isCapital(this, skip_prefixed_underscores);
        }

        /**
         * Check if the strings first character is a capital letter
         *
         * @example
         * 'Some'.isCapitalized();      // => true
         * '_Some'.isCapitalized(true); // => true
         *
         * @param {boolean} skip_prefixed_underscores
         * @returns {boolean}
         */
        isCapitalized(skip_prefixed_underscores = false) {
            return LuckyCase.isCapitalized(this, skip_prefixed_underscores);
        }

        /**
         * Convert the first character to lower case
         *
         * @example
         * 'ExAmple'.decapitalize();      // => 'exAmple'
         * '_ExAmple'.decapitalize(true); // => '_exAmple'
         *
         * @param {boolean} skip_prefixed_underscores
         * @returns {string}
         */
        decapitalize(skip_prefixed_underscores = false) {
            return LuckyCase.decapitalize(this, skip_prefixed_underscores);
        }

        /**
         * Check if the strings first character is a lower letter
         *
         * @example
         * 'soMe'.isNotCapital();       // => true
         * '_some'.isNotCapital(true);  // => true
         *
         * @param {boolean} skip_prefixed_underscores
         * @returns {boolean}
         */
        isNotCapital(skip_prefixed_underscores = false) {
            return LuckyCase.isNotCapital(this, skip_prefixed_underscores);
        }

        /**
         * Check if the strings first character is a lower letter
         *
         * @example
         * 'somE'.isDecapitalized();      // => true
         * '_somE'.isDecapitalized(true); // => true
         *
         * @param {boolean} skip_prefixed_underscores
         * @returns {boolean}
         */
        isDecapitalized(skip_prefixed_underscores = false) {
            return LuckyCase.isDecapitalized(this, skip_prefixed_underscores);
        }

        //----------------------------------------------------------------------------------------------------
        // MIXED CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert the string from any case
         * into mixed case.
         *
         * The new string is ensured to be different from the input.
         *
         * @example
         * 'this-isAnExample_string'.toMixedCase(); // => e.g. 'This-Is_anExample-string'
         * '_example_string'.toMixedCase(true);     // => e.g. '_Example-STRING'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        toMixedCase(preserve_prefixed_underscores = false) {
            return LuckyCase.toMixedCase(this, preserve_prefixed_underscores);
        }

        /**
         * Check if the string is a valid mixed case (without special characters!)
         *
         * @example
         * 'mixed_Case'.isMixedCase();       // => true
         * '_mixed_Case'.isMixedCase(false); // => false
         *
         * @param {boolean} allow_prefixed_underscores
         * @returns {boolean}
         */
        isMixedCase(allow_prefixed_underscores = true) {
            return LuckyCase.isMixedCase(this, allow_prefixed_underscores);
        }

        //----------------------------------------------------------------------------------------------------
        // SWAP CASE
        //----------------------------------------------------------------------------------------------------

        /**
         * Swaps character cases in string
         *
         * lower case to upper case
         * upper case to lower case
         * dash to underscore
         * underscore to dash
         *
         * @example
         * 'this-isAnExample_string'.swapCase(); // => 'THIS_ISaNeXAMPLE-STRING'
         * '_Example-Case'.swapCase(true);       // => '_eXAMPLE_cASE'
         *
         * @param {boolean} preserve_prefixed_underscores
         * @returns {string}
         */
        swapCase(preserve_prefixed_underscores = false) {
            return LuckyCase.swapCase(this, preserve_prefixed_underscores);
        }

        //----------------------------------------------------------------------------------------------------
        // CONSTANTIZE
        //----------------------------------------------------------------------------------------------------

        /**
         * Convert the string from any case
         * into pascal case and casts it into a constant
         *
         * @example
         * 'this-isAnExample_string'.constantize(); // => ThisIsAnExampleString
         * 'this/is_an/example_path'.constantize(); // => ThisIsAnExamplePath
         *
         * @returns {any}
         */
        constantize() {
            return LuckyCase.constantize(this);
        }
    }
});
//<!-- /DOC -->//

//----------------------------------------------------------------------------------------------------
// STRING MONKEY PATCH
//----------------------------------------------------------------------------------------------------

Object.assign(String.prototype, {
    /**
     * Get type of case of string (one key of LuckyCase.CASES)
     *
     * If more than one case matches, the first match wins.
     * Match prio is the order of the regex in LuckyCase.CASES
     *
     * If you want or need to know all cases, use plural version of this method
     *
     * If you want to check explicitly for one case, use its check method,
     * e.g. isSnakeCase(..) for 'SNAKE_CASE', etc...
     *
     * @example
     * 'example'.letterCase();          // => 'SNAKE_CASE'
     * '_snake_case'.letterCase(false); // => null
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {string|null} string of caseType, null if no match
     */
    letterCase(allow_prefixed_underscores = true) {
        return LuckyCase.case(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Get types of cases of string (keys of LuckyCase.CASES)
     *
     * @example
     * 'example'.letterCases();          // => ['SNAKE_CASE', 'CAMEL_CASE', 'DASH_CASE', 'WORD_CASE']
     * '_lotofcases'.letterCases(false); // => null
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {string[]|null}
     */
    letterCases(allow_prefixed_underscores = true) {
        return LuckyCase.cases(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert a string into the given case type
     *
     * @example
     * 'some_snake'.convertCase('PASCAL_CASE');        // => 'SomeSnake'
     * '_some_snake'.convertCase('CAMEL_CASE', false); // => 'someSnake'
     *
     * @param {string} case_type can be UPPER_CASE or lower_case, e.g. 'SNAKE_CASE' or 'snake_case'
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    convertCase(case_type, preserve_prefixed_underscores = true) {
        return LuckyCase.convertCase(String(this), case_type, preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string matches any of the available cases
     *
     * @example
     * 'snake_case'.isValidCaseString(); // => true
     * '$pecial'.isValidCaseString();    // => false
     *
     * @returns {boolean}
     */
    isValidCaseString() {
        return LuckyCase.isValidCaseString(String(this));
    }
});

Object.assign(String.prototype, {
    /**
     * Convert all characters inside the string
     * into upper case
     *
     * @example
     * 'this-isAnExample_string'.toUpperCase(); // => 'THIS-ISANEXAMPLE_STRING'
     *
     * @returns {string}
     */
    toUpperCase() {
        return LuckyCase.toUpperCase(String(this));
    }
});

Object.assign(String.prototype, {
    /**
     * Check if all characters inside the string are upper case
     *
     * @example
     * 'UPPER50984'.isUpperCase(); // => true
     * 'Upper'.isUpperCase();      // => false
     *
     * @returns {boolean}
     */
    isUpperCase() {
        return LuckyCase.isUpperCase(String(this));
    }
});

Object.assign(String.prototype, {
    /**
     * Convert all characters inside the string
     * into lower case
     *
     * @example
     * 'this-isAnExample_string'.toLowerCase(); // => 'this-isanexample_string'
     *
     * @returns {string}
     */
    toLowerCase() {
        return LuckyCase.toLowerCase(String(this));
    }
});

Object.assign(String.prototype, {
    /**
     * Check if all characters inside the string are lower case
     *
     * @example
     * 'lower_cheese'.isLowerCase(); // => true
     * 'Lower'.isLowerCase();        // => false
     *
     * @returns {boolean}
     */
    isLowerCase() {
        return LuckyCase.isLowerCase(String(this));
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into snake case
     *
     * @example
     * 'this-isAnExample_string'.toSnakeCase(); // => 'this_is_an_example_string'
     * '_ExampleString'.toSnakeCase(false);     // => 'example_string'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toSnakeCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toSnakeCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is snake case
     *
     * @example
     * 'valid_snake_case'.isSnakeCase(); // => true
     * '_snake_case'.isSnakeCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isSnakeCase(allow_prefixed_underscores = true) {
        return LuckyCase.isSnakeCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into upper snake case
     *
     * @example
     * 'this-isAnExample_string'.toUpperSnakeCase(); // => 'THIS_IS_AN_EXAMPLE_STRING'
     * '_ExampleString'.toUpperSnakeCase(false);     // => 'EXAMPLE_STRING'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toUpperSnakeCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toUpperSnakeCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is upper snake case
     *
     * @example
     * 'UPPER_SNAKE'.isUpperSnakeCase();       // => true
     * '_UPPER_SNAKE'.isUpperSnakeCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isUpperSnakeCase(allow_prefixed_underscores = true) {
        return LuckyCase.isUpperSnakeCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into pascal case
     *
     * @example
     * 'this-isAnExample_string'.toPascalCase(); // => 'ThisIsAnExampleString'
     * '_example_string'.toPascalCase(false);    // => 'ExampleString'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toPascalCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toPascalCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is upper pascal case
     *
     * @example
     * 'PascalCase'.isPascalCase();       // => true
     * '_PascalCase'.isPascalCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isPascalCase(allow_prefixed_underscores = true)  {
        return LuckyCase.isPascalCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into camel case
     *
     * @example
     * 'this-isAnExample_string'.toCamelCase(); // => 'thisIsAnExampleString'
     * '_example_string'.toCamelCase(false);    // => 'exampleString'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toCamelCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toCamelCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is camel case
     *
     * @example
     * 'toCamelCase'.isCamelCase();       // => true
     * '_toCamelCase'.isCamelCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isCamelCase(allow_prefixed_underscores = true) {
        return LuckyCase.isCamelCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into dash case
     *
     * @example
     * 'this-isAnExample_string'.toDashCase(); // => 'this-is-an-example-string'
     * '_ExampleString'.toDashCase(false);     // => 'example-string'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toDashCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toDashCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is dash case
     *
     * @example
     * 'dash-case'.isDashCase();       // => true
     * '_dash-case'.isDashCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isDashCase(allow_prefixed_underscores = true) {
        return LuckyCase.isDashCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into upper dash case
     *
     * @example
     * 'this-isAnExample_string'.toUpperDashCase(); // => 'THIS-IS-AN-EXAMPLE-STRING'
     * '_ExampleString'.toUpperDashCase(false);     // => 'EXAMPLE-STRING'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toUpperDashCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toUpperDashCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is upper dash case
     *
     * @example
     * 'DASH-CASE'.isUpperDashCase();       // => true
     * '_DASH-CASE'.isUpperDashCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isUpperDashCase(allow_prefixed_underscores = true) {
        return LuckyCase.isUpperDashCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into train case
     *
     * @example
     * 'this-isAnExample_string'.toTrainCase(); // => 'This-Is-An-Example-String'
     * '_example_string'.toTrainCase(false);    // => 'Example-String'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toTrainCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toTrainCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is train case
     *
     * @example
     * 'Train-Case'.isTrainCase();       // => true
     * '_Train-Case'.isTrainCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isTrainCase(allow_prefixed_underscores = true) {
        return LuckyCase.isTrainCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into word case
     *
     * @example
     * 'this-isAnExample_string'.toWordCase(); // => 'this is an example string'
     * '_ExampleString'.toWordCase(false);     // => 'example string'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toWordCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toWordCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is word case
     *
     * @example
     * 'word case'.isWordCase();       // => true
     * '_word case'.isWordCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isWordCase(allow_prefixed_underscores = true) {
        return LuckyCase.isWordCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into upper word case
     *
     * @example
     * 'this-isAnExample_string'.toUpperWordCase(); // => 'THIS IS AN EXAMPLE STRING'
     * '_ExampleString'.toUpperWordCase(false);     // => 'EXAMPLE STRING'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toUpperWordCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toUpperWordCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is upper word case
     *
     * @example
     * 'UPPER WORD CASE'.isUpperWordCase();  // => true
     * '_UPPER WORD'.isUpperWordCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isUpperWordCase(allow_prefixed_underscores = true) {
        return LuckyCase.isUpperWordCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into capital word case
     *
     * @example
     * 'this-isAnExample_string'.toCapitalWordCase(); // => 'This Is An Example String'
     * '_example_string'.toCapitalWordCase(false);    // => 'Example String'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toCapitalWordCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toCapitalWordCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is capital word case
     *
     * @example
     * 'Capital Word Case'.isCapitalWordCase();  // => true
     * '_Capital Word'.isCapitalWordCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isCapitalWordCase(allow_prefixed_underscores = true) {
        return LuckyCase.isCapitalWordCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into sentence case
     *
     * @example
     * 'this-isAnExample_string'.toSentenceCase(); // => 'This is an example string'
     * '_example_string'.toSentenceCase(false);    // => 'Example string'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toSentenceCase(preserve_prefixed_underscores = true) {
        return LuckyCase.toSentenceCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is sentence case
     *
     * @example
     * 'Sentence case string'.isSentenceCase();  // => true
     * '_Sentence case'.isSentenceCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isSentenceCase(allow_prefixed_underscores = true) {
        return LuckyCase.isSentenceCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the first character to capital
     *
     * @example
     * 'example'.toCapital();      // => 'Example'
     * '_example'.toCapital(true); // => '_Example'
     *
     * @param {boolean} skip_prefixed_underscores
     * @returns {string}
     */
    toCapital(skip_prefixed_underscores = false) {
        return LuckyCase.toCapital(String(this), skip_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the first character to capital
     *
     * @example
     * 'exAmple'.capitalize();      // => 'ExAmple'
     * '_exAmple'.capitalize(true); // => '_ExAmple'
     *
     * @param {boolean} skip_prefixed_underscores
     * @returns {string}
     */
    capitalize(skip_prefixed_underscores = false) {
        return LuckyCase.capitalize(String(this), skip_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the strings first character is a capital letter
     *
     * @example
     * 'Some'.isCapital();       // => true
     * '_some'.isCapital(true);  // => false
     *
     * @param {boolean} skip_prefixed_underscores
     * @returns {boolean}
     */
    isCapital(skip_prefixed_underscores = false) {
        return LuckyCase.isCapital(String(this), skip_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the strings first character is a capital letter
     *
     * @example
     * 'Some'.isCapitalized();      // => true
     * '_Some'.isCapitalized(true); // => true
     *
     * @param {boolean} skip_prefixed_underscores
     * @returns {boolean}
     */
    isCapitalized(skip_prefixed_underscores = false) {
        return LuckyCase.isCapitalized(String(this), skip_prefixed_underscores);
    }
});

Object.assign(String.prototype, {


    /**
     * Convert the first character to lower case
     *
     * @example
     * 'ExAmple'.decapitalize();      // => 'exAmple'
     * '_ExAmple'.decapitalize(true); // => '_exAmple'
     *
     * @param {boolean} skip_prefixed_underscores
     * @returns {string}
     */
    decapitalize(skip_prefixed_underscores = false) {
        return LuckyCase.decapitalize(String(this), skip_prefixed_underscores);
    }
});

Object.assign(String.prototype, {


    /**
     * Check if the strings first character is a lower letter
     *
     * @example
     * 'soMe'.isNotCapital();       // => true
     * '_some'.isNotCapital(true);  // => true
     *
     * @param {boolean} skip_prefixed_underscores
     * @returns {boolean}
     */
    isNotCapital(skip_prefixed_underscores = false) {
        return LuckyCase.isNotCapital(String(this), skip_prefixed_underscores);
    }
});

Object.assign(String.prototype, {

    /**
     * Check if the strings first character is a lower letter
     *
     * @example
     * 'somE'.isDecapitalized();      // => true
     * '_somE'.isDecapitalized(true); // => true
     *
     * @param {boolean} skip_prefixed_underscores
     * @returns {boolean}
     */
    isDecapitalized(skip_prefixed_underscores = false) {
        return LuckyCase.isDecapitalized(String(this), skip_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into mixed case.
     *
     * The new string is ensured to be different from the input.
     *
     * @example
     * 'this-isAnExample_string'.toMixedCase(); // => e.g. 'This-Is_anExample-string'
     * '_example_string'.toMixedCase(true);     // => e.g. '_Example-STRING'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    toMixedCase(preserve_prefixed_underscores = false) {
        return LuckyCase.toMixedCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Check if the string is a valid mixed case (without special characters!)
     *
     * @example
     * 'mixed_Case'.isMixedCase();       // => true
     * '_mixed_Case'.isMixedCase(false); // => false
     *
     * @param {boolean} allow_prefixed_underscores
     * @returns {boolean}
     */
    isMixedCase(allow_prefixed_underscores = true) {
        return LuckyCase.isMixedCase(String(this), allow_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Swaps character cases in string
     *
     * lower case to upper case
     * upper case to lower case
     * dash to underscore
     * underscore to dash
     *
     * @example
     * 'this-isAnExample_string'.swapCase(); // => 'THIS_ISaNeXAMPLE-STRING'
     * '_Example-Case'.swapCase(true);       // => '_eXAMPLE_cASE'
     *
     * @param {boolean} preserve_prefixed_underscores
     * @returns {string}
     */
    swapCase(preserve_prefixed_underscores = false) {
        return LuckyCase.swapCase(String(this), preserve_prefixed_underscores);
    }
});

Object.assign(String.prototype, {
    /**
     * Convert the string from any case
     * into pascal case and casts it into a constant
     *
     * @example
     * 'this-isAnExample_string'.constantize(); // => ThisIsAnExampleString
     * 'this/is_an/example_path'.constantize(); // => ThisIsAnExamplePath
     *
     * @returns {any}
     */
    constantize() {
        return LuckyCase.constantize(String(this));
    }
});

//<!-- MODULE -->//
if(typeof module !== 'undefined' && module.exports) {
    module.exports = LuckyCase;
}
//<!-- /MODULE -->//