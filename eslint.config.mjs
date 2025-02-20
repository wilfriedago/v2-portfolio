// @ts-check

import antfu from '@antfu/eslint-config'
// @ts-expect-error missing types
import next from '@next/eslint-plugin-next'
import vitest from '@vitest/eslint-plugin'
// @ts-expect-error missing types
import checkFile from 'eslint-plugin-check-file'
import i18next from 'eslint-plugin-i18next'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import noSecrets from 'eslint-plugin-no-secrets'
import playwright from 'eslint-plugin-playwright'
// @ts-expect-error missing types
import reactCompiler from 'eslint-plugin-react-compiler'
import security from 'eslint-plugin-security'
import sonarjs from 'eslint-plugin-sonarjs'

export default antfu(
  {
    name: 'eslint-config',
    react: true,
    lessOpinionated: true,
    typescript: {
      tsconfigPath: 'tsconfig.json'
    },
    formatters: {
      css: true,
      markdown: true,
      prettierOptions: {
        printWidth: 150,
        trailingComma: 'none',
        plugins: ['prettier-plugin-tailwindcss'],
        // @ts-ignore
        tailwindStylesheet: './src/styles/tailwind.css',
        tailwindAttributes: ['tw', 'css'],
        tailwindFunctions: ['classnames', 'cx', 'clsx', 'tw', 'css']
      }
    },
    linterOptions: {
      reportUnusedDisableDirectives: 'warn'
    },
    settings: {
      react: {
        version: 'detect'
      }
    },
    rules: {
      'dot-notation': ['error', { allowPattern: '^[A-Z]+(_[A-Z]+)*$' }], // Allow using dot notation for pascal case variables
      'node/prefer-global/process': ['error', 'always'], // Allow using `process` global object
      'sort-imports': 'off', // Avoid conflicts with `simple-import-sort` plugin
      'no-unused-vars': ['error', {
        argsIgnorePattern: '^_',
        destructuredArrayIgnorePattern: '^_',
        reportUsedIgnorePattern: true
      }],

      // TypeScript rules
      'ts/consistent-type-definitions': ['error', 'type'], // Use interface for type definitions
      'ts/strict-boolean-expressions': 'off', // Use strict boolean expressions

      // ESLint comments rules
      'eslint-comments/disable-enable-pair': ['error', { allowWholeFile: true }],
      'eslint-comments/no-unused-disable': 'error',

      // Unused imports rules
      'unused-imports/no-unused-imports': 'off', // Avoid conflicts with `no-unused-vars`
      'unused-imports/no-unused-vars': 'off', // Avoid conflicts with `@typescript-eslint/no-unused-vars`

      // Perfectionist rules
      'perfectionist/sort-imports': ['error', {
        customGroups: {
          type: {
            next: ['^next', '^next/'],
            react: ['^react$', '^react-dom$']
          },
          value: {
            next: ['^next$', '^next/'],
            react: ['^react$', '^react-dom$']
          }
        },
        groups: [
          ['side-effect', 'side-effect-style'],
          ['builtin', 'builtin-type'],
          'react',
          'next',
          ['external', 'external-type'],
          ['internal', 'internal-type'],
          ['parent', 'parent-type', 'sibling', 'sibling-type', 'index', 'index-type'],
          'object',
          'unknown'
        ],
        ignoreCase: true,
        internalPattern: ['^@/.+'],
        newlinesBetween: 'always',
        sortSideEffects: true
      }],

      // Stylistic rules
      'style/arrow-parens': ['error', 'always'], // Use arrow function parens only when needed
      'style/brace-style': ['error', '1tbs'], // Use the default brace style
      'style/comma-dangle': ['error', 'never'], // Avoid trailing commas

      // Unicorn rules
      'unicorn/filename-case': 'off', // Allow using any filename case
      'unicorn/no-null': 'off', // Allow using `null` keyword

      // Import rules
      'import/newline-after-import': 'error',
      'import/consistent-type-specifier-style': 'off',
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            // e.g. src/features/articles can import from src/features but not the other way around
            {
              target: './src/features/articles',
              from: './src/features',
              except: ['./articles'],
              message: 'Articles components should not import from other features'
            },

            // e.g. src/features/categories can import from src/features but not the other way around
            {
              target: './src/features/categories',
              from: './src/features',
              except: ['./categories'],
              message: 'Categories components should not import from other features'
            },

            // e.g. src/features/tags can import from src/features but not the other way around
            {
              target: './src/features/tags',
              from: './src/features',
              except: ['./tags/*'],
              message: 'Tags components should not import from other features'
            },

            {
              target: './src/features/projects',
              from: './src/features',
              except: ['./projects'],
              message: 'Projects components should not import from other features'
            },

            // e.g. src/app can import from src/features but not the other way around
            {
              from: './src/app',
              target: './src/features'
            },

            // e.g src/features and src/app can import from these shared modules but not the other way around
            {
              from: ['./src/features', './src/app'],
              target: [
                './src/components',
                './src/hooks',
                './src/lib',
                './src/types',
                './src/utils'
              ]
            }
          ]
        }
      ]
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
      ...jsxA11y.configs.strict.rules,
      'jsx-a11y/control-has-associated-label': 'warn'
    }
  },

  // SonarJS
  {
    name: 'sonarjs',
    plugins: { sonarjs },
    rules: {
      ...sonarjs.configs.recommended.rules,
      'sonarjs/fixme-tag': 'warn',
      'sonarjs/todo-tag': 'warn',
      'sonarjs/cognitive-complexity': 'warn',
      'sonarjs/prefer-object-literal': 'warn', // Prefer using object literals
      'sonarjs/unused-import': 'off', // Avoid conflicts with `no-unused-vars`
      'sonarjs/no-dead-store': 'off', // Avoid conflicts with `@typescript-eslint/no-unused-vars`
      'sonarjs/no-unused-vars': 'off', // Avoid conflicts with `@typescript-eslint/no-unused-vars`
      'sonarjs/no-array-index-key': 'off', // Avoid conflicts with `react/no-array-index-key`
      'sonarjs/no-nested-conditional': 'off' // Avoid conflicts with `unicorn/no-nested-ternary`
    }
  },

  // Next.js
  {
    name: 'next',
    plugins: { '@next/next': next },
    rules: {
      ...next.configs.recommended.rules
    }
  },

  // No secrets
  {
    name: 'no-secrets',
    files: ['src/**/*.ts(x)'],
    plugins: { 'no-secrets': noSecrets },
    rules: {
      'no-secrets/no-secrets': 'warn',
      'no-secrets/no-pattern-match': 'warn'
    }
  },

  // Check file
  {
    name: 'check-file',
    files: ['src/**/*'],
    plugins: { 'check-file': checkFile },
    rules: {
      'check-file/filename-naming-convention': ['error', { '**': 'KEBAB_CASE' }, { ignoreMiddleExtensions: true }],
      'check-file/folder-naming-convention': ['error', { '**/!((pages)|(routes))': 'KEBAB_CASE' }]
    }
  },

  // Vitest
  {
    name: 'vitest',
    files: ['src/**/*.test.ts(x)'],
    plugins: { vitest },
    languageOptions: {
      globals: {
        ...vitest.environments.env.globals
      }
    },
    settings: {
      vitest: {
        typecheck: true
      }
    },
    rules: {
      ...vitest.configs.all.rules,
      'test/max-nested-describe': ['error', { max: 3 }],
      'test/no-done-callback': 'off' // Deprecated, https://github.com/vitest-dev/eslint-plugin-vitest/blob/main/docs/rules/no-done-callback.md
    }
  },

  // i18next
  {
    name: 'i18next',
    files: ['src/**/*.{ts,tsx}'],
    plugins: { i18next },
    ...i18next.configs['flat/recommended'],
    rules: {
      ...i18next.configs['flat/recommended'].rules,
      'i18next/no-literal-string': 'warn'
    }
  },

  // Playwright
  {
    name: 'playwright',
    files: ['**/*.spec.{ts,tsx}'],
    plugins: { playwright },
    ...playwright.configs['flat/recommended'],
    rules: {
      ...playwright.configs['flat/recommended'].rules
    }
  },

  // React compiler
  {
    name: 'react-compiler',
    files: ['src/**/*.{ts,tsx}'],
    plugins: { 'react-compiler': reactCompiler },
    rules: {
      ...reactCompiler.configs.recommended.rules
    }
  }
)
