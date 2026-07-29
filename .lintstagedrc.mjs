import { ESLint } from 'eslint';

const PATTERN_JS_TS_VUE = '*.{js,ts,mjs,cjs,vue}';
const PATTERN_STYLES = '*.{css,scss,vue}';
const PATTERN_PACKAGE_JSON = 'package.json';

function quotePath(path) {
  return `"${path}"`;
}

function inlineFiles(files) {
  return files.map((file) => quotePath(file)).join(' ');
}

async function removeEsLintIgnoredFiles(files) {
  const eslint = new ESLint();
  const isIgnored = await Promise.all(files.map((file) => eslint.isPathIgnored(file)));

  return files.filter((_, index) => !isIgnored[index]);
}

export default {
  [PATTERN_JS_TS_VUE]: async (files) => {
    const filtered = await removeEsLintIgnoredFiles(files);
    if (filtered.length === 0) {
      return [];
    }

    const filesArgument = inlineFiles(filtered);
    return [`eslint --fix ${filesArgument}`, `prettier --write --ignore-unknown ${filesArgument}`];
  },

  [PATTERN_STYLES]: (files) => {
    const filesArgument = inlineFiles(files);
    return [`stylelint --fix --max-warnings=0 ${filesArgument}`, `prettier --write --ignore-unknown ${filesArgument}`];
  },

  [PATTERN_PACKAGE_JSON]: ['sort-package-json', 'prettier --write --ignore-unknown'],
};
