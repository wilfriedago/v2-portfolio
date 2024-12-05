// @ts-check

/** @type {import('stylelint').Config} */
export default {
  extends: [
    'stylelint-config-standard-scss',
    'stylelint-config-sass-guidelines'
  ],
  rules: {
    'at-rule-no-unknown': null,
    'max-nesting-depth': [3],
    'scss/at-rule-no-unknown': [true, { ignoreAtRules: ['tailwind'] }]
  }
}
