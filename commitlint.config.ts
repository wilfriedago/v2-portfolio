import { RuleConfigSeverity, type UserConfig } from '@commitlint/types'

export default {
  extends: ['@commitlint/config-conventional'],
  rules: {
    'body-max-line-length': [RuleConfigSeverity.Error, 'always', 120],
    'footer-max-line-length': [RuleConfigSeverity.Error, 'always', 120],
    'header-max-length': [RuleConfigSeverity.Error, 'always', 120],
    'type-enum': [RuleConfigSeverity.Error, 'always', [
      'feat',
      'fix',
      'docs',
      'style',
      'refactor',
      'perf',
      'test',
      'build',
      'ci',
      'chore',
      'revert'
    ]]
  }
} satisfies UserConfig
