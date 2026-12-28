/**
 * Build script (supports --bump for release version increments)
 */
const fs = require('fs');
const { minify } = require('terser');
const LuckyCase = require('./../src/lucky-case/lucky-case');
const chalk = require('chalk');

const shouldBump = process.argv.includes('--bump');
const build_destination_dir = './dist/';

const build_exclusion_markers = [
    /\/\/<!-- MODULE -->\/\/(.*?)\/\/<!-- \/MODULE -->\/\//gs,
    /\/\/<!-- DOC -->\/\/(.*?)\/\/<!-- \/DOC -->\/\//gs,
];

const version_regex = /"version":\s*"([^"]*)"/sgm;

const release_header_template = `/**
 * lucky-case
 *
 * The lucky javascript library to identify and convert strings from any letter case to another
 *
 * @version {{version}}
 * @date {{date}}
 * @link https://github.com/magynhard/lucky-case
 * @author Matthäus J. N. Beyrle
 * @copyright Matthäus J. N. Beyrle
 */
`;

const builds = {
    default_build: {
        destination_file: build_destination_dir + 'lucky-case.js',
        destination_min_file: build_destination_dir + 'lucky-case.min.js',
        source_files: [
            './src/lucky-case/lucky-case.js',
            './src/lucky-case/custom-errors/invalid-case-error.js',
            './src/lucky-case/custom-errors/invalid-constant-error.js',
        ],
    },
    string_build: {
        destination_file: build_destination_dir + 'lucky-case.string.js',
        destination_min_file: build_destination_dir + 'lucky-case.string.min.js',
        source_files: [
            './src/lucky-case/lucky-case.js',
            './src/lucky-case/string.js',
            './src/lucky-case/custom-errors/invalid-case-error.js',
            './src/lucky-case/custom-errors/invalid-constant-error.js',
        ],
    },
};

function version() {
    const package_json = fs.readFileSync('./package.json', 'utf8');
    version_regex.lastIndex = 0;
    return version_regex.exec(package_json)[1];
}

function releaseTemplate() {
    return release_header_template
        .replace('{{version}}', version())
        .replace('{{date}}', new Date().toISOString());
}

function updateJsProjectVersion() {
    const split_version = version().split('.');
    split_version[split_version.length - 1] = parseInt(split_version[split_version.length - 1], 10) + 1;
    const new_version = split_version.join('.');
    // package.json
    let package_json = fs.readFileSync('./package.json', 'utf8');
    package_json = package_json.replace(version_regex, `"version": "${new_version}"`);
    fs.writeFileSync('./package.json', package_json, 'utf8');
    // project class
    let project_js = fs.readFileSync('./src/lucky-case/lucky-case.js', 'utf8');
    project_js = project_js.replace(/LuckyCase\._version\s*=\s*"[^"]+";/gm, `LuckyCase._version = "${new_version}";`);
    fs.writeFileSync('./src/lucky-case/lucky-case.js', project_js, 'utf8');
    return new_version;
}

async function main() {
    console.log(chalk.yellow('##############################'));
    console.log(chalk.yellow('# LuckyCase build script'));
    console.log(chalk.yellow('##############################'));
    if (shouldBump) {
        console.log(`Updating version from ${version()} ...`);
        console.log(`... to version ${updateJsProjectVersion()}`);
    } else {
        console.log(`Building version ${version()} (no version bump)`);
    }
    console.log();
    console.log('Building JS ...');

    for (const build_key of Object.keys(builds)) {
        const build = builds[build_key];
        console.log(` ${chalk.yellow('-')} ${LuckyCase.toSentenceCase(build_key)} ...`);
        if (fs.existsSync(build.destination_file)) {
            fs.unlinkSync(build.destination_file);
        }
        console.log(`${chalk.yellow('    - bundle and minify with terser')} ...`);
        let final_file = '';
        build.source_files.forEach((source_file) => {
            final_file += fs.readFileSync(source_file, 'utf8') + '\n';
        });
        build_exclusion_markers.forEach((regex) => {
            final_file = final_file.replace(regex, '');
        });

        const header = releaseTemplate();
        fs.writeFileSync(build.destination_file, header + final_file, 'utf8');

        const minified = await minify(final_file, {
            ecma: 2018,
            compress: {
                keep_classnames: true,
            },
            mangle: {
                keep_classnames: true,
            },
            format: {
                comments: false,
                preamble: header.trimEnd(),
            },
        });
        if (!minified.code) {
            throw new Error(`Terser produced empty output for ${build.destination_min_file}`);
        }
        fs.writeFileSync(build.destination_min_file, minified.code + '\n', 'utf8');
    }

    console.log(chalk.green('All done!'));
}

main().catch((err) => {
    console.error(chalk.red(err && err.stack ? err.stack : String(err)));
    process.exit(1);
});
