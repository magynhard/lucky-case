import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { describe, it, expect } from 'vitest';

const require = createRequire(import.meta.url);
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const pkg = require('../package.json');

const distDir = path.resolve(__dirname, '../dist');
const allBundles = [
    'lucky-case.js',
    'lucky-case.min.js',
    'lucky-case.string.js',
    'lucky-case.string.min.js',
];

function loadInContext(filename) {
    const code = fs.readFileSync(path.join(distDir, filename), 'utf8');
    const context = vm.createContext({});
    vm.runInContext(code, context, { filename });
    return { code, context };
}

describe('dist bundles', function () {
    for (const bundle of allBundles) {
        it(`${bundle} has release banner and no module/doc markers or CommonJS calls`, function () {
            const code = fs.readFileSync(path.join(distDir, bundle), 'utf8');
            expect(code.startsWith('/**')).toEqual(true);
            expect(code).toContain('lucky-case');
            expect(code).toContain(`@version ${pkg.version}`);
            expect(code).not.toContain('//<!-- MODULE -->//');
            expect(code).not.toContain('//<!-- DOC -->//');
            expect(code).not.toContain('module.exports');
            expect(code).not.toContain('require(');
        });
    }

    for (const bundle of ['lucky-case.js', 'lucky-case.min.js']) {
        it(`${bundle} exposes LuckyCase API and custom errors without polluting String.prototype`, function () {
            const { context } = loadInContext(bundle);
            const run = (expr) => vm.runInContext(expr, context);

            expect(run('LuckyCase.getVersion()')).toEqual(pkg.version);
            expect(run('LuckyCase.toSnakeCase("PascalCase")')).toEqual('pascal_case');
            expect(run('LuckyCase.toPascalCase("snake_case")')).toEqual('SnakeCase');
            expect(run('LuckyCase.toCamelCase("dash-case")')).toEqual('dashCase');
            expect(run('LuckyCase.toDashCase("PascalCase")')).toEqual('pascal-case');
            expect(run('LuckyCase.toUpperWordCase("TestCaseMore")')).toEqual('TEST CASE MORE');
            expect(run('LuckyCase.toSentenceCase("snake_case_str")')).toEqual('Snake case str');
            expect(run('LuckyCase.convertCase("some_snake", "PASCAL_CASE")')).toEqual('SomeSnake');
            expect(run('LuckyCase.case("snake_case")')).toEqual('SNAKE_CASE');
            expect(run('Array.from(LuckyCase.cases("validformultiple")).sort()')).toEqual(
                ['CAMEL_CASE', 'DASH_CASE', 'SNAKE_CASE', 'WORD_CASE']
            );
            expect(run('LuckyCase.isSnakeCase("snake_case")')).toEqual(true);
            expect(run('LuckyCase.isValidCaseType("SNAKE_CASE")')).toEqual(true);
            expect(run('LuckyCase.isValidCaseString("snake_case")')).toEqual(true);
            expect(run('LuckyCase.swapCase("Ab-c_D")')).toEqual('aB_C-d');
            expect(run('globalThis.BundleConstant = 42; LuckyCase.constantize("bundle_constant")')).toEqual(42);
            expect(run('LuckyCase.deconstantize(function MyBundleFn() {})')).toEqual('myBundleFn');
            expect(run('new InvalidCaseError("bad") instanceof Error')).toEqual(true);
            expect(run('new InvalidConstantError("bad") instanceof Error')).toEqual(true);
            expect(run('typeof "".toSnakeCase')).toEqual('undefined');
        });
    }

    for (const bundle of ['lucky-case.string.js', 'lucky-case.string.min.js']) {
        it(`${bundle} exposes LuckyCase and monkey-patches String.prototype`, function () {
            const { context } = loadInContext(bundle);
            const run = (expr) => vm.runInContext(expr, context);

            expect(run('LuckyCase.getVersion()')).toEqual(pkg.version);
            expect(run('"PascalCase".toSnakeCase()')).toEqual('pascal_case');
            expect(run('"snake_case".toPascalCase()')).toEqual('SnakeCase');
            expect(run('"PascalCase".toDashCase()')).toEqual('pascal-case');
            expect(run('"PascalCase".toWordCase()')).toEqual('pascal case');
            expect(run('"TestCaseMore".toUpperWordCase()')).toEqual('TEST CASE MORE');
            expect(run('"HELLO".isUpperCase()')).toEqual(true);
            expect(run('"hello".isLowerCase()')).toEqual(true);
            expect(run('"".toCapital()')).toEqual('');
            expect(run('"".decapitalize()')).toEqual('');
            expect(run('"snake_case".letterCase()')).toEqual('SNAKE_CASE');
            expect(run('Array.from("validformultiple".letterCases()).sort()')).toEqual(
                ['CAMEL_CASE', 'DASH_CASE', 'SNAKE_CASE', 'WORD_CASE']
            );
            expect(run('"PascalCase".isPascalCase()')).toEqual(true);
            expect(run('"Ab-c_D".swapCase()')).toEqual('aB_C-d');
            expect(run('globalThis.BundleStrConst = 99; "bundle_str_const".constantize()')).toEqual(99);
            expect(run('"some_snake".convertCase("PASCAL_CASE")')).toEqual('SomeSnake');
            expect(run('new InvalidCaseError("bad") instanceof Error')).toEqual(true);
        });
    }
});
