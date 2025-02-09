// @ts-check

/** @type {import('stylelint').Config} */
export default {
  extends: [
    'stylelint-config-standard',
    'stylelint-config-clean-order'
  ],
  rules: {
    'import-notation': null,
    'at-rule-no-unknown': [true, { ignoreAtRules: ['plugin', 'theme', 'custom-variant'] }],
    'at-rule-no-deprecated': [true, { ignoreAtRules: ['apply'] }]
  }
}
