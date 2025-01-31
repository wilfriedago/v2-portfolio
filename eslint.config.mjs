// @ts-check

import antfu from '@antfu/eslint-config'
// @ts-expect-error missing types
import next from '@next/eslint-plugin-next'
// @ts-expect-error missing types
import checkFile from 'eslint-plugin-check-file'
import i18next from 'eslint-plugin-i18next'
import jsxA11y from 'eslint-plugin-jsx-a11y'
import noSecrets from 'eslint-plugin-no-secrets'
import security from 'eslint-plugin-security'
import sonarjs from 'eslint-plugin-sonarjs'
import vitest from 'eslint-plugin-vitest'

export default antfu(
  {
    name: 'eslint-config',
    react: true,
    lessOpinionated: true,
    formatters: {
      css: true,
      markdown: true,
      prettierOptions: {
        printWidth: 150,
        trailingComma: 'none'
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
      'node/prefer-global/process': 'off', // Allow using `process` global object
      'sort-imports': 'off', // Avoid conflicts with `simple-import-sort` plugin
      'no-unused-vars': ['error', {
        argsIgnorePattern: '^_',
        destructuredArrayIgnorePattern: '^_',
        reportUsedIgnorePattern: true
      }],

      'ts/consistent-type-definitions': ['error', 'type'], // Use interface for type definitions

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

  // Tailwind CSS
  // {
  //   plugins: { tailwindcss },
  //   settings: {
  //     tailwindcss: {
  //       callees: ['classnames', 'cx', 'clsx', 'tw', 'css'],
  //       classRegex: '^class(Name)?$|^tw?$' // can be modified to support custom attributes. E.g. "^tw$" for `twin.macro`
  //     }
  //   },
  //   rules: {
  //     ...tailwindcss.configs['flat/recommended'][1]?.rules,
  //     'tailwindcss/no-custom-classname': ['warn', {
  //       cssFiles: ['**/*.css', '**/*.scss', '!**/node_modules', '!**/.*', '!**/dist', '!**/build']
  //     }]
  //   }
  // },

  // Security
  {
    plugins: { security },
    rules: {
      ...security.configs.recommended.rules
    }
  },

  // A11y
  {
    plugins: { 'jsx-a11y': jsxA11y },
    rules: {
      ...jsxA11y.configs.strict.rules
    }
  },

  // SonarJS
  {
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
    plugins: { '@next/next': next },
    rules: {
      ...next.configs.recommended.rules
    }
  },

  // No secrets
  {
    files: ['src/**/*.ts(x)'],
    plugins: { 'no-secrets': noSecrets },
    rules: {
      'no-secrets/no-secrets': 'warn',
      'no-secrets/no-pattern-match': 'warn'
    }
  },

  // Check file
  {
    files: ['src/**/*'],
    plugins: { 'check-file': checkFile },
    rules: {
      'check-file/filename-naming-convention': ['error', { '**': 'KEBAB_CASE' }, { ignoreMiddleExtensions: true }],
      'check-file/folder-naming-convention': ['error', { '**/!((pages)|(routes))': 'KEBAB_CASE' }]
    }
  },

  // Vitest
  {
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
      'vitest/max-nested-describe': ['error', { max: 3 }],
      'vitest/no-unnecessary-text': 'error'
    }
  },

  // i18next
  {
    files: ['src/**/*.{ts,tsx}'],
    plugins: { i18next },
    ...i18next.configs['flat/recommended'],
    rules: {
      ...i18next.configs['flat/recommended'].rules,
      'i18next/no-literal-string': 'warn'
    }
  }
)
