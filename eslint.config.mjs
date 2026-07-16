import defineConfig from '@antfu/eslint-config'
import tailwindcss from 'eslint-plugin-better-tailwindcss'
import i18next from 'eslint-plugin-i18next'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import noSecrets from 'eslint-plugin-no-secrets'
import security from 'eslint-plugin-security'
import sonarjs from 'eslint-plugin-sonarjs'

const sonarRecommendedRules = /** @type {import('eslint').Linter.RulesRecord} */ (
  /** @type {unknown} */ (sonarjs.configs?.recommended && !Array.isArray(sonarjs.configs.recommended) ? sonarjs.configs.recommended.rules : {})
)

export default defineConfig(
  {
    name: 'eslint-config',
    ignores: ['AGENTS.md', 'next-env.d.ts', '.github/prompts/**', '.next/**', '.velite/**', 'coverage/**', 'playwright-report/**'],
    settings: {
      'react': {
        version: 'detect'
      },
      'better-tailwindcss': {
        entryPoint: 'src/styles/tailwind.css',
        detectComponentClasses: true
      }
    },
    linterOptions: {
      reportUnusedInlineConfigs: 'error',
      reportUnusedDisableDirectives: 'error'
    },
    formatters: {
      css: true,
      markdown: true,
      prettierOptions: {
        printWidth: 150,
        trailingComma: 'none'
      }
    },
    nextjs: {
      overrides: {}
    },
    react: {
      overrides: {
        'react/no-missing-context-display-name': 'warn',
        'react/no-missing-component-display-name': 'warn'
      }
    },
    test: {
      overrides: {
        'test/max-nested-describe': ['error', { max: 3 }] // Limit the number of nested describe blocks
      }
    },
    stylistic: {
      overrides: {
        'style/brace-style': ['error', '1tbs'], // Use the default brace style
        'style/comma-dangle': ['error', 'never'], // Avoid trailing commas
        'style/arrow-parens': ['error', 'always'], // Use arrow function parentheses always
        'style/jsx-one-expression-per-line': ['warn', { allow: 'none' }], // Allow one expression per line in JSX
        'style/jsx-max-props-per-line': ['warn', { maximum: 5, when: 'always' }] // Limit JSX props per line
      }
    },
    typescript: {
      tsconfigPath: 'tsconfig.json',
      overridesTypeAware: {
        'ts/strict-boolean-expressions': 'off' // Disable strict boolean expressions
      },
      overrides: {
        'ts/consistent-type-definitions': ['error', 'type'] // Use interface for type definitions
      }
    },
    rules: {
      'no-unused-vars': ['error', {
        argsIgnorePattern: '^_',
        destructuredArrayIgnorePattern: '^_',
        reportUsedIgnorePattern: true
      }],
      'sort-imports': 'off', // Avoid conflicts with `simple-import-sort` plugin

      // Node rules
      'node/prefer-global/process': ['error', 'always'], // Allow using `process` global object

      // Unused imports rules
      'unused-imports/no-unused-imports': 'off', // Avoid conflicts with `no-unused-vars`
      'unused-imports/no-unused-vars': 'off', // Avoid conflicts with `@typescript-eslint/no-unused-vars`

      // Import rules
      'import/consistent-type-specifier-style': 'off', // Avoid conflicts with `typescript-eslint/consistent-type-imports`

      // Unicorn rules
      'unicorn/no-null': 'off', // Allow using `null` keyword
      'unicorn/filename-case': ['error', {
        case: 'kebabCase',
        ignore: [
          'README.md',
          'ARCHITECTURE.md',
          'CHANGELOG.md',
          'CODE_OF_CONDUCT.md',
          'CONTRIBUTING.md',
          'SECURITY.md',
          'TODO.md',
          'PULL_REQUEST_TEMPLATE.md',
          'ISSUE_TEMPLATE.md',
          'AGENTS.md'
        ]
      }]

      // Import ordering is provided by @antfu/eslint-config. Its Perfectionist
      // schema evolves with the plugin, so avoid duplicating a stale schema here.
    }
  },

  // Typescript declarations
  {
    name: 'typescript-declarations',
    files: ['**/*.d.ts'],
    rules: {
      'no-unused-vars': 'off'
    }
  },

  // Security
  {
    name: 'security',
    plugins: { security },
    rules: {
      ...security.configs.recommended.rules
    }
  },

  // A11y
  {
    name: 'a11y',
    plugins: { 'jsx-a11y': jsxA11y },
    rules: {
      ...jsxA11y.flatConfigs.recommended.rules,
      'jsx-a11y/control-has-associated-label': 'warn'
    }
  },

  // SonarJS
  {
    name: 'sonarjs',
    plugins: { sonarjs },
    rules: {
      ...sonarRecommendedRules,
      'sonarjs/fixme-tag': 'warn',
      'sonarjs/todo-tag': 'warn',
      'sonarjs/cognitive-complexity': 'warn',
      'sonarjs/parameterized-tests': 'warn',
      'sonarjs/prefer-object-literal': 'warn', // Prefer using object literals
      'sonarjs/prefer-read-only-props': 'off', // Too strict for our use case
      'sonarjs/unused-import': 'off', // Avoid conflicts with `no-unused-vars`
      'sonarjs/no-dead-store': 'off', // Avoid conflicts with `no-unused-vars`
      'sonarjs/no-unused-vars': 'off', // Avoid conflicts with `no-unused-vars`
      'sonarjs/no-array-index-key': 'off', // Avoid conflicts with `react/no-array-index-key`
      'sonarjs/no-nested-conditional': 'off' // Avoid conflicts with `unicorn/no-nested-ternary`
    }
  },

  // No secrets
  {
    name: 'no-secrets',
    files: ['src/**/*.{ts,tsx}'],
    plugins: { 'no-secrets': noSecrets },
    rules: {
      'no-secrets/no-secrets': ['warn', { tolerance: 4.3 }],
      'no-secrets/no-pattern-match': 'warn'
    }
  },

  // i18next
  {
    name: 'i18next',
    files: ['src/**/*.{ts,tsx}'],
    plugins: { i18next },
    rules: {
      'i18next/no-literal-string': 'warn'
    }
  },

  // Playwright
  // {
  //   name: 'playwright',
  //   files: ['**/*.spec.{ts,tsx}'],
  //   plugins: { playwright },
  //   ...playwright.configs.recommended,
  //   rules: {
  //     ...playwright.configs.recommended.rules
  //   }
  // },

  // Tailwind CSS
  {
    name: 'tailwindcss',
    files: ['src/**/*.{ts,tsx,css,scss}'],
    ignores: ['src/**/*.{test,spec}.{ts,tsx}'],
    plugins: {
      'better-tailwindcss': tailwindcss
    },
    rules: {
      ...tailwindcss.configs.recommended?.rules,
      'better-tailwindcss/no-unknown-classes': ['warn', { detectComponentClasses: true }],
      'better-tailwindcss/enforce-consistent-line-wrapping': 'off'
    }
  }

)
